-- ============================================================
-- The Phone Shop — Seed Data
-- Run AFTER schema.sql in the Supabase SQL Editor
-- ============================================================

-- ── Products ──────────────────────────────────────────────────

-- rating and reviews columns start at 0; they are maintained automatically
-- by the sync_product_rating() trigger in schema-additions.sql.
insert into products (id, category, brand, model, specs, condition, price, old_price, colors, in_stock) values
-- Phones
(1,  'phones', 'Apple',   'iPhone SE (2020) 64GB Black',       '64GB · Black · Unlocked · Refurbished Good',    'Good',      69.99,  119.99, array['#1A1A1A','#C0392B','#F5F5F5'], true),
(2,  'phones', 'Apple',   'iPhone SE (2022) 5G 64GB Midnight',  '64GB · Midnight · Unlocked · Refurbished Good', 'Good',      119.99, 199.99, array['#1A1A1A','#C0392B','#F5F5F5'], true),
(3,  'phones', 'Apple',   'iPhone SE (2022)',                   '64GB · Starlight · Unlocked',                   'Good',      99.99,  120.00, array['#F5F5F5','#C0392B','#1A1A1A'], true),
(4,  'phones', 'Apple',   'iPhone SE (2020) 64GB Unlocked',    '64GB · Black · Unlocked',                       'Good',      59.99,  120.00, array['#1A1A1A','#C0392B','#F5F5F5'], true),
(5,  'phones', 'Apple',   'iPhone X',                           '64GB · Space Grey · Unlocked',                  'Good',      99.99,  120.00, array['#2D2D2D','#E8E8E8'],           true),
(6,  'phones', 'Apple',   'iPhone 11',                          '64GB · Black · Unlocked · Good',                'Good',      149.99, 199.99, array['#1A1A1A','#F5F5F5','#6B5B95'], true),
(7,  'phones', 'Apple',   'iPhone 12',                          '128GB · Black · Unlocked · Excellent',          'Excellent', 229.99, 279.99, array['#1A1A1A','#F5F5F5','#264653'], true),
(8,  'phones', 'Apple',   'iPhone 13',                          '128GB · Midnight · Unlocked · Excellent',       'Excellent', 329.99, 429.99, array['#1A1A1A','#E8E8E8','#4E9F3D'], true),
(9,  'phones', 'Apple',   'iPhone 14',                          '128GB · Midnight · Unlocked · Excellent',       'Excellent', 449.99, 549.99, array['#1A1A1A','#F5F5F5','#4A6FA5'], true),
(10, 'phones', 'Samsung', 'Galaxy S23 128GB',                   '128GB · Phantom Black · Unlocked',              'Excellent', 349.99, 449.99, array['#1A1A1A','#C8AA7C','#7CB5A0'], true),
(11, 'phones', 'Samsung', 'Galaxy A54 5G',                      '128GB · Awesome Black · Unlocked',              'Excellent', 189.99, 249.99, array['#1A1A1A','#7CB5A0','#C8AA7C'], true),
(12, 'phones', 'Samsung', 'Galaxy S22',                         '128GB · Phantom White · Unlocked',              'Good',      259.99, 329.99, array['#F5F5F5','#1A1A1A','#C0392B'], true),
(13, 'phones', 'Google',  'Pixel 7a',                           '128GB · Charcoal · Unlocked',                   'Excellent', 279.99, 349.99, array['#1A1A1A','#E8E8E8','#4E9F3D'], true),
(14, 'phones', 'Google',  'Pixel 7 Pro',                        '128GB · Obsidian · Unlocked',                   'Excellent', 399.99, 499.99, array['#1A1A1A','#E8E8E8','#C8AA7C'], true),
(15, 'phones', 'OnePlus', 'OnePlus 11 5G',                      '256GB · Titan Black · Unlocked',                'Excellent', 379.99, 499.99, array['#1A1A1A','#7CB5A0'],           true),
-- MacBooks
(101,'macbooks','Apple','MacBook Air M1 13"',                   '8GB RAM · 256GB SSD · QWERTY English',          'Excellent', 549.99,  999.00, array['#3D3D3D','#E8E8E8','#C0BDB8'], true),
(102,'macbooks','Apple','MacBook Air M1 13" — Gold',            '8GB RAM · 512GB SSD · QWERTY English',          'Excellent', 649.99, 1099.00, array['#C0A882','#E8E8E8'],           true),
(103,'macbooks','Apple','MacBook Pro 14" M1 Pro',               '16GB RAM · 512GB SSD · Space Grey',             'Excellent', 999.99, 1999.99, array['#3D3D3D','#E8E8E8'],           true),
(104,'macbooks','Apple','MacBook Pro 16" M1 Pro',               '16GB RAM · 1TB SSD · Space Grey',               'Excellent',1199.99, 2499.99, array['#3D3D3D','#E8E8E8'],           true),
(105,'macbooks','Apple','MacBook Air M2 13" — Midnight',        '8GB RAM · 256GB SSD · QWERTY English',          'Excellent', 799.99, 1299.00, array['#1A2B3C','#E8E8E8','#C0A882'], true),
(106,'macbooks','Apple','MacBook Pro 13" M2',                   '8GB RAM · 512GB SSD · Space Grey',              'Good',      749.99, 1499.99, array['#3D3D3D','#E8E8E8'],           true),
(107,'macbooks','Apple','MacBook Air 13" Intel — Silver',       '8GB RAM · 256GB SSD · QWERTY',                  'Good',      349.99,  599.99, array['#E8E8E8','#3D3D3D'],           true),
-- Laptops
(201,'laptops','Dell',   'Latitude 5420 14"',                   'Core i5-1145G7 · 16GB · 256GB NVMe · Win 11 Pro','Good',     229.99, null,    array['#3D3D3D'],                     true),
(202,'laptops','Dell',   'Latitude 5420 14" 512GB',             'Core i5-1145G7 · 16GB · 512GB NVMe · Win 11 Pro','Good',     239.99, null,    array['#3D3D3D'],                     true),
(203,'laptops','Dell',   'Latitude 3420 14"',                   'Core i5-1135G7 · 8GB · 256GB SSD · Win 11 Pro',  'Good',     178.00, null,    array['#3D3D3D'],                     true),
(204,'laptops','Dell',   'Latitude 5310 13"',                   'Core i5-10210U · 16GB · 256GB NVMe · Win 11 Pro','Good',     169.99, null,    array['#3D3D3D'],                     false),
(205,'laptops','Lenovo', 'ThinkPad X13 G2 13"',                 'Core i7-1165G7 · 16GB · 256GB SSD · QWERTY',     'Good',     199.00, 399.00, array['#1A1A1A'],                     true),
(206,'laptops','Lenovo', 'ThinkPad T14 G1 14"',                 'Core i5-10210U · 16GB · 256GB NVMe · Win 11 Pro','Good',     179.99, null,    array['#1A1A1A'],                     true),
(207,'laptops','Lenovo', 'ThinkPad T14 G2 14"',                 'Core i5-1145G7 · 16GB · 256GB NVMe · Win 11 Pro','Good',     279.99, null,    array['#1A1A1A'],                     true),
(208,'laptops','HP',     'EliteBook 840 G8 14"',                'Core i5-1145G7 · 16GB · 512GB SSD · Win 11 Pro', 'Excellent',299.99, null,    array['#3D3D3D'],                     true),
(209,'laptops','Lenovo', 'ThinkPad T14 G2 14" — Save £200',    'Core i5-1145G7 · 16GB · 512GB SSD · Win 11 Pro', 'Good',     199.00, 399.00, array['#1A1A1A'],                     true),
-- Desktops
(301,'desktops','Dell','OptiPlex 7080 SFF',      'Core i7-10700 · 16GB · 512GB SSD · Win 11 Pro', 'Excellent', 349.99, 599.99, array['#1A1A1A'], true),
(302,'desktops','HP',  'EliteDesk 800 G6 SFF',   'Core i5-10500 · 8GB · 256GB SSD · Win 11 Pro',  'Good',      179.99, 299.99, array['#3D3D3D'], true),
(303,'desktops','Dell','OptiPlex 5090 MFF',      'Core i5-10500T · 16GB · 256GB SSD · Win 11',    'Good',      249.99, 399.99, array['#1A1A1A'], true),
(304,'desktops','HP',  'ProDesk 600 G6 SFF',     'Core i7-10700 · 16GB · 512GB SSD · Win 11 Pro', 'Excellent', 329.99, 549.99, array['#3D3D3D'], true),
(305,'desktops','Dell','OptiPlex 3080 MT',       'Core i5-10500 · 8GB · 256GB SSD · Win 11',      'Good',      189.99, null,   array['#1A1A1A'], true),
(306,'desktops','HP',  'EliteDesk 800 G5 TWR',   'Core i9-9900K · 32GB · 1TB SSD · Win 11 Pro',   'Excellent', 549.99, 899.99, array['#3D3D3D'], true),
-- Accessories
(401,'accessories','Samsung','Samsung 15W Type-C Fast Charger',   'Power Adapter + USB-C Cable 1m',              'New',  4.99, 11.99, array['#1A1A1A','#F5F5F5'], true),
(402,'accessories','Samsung','Samsung 25W Super Fast Charger',    'Plug with USB-C Cable 1m',                    'New',  4.99, 19.99, array['#1A1A1A','#F5F5F5'], true),
(403,'accessories','Samsung','Samsung AKG Type-C Earphones',      'EO-IC100BBEGEU · Black',                      'New', 14.99, null,  array['#1A1A1A'],           true),
(404,'accessories','Samsung','Samsung EHS64 Earbud Earphones',    '3.5mm · Black',                               'New',  4.99, null,  array['#1A1A1A'],           true),
(405,'accessories','Samsung','Samsung AKG IC100 Earphones',       'Type-C · White',                              'New', 14.99, null,  array['#F5F5F5'],           true),
(406,'accessories','Apple',  'Apple 20W USB-C Power Adapter',     'Fast Charging · White · MFi',                 'New', 14.99, 29.99, array['#F5F5F5'],           true),
(407,'accessories','Apple',  'Apple Lightning to USB-C Cable 1m', 'MFi Certified · White · Braided',             'New',  9.99, 19.99, array['#F5F5F5'],           true),
(408,'accessories','Generic','Wireless Charging Stand 3-in-1',    'iPhone / AirPods / Apple Watch · 15W',        'New', 24.99, 49.99, array['#1A1A1A','#F5F5F5'], true),
(409,'accessories','Generic','Tempered Glass Screen Protector',   'Universal 6.1" · Pack of 2',                  'New',  3.99,  9.99, array['none'],              true)
on conflict (id) do nothing;

-- ── Product Images (demo: Apple 20W charger, product 406) ─────
-- Upload real images to Supabase Storage bucket "products/406/"
-- then update the url column with the actual storage URLs.

insert into product_images (product_id, url, alt, sort_order, price_modifier, is_primary) values
(406, '', 'Full Kit (Head + Cable)', 0,     0, true ),
(406, '', 'Charger Head Only',       1,    -5, false),
(406, '', 'USB-C Cable Only (1m)',   2,    -8, false),
(406, '', 'Twin Pack (2 full kits)', 3, 10.01, false)
on conflict do nothing;

-- ── Colour Variants (demo: MacBook Air M1, product 101) ───────
insert into color_variants (product_id, color_hex, color_name, price_modifier, in_stock) values
(101, '#3D3D3D', 'Space Grey', 0,  true),
(101, '#E8E8E8', 'Silver',     0,  true),
(101, '#C0BDB8', 'Gold',       50, true)
on conflict do nothing;

-- Wireless Charging Stand colour variants (product 408)
insert into color_variants (product_id, color_hex, color_name, price_modifier, in_stock) values
(408, '#1A1A1A', 'Space Black', 0, true),
(408, '#F5F5F5', 'Arctic White', 0, true)
on conflict do nothing;
