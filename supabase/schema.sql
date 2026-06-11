-- ============================================================
-- The Phone Shop — Supabase Schema
-- Run this in the Supabase SQL Editor (Dashboard > SQL Editor)
-- ============================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ── Products ─────────────────────────────────────────────────

create table if not exists products (
  id            serial primary key,
  category      text not null check (category in ('phones','macbooks','laptops','desktops','accessories')),
  brand         text not null,
  model         text not null,
  specs         text not null,
  condition     text not null check (condition in ('Excellent','Good','Fair','New')),
  price         numeric(10,2) not null,
  old_price     numeric(10,2),
  colors        text[] not null default '{}',
  in_stock      boolean not null default true,
  rating        numeric(3,2) not null default 0,
  reviews       int not null default 0,
  description   text,
  created_at    timestamptz not null default now()
);

-- ── Product Images ────────────────────────────────────────────
-- Each image can have a price_modifier:
--   0           = no price change when this image is selected
--   positive    = add to base price (e.g. bundle/upgrade)
--   negative    = subtract from base price (e.g. cable-only option)

create table if not exists product_images (
  id             uuid primary key default gen_random_uuid(),
  product_id     int not null references products(id) on delete cascade,
  url            text not null,            -- Supabase Storage public URL
  alt            text not null,            -- describes what the image shows
  sort_order     int not null default 0,
  price_modifier numeric(10,2) not null default 0,
  is_primary     boolean not null default false
);

-- ── Colour Variants ───────────────────────────────────────────
-- Selecting a colour can optionally adjust the price.

create table if not exists color_variants (
  id             uuid primary key default gen_random_uuid(),
  product_id     int not null references products(id) on delete cascade,
  color_hex      text not null,            -- e.g. '#1A1A1A'
  color_name     text not null,            -- e.g. 'Midnight Black'
  price_modifier numeric(10,2) not null default 0,
  in_stock       boolean not null default true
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

-- ── Order Items ───────────────────────────────────────────────

create table if not exists order_items (
  id                serial primary key,
  order_id          uuid not null references orders(id) on delete cascade,
  product_id        int  not null references products(id),
  quantity          int  not null default 1,
  price_at_purchase numeric(10,2) not null,
  selected_color    text,             -- hex of chosen colour
  selected_image_id uuid references product_images(id)
);

-- ── Repair Bookings ───────────────────────────────────────────

create table if not exists repair_bookings (
  id                 uuid primary key default gen_random_uuid(),
  service_name       text not null,
  customer_name      text not null,
  customer_email     text not null,
  customer_phone     text not null,
  device_description text not null,
  preferred_date     date not null,
  status             text not null default 'pending'
                       check (status in ('pending','confirmed','in_progress','completed','cancelled')),
  created_at         timestamptz not null default now()
);

-- ── Sell Inquiries ────────────────────────────────────────────

create table if not exists sell_inquiries (
  id             uuid primary key default gen_random_uuid(),
  brand          text not null,
  model          text not null,
  condition      text not null,
  quoted_price   numeric(10,2) not null,
  customer_name  text,
  customer_email text,
  customer_phone text,
  status         text not null default 'pending'
                   check (status in ('pending','accepted','rejected','completed')),
  created_at     timestamptz not null default now()
);

-- ── Row Level Security ────────────────────────────────────────

alter table products         enable row level security;
alter table product_images   enable row level security;
alter table color_variants   enable row level security;
alter table orders           enable row level security;
alter table order_items      enable row level security;
alter table repair_bookings  enable row level security;
alter table sell_inquiries   enable row level security;

-- Public read access for catalogue data
create policy "Public can read products"
  on products for select using (true);

create policy "Public can read product_images"
  on product_images for select using (true);

create policy "Public can read color_variants"
  on color_variants for select using (true);

-- Anyone can place an order
create policy "Anyone can insert orders"
  on orders for insert with check (true);

create policy "Anyone can insert order_items"
  on order_items for insert with check (true);

-- Anyone can book a repair
create policy "Anyone can insert repair_bookings"
  on repair_bookings for insert with check (true);

-- Anyone can submit a sell inquiry
create policy "Anyone can insert sell_inquiries"
  on sell_inquiries for insert with check (true);

-- ── Indexes ───────────────────────────────────────────────────

create index if not exists idx_products_category    on products(category);
create index if not exists idx_products_brand       on products(brand);
create index if not exists idx_product_images_prod  on product_images(product_id, sort_order);
create index if not exists idx_color_variants_prod  on color_variants(product_id);
create index if not exists idx_orders_email         on orders(customer_email);
create index if not exists idx_order_items_order    on order_items(order_id);

-- ── Storage Bucket ────────────────────────────────────────────
-- Create in Supabase Dashboard > Storage > New bucket
-- Bucket name: "products"
-- Public: true
-- Folder convention: products/{product_id}/{filename}
-- After creating, product image URLs will be:
--   https://<project>.supabase.co/storage/v1/object/public/products/{product_id}/{filename}
