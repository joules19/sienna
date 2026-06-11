-- ============================================================
-- The Phone Shop — Schema Additions v2
-- Run AFTER schema.sql in the Supabase SQL Editor
-- ============================================================

-- ── User Profiles (auto-created on signup via trigger) ────────

CREATE TABLE IF NOT EXISTS profiles (
  id            uuid        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name     text,
  phone         text,
  address_line1 text,
  city          text,
  postcode      text,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles: own read"
  ON profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "profiles: own update"
  ON profiles FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Auto-create a profile row when a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id)
  VALUES (NEW.id)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ── Product Reviews ───────────────────────────────────────────

CREATE TABLE IF NOT EXISTS product_reviews (
  id                   uuid     PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id           integer  NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_id              uuid     REFERENCES auth.users(id) ON DELETE SET NULL,
  reviewer_name        text     NOT NULL CHECK (char_length(reviewer_name) BETWEEN 2 AND 80),
  reviewer_email       text     CHECK (reviewer_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  rating               smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  title                text     CHECK (char_length(title) <= 120),
  body                 text     NOT NULL CHECK (char_length(body) BETWEEN 10 AND 2000),
  is_verified_purchase boolean  NOT NULL DEFAULT false,
  is_approved          boolean  NOT NULL DEFAULT true,
  created_at           timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE product_reviews ENABLE ROW LEVEL SECURITY;

-- Public may read approved reviews
CREATE POLICY "reviews: public read approved"
  ON product_reviews FOR SELECT USING (is_approved = true);

-- Anyone (anon or authed) may submit a review
CREATE POLICY "reviews: insert open"
  ON product_reviews FOR INSERT WITH CHECK (true);

-- Authenticated users may edit / delete their own reviews
CREATE POLICY "reviews: own update"
  ON product_reviews FOR UPDATE USING (auth.uid() IS NOT NULL AND auth.uid() = user_id);

CREATE POLICY "reviews: own delete"
  ON product_reviews FOR DELETE USING (auth.uid() IS NOT NULL AND auth.uid() = user_id);

-- One review per authenticated user per product
CREATE UNIQUE INDEX IF NOT EXISTS idx_reviews_user_product
  ON product_reviews(user_id, product_id)
  WHERE user_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_reviews_product_approved
  ON product_reviews(product_id, created_at DESC)
  WHERE is_approved = true;

-- ── Trigger: denormalise rating/reviews cache on products ─────

CREATE OR REPLACE FUNCTION public.sync_product_rating()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_pid integer := COALESCE(NEW.product_id, OLD.product_id);
BEGIN
  UPDATE products
  SET
    rating  = COALESCE(
                ROUND(
                  (SELECT AVG(rating)
                   FROM product_reviews
                   WHERE product_id = v_pid AND is_approved = true
                  )::numeric, 1
                ), 0),
    reviews = (
      SELECT COUNT(*)
      FROM product_reviews
      WHERE product_id = v_pid AND is_approved = true
    )
  WHERE id = v_pid;
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_sync_product_rating ON product_reviews;
CREATE TRIGGER trg_sync_product_rating
  AFTER INSERT OR UPDATE OF rating, is_approved OR DELETE
  ON product_reviews
  FOR EACH ROW EXECUTE FUNCTION public.sync_product_rating();

-- ── Orders: user linkage + Stripe payment tracking ────────────

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS user_id
    uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS stripe_payment_intent_id
    text UNIQUE,
  ADD COLUMN IF NOT EXISTS payment_status
    text NOT NULL DEFAULT 'pending'
      CHECK (payment_status IN ('pending','processing','paid','failed','refunded'));

-- Authenticated users can view their own orders
DROP POLICY IF EXISTS "Users can view own orders" ON orders;
CREATE POLICY "orders: own read"
  ON orders FOR SELECT
  USING (
    auth.uid() = user_id
    OR customer_email = (
      SELECT email FROM auth.users WHERE id = auth.uid()
    )
  );

CREATE INDEX IF NOT EXISTS idx_orders_user      ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_stripe_pi ON orders(stripe_payment_intent_id);

-- ── Reset product ratings (now computed from reviews table) ───
UPDATE products SET rating = 0, reviews = 0;
