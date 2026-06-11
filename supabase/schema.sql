-- ============================================================
-- SIENNA Boutique — Supabase Schema
-- Run this in the Supabase SQL Editor (Dashboard > SQL Editor)
-- ============================================================

create extension if not exists "pgcrypto";

-- ── Collections ───────────────────────────────────────────────
-- Editorial collections (e.g. "Summer Edit", "Resort 2025")

create table if not exists collections (
  id          serial primary key,
  slug        text not null unique,   -- e.g. 'summer-edit'
  name        text not null,          -- e.g. 'Summer Edit'
  description text,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);

-- ── Products ──────────────────────────────────────────────────

create table if not exists products (
  id            serial primary key,
  category      text not null check (category in ('dresses','tops','bottoms','bags','accessories')),
  brand         text not null,
  model         text not null,
  specs         text not null,
  label         text not null default 'New In'
                  check (label in ('New In','Bestseller','Sale','Limited')),
  price         numeric(10,2) not null,
  old_price     numeric(10,2),
  colors        text[] not null default '{}',
  sizes         text[] not null default '{}',
  in_stock      boolean not null default true,
  rating        numeric(3,2) not null default 0,
  reviews       int not null default 0,
  description   text,
  material      text,
  fit           text,
  collection    text,
  created_at    timestamptz not null default now()
);

-- ── Product Images ─────────────────────────────────────────────
-- price_modifier: 0 = default, positive = premium, negative = cheaper variant

create table if not exists product_images (
  id             uuid primary key default gen_random_uuid(),
  product_id     int not null references products(id) on delete cascade,
  url            text not null,
  alt            text not null,
  sort_order     int not null default 0,
  price_modifier numeric(10,2) not null default 0,
  is_primary     boolean not null default false
);

-- ── Colour Variants ────────────────────────────────────────────

create table if not exists color_variants (
  id             uuid primary key default gen_random_uuid(),
  product_id     int not null references products(id) on delete cascade,
  color_hex      text not null,
  color_name     text not null,
  price_modifier numeric(10,2) not null default 0,
  in_stock       boolean not null default true
);

-- ── Size Variants ──────────────────────────────────────────────
-- Per-size stock tracking (optional — products.in_stock is the primary flag)

create table if not exists size_variants (
  id          uuid primary key default gen_random_uuid(),
  product_id  int not null references products(id) on delete cascade,
  size        text not null,
  in_stock    boolean not null default true,
  stock_qty   int not null default 0,
  unique (product_id, size)
);

-- ── Auth Profiles ──────────────────────────────────────────────

create table if not exists profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  full_name  text,
  email      text,
  created_at timestamptz not null default now()
);

-- ── Orders ────────────────────────────────────────────────────

create table if not exists orders (
  id             uuid primary key default gen_random_uuid(),
  customer_email text not null,
  customer_name  text not null,
  address_line1  text not null,
  city           text not null,
  postcode       text not null,
  subtotal       numeric(10,2) not null,
  shipping       numeric(10,2) not null default 0,
  total          numeric(10,2) not null,
  status         text not null default 'pending'
                   check (status in ('pending','confirmed','dispatched','delivered','cancelled')),
  created_at     timestamptz not null default now()
);

-- ── Order Items ────────────────────────────────────────────────

create table if not exists order_items (
  id                serial primary key,
  order_id          uuid not null references orders(id) on delete cascade,
  product_id        int  not null references products(id),
  quantity          int  not null default 1,
  price_at_purchase numeric(10,2) not null,
  selected_color    text,
  selected_size     text,
  selected_image_id uuid references product_images(id)
);

-- ── Product Reviews ────────────────────────────────────────────

create table if not exists product_reviews (
  id          uuid primary key default gen_random_uuid(),
  product_id  int not null references products(id) on delete cascade,
  user_id     uuid references auth.users(id) on delete set null,
  author_name text not null,
  rating      int  not null check (rating between 1 and 5),
  body        text,
  created_at  timestamptz not null default now()
);

-- ── Row Level Security ─────────────────────────────────────────

alter table collections     enable row level security;
alter table products         enable row level security;
alter table product_images   enable row level security;
alter table color_variants   enable row level security;
alter table size_variants    enable row level security;
alter table profiles         enable row level security;
alter table orders           enable row level security;
alter table order_items      enable row level security;
alter table product_reviews  enable row level security;

-- Public catalogue reads
create policy "Public can read collections"
  on collections for select using (true);

create policy "Public can read products"
  on products for select using (true);

create policy "Public can read product_images"
  on product_images for select using (true);

create policy "Public can read color_variants"
  on color_variants for select using (true);

create policy "Public can read size_variants"
  on size_variants for select using (true);

-- Profiles
create policy "Users can read own profile"
  on profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update using (auth.uid() = id);

-- Orders — customers submit, nobody reads without auth
create policy "Anyone can insert orders"
  on orders for insert with check (true);

create policy "Anyone can insert order_items"
  on order_items for insert with check (true);

-- Reviews — anyone can read; authenticated users can write
create policy "Public can read reviews"
  on product_reviews for select using (true);

create policy "Authenticated users can insert reviews"
  on product_reviews for insert with check (auth.uid() is not null);

-- ── Indexes ────────────────────────────────────────────────────

create index if not exists idx_products_category    on products(category);
create index if not exists idx_products_brand       on products(brand);
create index if not exists idx_products_label       on products(label);
create index if not exists idx_product_images_prod  on product_images(product_id, sort_order);
create index if not exists idx_color_variants_prod  on color_variants(product_id);
create index if not exists idx_size_variants_prod   on size_variants(product_id);
create index if not exists idx_orders_email         on orders(customer_email);
create index if not exists idx_order_items_order    on order_items(order_id);
create index if not exists idx_reviews_product      on product_reviews(product_id);

-- ── Trigger: auto-create profile on sign-up ────────────────────

create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.email
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ── Trigger: keep product rating in sync ───────────────────────

create or replace function sync_product_rating()
returns trigger language plpgsql as $$
declare
  v_avg   numeric(3,2);
  v_count int;
  v_pid   int;
begin
  v_pid := coalesce(new.product_id, old.product_id);
  select avg(rating)::numeric(3,2), count(*)
    into v_avg, v_count
    from product_reviews
   where product_id = v_pid;
  update products set rating = coalesce(v_avg, 0), reviews = v_count
   where id = v_pid;
  return coalesce(new, old);
end;
$$;

drop trigger if exists on_review_change on product_reviews;
create trigger on_review_change
  after insert or update or delete on product_reviews
  for each row execute function sync_product_rating();

-- ── Storage ────────────────────────────────────────────────────
-- Create in Supabase Dashboard > Storage > New bucket
-- Bucket name: "products"   Public: true
-- Folder convention: products/{product_id}/{filename}
