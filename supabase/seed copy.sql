-- ============================================================
-- SIENNA Boutique — Seed Data
-- Run AFTER schema.sql in the Supabase SQL Editor
-- ============================================================

-- ── Collections ────────────────────────────────────────────────

insert into collections (slug, name, description) values
('summer-edit',    'Summer Edit',     'Sun-kissed pieces for long warm days'),
('resort-2025',    'Resort 2025',     'Effortless luxury for your next escape'),
('the-classics',   'The Classics',    'Timeless wardrobe foundations'),
('evening-edit',   'Evening Edit',    'Dressed to impress, always')
on conflict (slug) do nothing;

-- ── Products ───────────────────────────────────────────────────
-- rating/reviews start at 0 — maintained by sync_product_rating() trigger

insert into products (id, category, brand, model, specs, label, price, old_price, colors, sizes, in_stock, description, material, fit, collection) values

-- DRESSES (101–112)
(101, 'dresses', 'SIENNA',          'Silk Bias-Cut Midi',           'Midi · Bias Cut · Lined · Side Slit',         'Bestseller', 149.00, null,   array['#8C5E3C','#1C0F09','#F5ECD7'], array['6','8','10','12','14','16'], true,  'A sensual bias-cut midi in pure sand silk. Drapes effortlessly over the body with a delicate side slit and clean square neckline.', '100% Silk', 'True to size — we recommend your usual size. Model wears a 10.', 'summer-edit'),
(102, 'dresses', 'Maison Leila',    'Broderie Maxi',                'Maxi · Broderie Anglaise · Off-Shoulder',     'New In',     189.00, null,   array['#F5ECD7','#FFFFFF'],           array['6','8','10','12','14'],     true,  'Romantic broderie anglaise in crisp ivory. An off-shoulder ruffle neckline makes this the ultimate summer occasion dress.', '100% Cotton', 'Relaxed fit. Model wears a 10.', 'summer-edit'),
(103, 'dresses', 'Studio Nuage',    'Wrap Knit Midi',               'Midi · Wrap · Rib Knit · Long Sleeve',        'New In',     119.00, null,   array['#8C5E3C','#E8D5C4','#1C0F09'], array['XS','S','M','L','XL'],      true,  'Our bestselling knit wrap in a rich cognac rib. Adjustable tie waist, midi length, perfect for day to evening.', '90% Viscose, 10% Elastane', 'Wrap — adjust tie to fit. Model wears S.', 'the-classics'),
(104, 'dresses', 'Beau Collective', 'Linen Shirt Dress',            'Midi · Shirt Dress · Button-Front · Pockets', 'Bestseller', 99.00,  null,   array['#E8D5C4','#C9A96E','#1C0F09'], array['6','8','10','12','14','16'], true,  'Clean-cut linen shirt dress with patch pockets and a relaxed silhouette. Wear belted or loose.', '100% European Linen', 'Relaxed fit. Size up for a more oversized look. Model wears a 10.', 'the-classics'),
(105, 'dresses', 'Lyra Studio',     'Velvet Slip Dress',            'Mini · Velvet · Spaghetti Straps',            'Limited',    135.00, null,   array['#1C0F09','#8C5E3C','#4A0E2E'], array['6','8','10','12','14'],     true,  'Midnight velvet slip dress with a flawlessly smooth drape. The silhouette is long and lean with delicate straps.', 'Crushed Velvet, Fully Lined', 'Slim fit. We recommend your usual size. Model wears an 8.', 'evening-edit'),
(106, 'dresses', 'Millicent',       'Pleated Satin Maxi',           'Maxi · Pleated · V-Neck · Backless',          'New In',     175.00, null,   array['#C9A96E','#F5ECD7'],           array['6','8','10','12','14','16'], true,  'Champagne satin maxi with a generous pleated skirt and open back. Made to be the most-photographed woman in the room.', '100% Polyester Satin, Lined', 'True to size. Model wears a 10.', 'evening-edit'),
(107, 'dresses', 'The Edit',        'Floral Print Wrap',            'Midi · Wrap · Floral · V-Neck',               'New In',     89.00,  119.00, array['#8C5E3C','#E8D5C4'],          array['6','8','10','12','14','16'], true,  'Vintage-inspired floral wrap in earthy brown and blush. A forever flattering shape with a ruffled hem.', '100% Viscose', 'True to size. Model wears a 10.', 'summer-edit'),
(108, 'dresses', 'Aria',            'Cut-Out Bodycon',              'Mini · Bandage · Cut-Out · Sleeveless',       'Limited',    125.00, null,   array['#1C0F09','#8C5E3C'],          array['6','8','10','12'],          true,  'A body-sculpting bandage dress with artful cut-out detailing at the waist. Fitted and fierce.', 'Bandage Fabric · Stretch', 'True to size — size up if between sizes. Model wears an 8.', 'evening-edit'),
(109, 'dresses', 'SIENNA',          'Corset-Seam Flare',            'Midi · Flare · Corset Seaming · Sleeveless',  'Bestseller', 159.00, null,   array['#F5ECD7','#8C5E3C'],          array['6','8','10','12','14'],     true,  'Tailored corset-seam bodice flows into a graceful flared midi skirt. Our most versatile wardrobe hero.', 'Cotton Blend, Boned Bodice', 'Fitted bodice, full skirt. True to size. Model wears a 10.', 'the-classics'),
(110, 'dresses', 'Maison Leila',    'Sequin Mini',                  'Mini · Sequin · Long Sleeve · Mock Neck',     'New In',     199.00, null,   array['#C9A96E','#1C0F09'],          array['6','8','10','12','14'],     true,  'A showstopper in hammered gold sequins. Long sleeves and a high mock neck keep this as chic as it is glamorous.', 'Sequin-embellished Mesh · Lined', 'Slim. We recommend your usual size. Model wears an 8.', 'evening-edit'),
(111, 'dresses', 'Studio Nuage',    'Knit Sweater Dress',           'Mini · Rib Knit · Longline · Fitted',         'Sale',       79.00,  115.00, array['#E8D5C4','#8C5E3C','#1C0F09'], array['XS','S','M','L','XL'],     true,  'A ribbed knit sweater dress that works with absolutely everything. From chunky boots to strappy heels.', '70% Merino Wool, 30% Polyamide', 'Slim. True to size. Model wears S.', null),
(112, 'dresses', 'Beau Collective', 'Denim Maxi Skirt Dress',       'Maxi · Denim · Button-Front · Pockets',       'New In',     115.00, null,   array['#4A90D9','#1C0F09'],          array['6','8','10','12','14','16'], true,  'Vintage-washed denim in a sweeping maxi length. Fully lined and finished with antique brass buttons.', '100% Cotton Denim', 'Relaxed. True to size. Model wears a 10.', 'the-classics'),

-- TOPS (201–210)
(201, 'tops',    'SIENNA',          'Cashmere Knit Crew',           'Fine Knit · Crew Neck · Long Sleeve',         'Bestseller', 145.00, null,   array['#F5ECD7','#8C5E3C','#1C0F09'], array['XS','S','M','L','XL'],     true,  'Cloud-soft 100% cashmere in a clean crew neck. The luxury essential your wardrobe has been waiting for.', '100% Grade-A Cashmere', 'Relaxed. True to size or size up for an oversized look. Model wears S.', 'the-classics'),
(202, 'tops',    'Lyra Studio',     'Silk Camisole',                'Cami · Adjustable Straps · Lace Trim',        'New In',     65.00,  null,   array['#F5ECD7','#1C0F09','#8C5E3C'], array['XS','S','M','L'],          true,  'Pure silk camisole with delicate lace trim at the neckline. Wear tucked or as a layering piece.', '100% Silk', 'True to size. Model wears S.', 'summer-edit'),
(203, 'tops',    'The Edit',        'Sheer Broderie Blouse',        'Sheer · Puff Sleeve · Button-Back · Cropped', 'New In',     89.00,  null,   array['#FFFFFF','#F5ECD7'],          array['6','8','10','12','14'],    true,  'Dreamy sheer cotton with broderie anglaise detail at the hem and cuffs. A puff sleeve silhouette that feels just right.', 'Cotton Voile', 'Cropped. True to size. Model wears a 10.', 'summer-edit'),
(204, 'tops',    'Maison Leila',    'Wrap Satin Blouse',            'Satin · Wrap · V-Neck · Long Sleeve',         'Bestseller', 95.00,  null,   array['#C9A96E','#8C5E3C','#F5ECD7'], array['6','8','10','12','14','16'], true, 'A perfect satin wrap blouse that flatters every body. Ideal layered under a blazer or paired with wide-leg trousers.', '100% Polyester Satin', 'True to size. Model wears a 10.', 'the-classics'),
(205, 'tops',    'Aria',            'Bandeau Tube Top',             'Bandeau · Strapless · Boned · Stretch',       'Limited',    55.00,  null,   array['#1C0F09','#8C5E3C','#C9A96E'], array['XS','S','M','L'],          true,  'Sleek boned bandeau with inner grippers for all-day security. Style with tailored trousers or high-waist denim.', 'Stretch Satin · Boned', 'True to size. Model wears S.', null),
(206, 'tops',    'Studio Nuage',    'Oversized Linen Shirt',        'Oversized · Linen · Dropped Shoulder · Pockets','New In',   79.00,  null,   array['#F5ECD7','#E8D5C4','#1C0F09'], array['XS','S','M','L','XL'],     true,  'A beautifully draped linen shirt with a dropped shoulder and chest pocket. The kind of piece you live in.', '100% Linen', 'Oversized. Size down for a more fitted look. Model wears S.', 'summer-edit'),
(207, 'tops',    'Millicent',       'Bardot Knit Top',              'Bardot · Off-Shoulder · Rib Knit',            'Sale',       49.00,  69.00,  array['#8C5E3C','#E8D5C4'],          array['XS','S','M','L'],          true,  'Off-shoulder ribbed knit in a rich cognac. Elasticated neckline sits securely on the shoulder.', '95% Viscose, 5% Elastane', 'True to size. Model wears S.', null),
(208, 'tops',    'Beau Collective', 'Tailored Waistcoat',           'Waistcoat · Tailored · Notch Lapel · Lined',  'New In',     110.00, null,   array['#1C0F09','#8C5E3C','#C9A96E'], array['6','8','10','12','14'],    true,  'Sharp tailored waistcoat in a rich wool blend. Wears beautifully as a standalone top or layered over a shirt.', 'Wool Blend · Fully Lined', 'True to size. Model wears a 10.', 'the-classics'),
(209, 'tops',    'SIENNA',          'Chiffon Tie-Neck Blouse',      'Chiffon · Tie Neck · Long Sleeve · Sheer',    'Bestseller', 85.00,  null,   array['#F5ECD7','#8C5E3C'],          array['6','8','10','12','14','16'], true, 'Floaty chiffon with a romantic tie-neck detail. A perennial bestseller that works from desk to dinner.', '100% Polyester Chiffon', 'True to size. Model wears a 10.', null),
(210, 'tops',    'Lyra Studio',     'Stretch Corset Top',           'Corset · Boned · Lace-Up Back · Structured',  'New In',     98.00,  null,   array['#1C0F09','#8C5E3C'],          array['6','8','10','12','14'],    true,  'Structured corset top with boning and a lace-up back that defines the waist beautifully.', 'Stretch Satin · Boned · Lined', 'Fitted. True to size. Model wears a 10.', 'evening-edit'),

-- BOTTOMS (301–310)
(301, 'bottoms', 'SIENNA',          'Wide-Leg Linen Trousers',      'Wide-Leg · High-Rise · Pockets · Lined',      'Bestseller', 119.00, null,   array['#F5ECD7','#E8D5C4','#1C0F09'], array['6','8','10','12','14','16'], true, 'Flowing wide-leg trousers in pure linen. A wardrobe essential with a flattering high rise and deep pockets.', '100% Linen', 'Relaxed. True to size. Model wears a 10 at 5''9".', 'the-classics'),
(302, 'bottoms', 'Maison Leila',    'Pleated Satin Midi Skirt',     'Midi · Pleated · Elasticated Waist · Satin',  'New In',     95.00,  null,   array['#C9A96E','#8C5E3C','#F5ECD7'], array['6','8','10','12','14','16'], true, 'A sumptuous pleated satin midi skirt that catches the light with every step. Elasticated waist for effortless comfort.', '100% Polyester Satin', 'True to size. Model wears a 10.', 'evening-edit'),
(303, 'bottoms', 'Studio Nuage',    'Denim Barrel Jeans',           'Barrel Fit · Mid-Rise · Cropped · 5 Pocket',  'New In',     125.00, null,   array['#4A90D9','#1C0F09'],          array['24','25','26','27','28','29','30'], true, 'The barrel jean — our take on this season''s most-wanted shape. A relaxed mid-rise with tapered leg and cropped ankle.', '98% Cotton, 2% Elastane', 'Relaxed barrel. True to size. Model wears a 26.', null),
(304, 'bottoms', 'Beau Collective', 'Tailored Wool Culottes',       'Culottes · High-Rise · Cropped · Tailored',   'Bestseller', 135.00, null,   array['#1C0F09','#8C5E3C'],          array['6','8','10','12','14'],    true,  'Sharp high-waisted culottes in a fine wool blend. A sophisticated alternative to wide-leg trousers.', 'Wool Blend · Lined', 'High-rise, full leg. True to size. Model wears a 10.', 'the-classics'),
(305, 'bottoms', 'Lyra Studio',     'Leather-Look Mini Skirt',      'Mini · A-Line · Zip Back · Faux Leather',     'Limited',    89.00,  null,   array['#1C0F09','#8C5E3C'],          array['6','8','10','12','14'],    true,  'Polished faux leather mini with a classic A-line silhouette and back zip closure. The ultimate going-out piece.', 'Faux Leather · Lined', 'True to size. Model wears an 8.', null),
(306, 'bottoms', 'The Edit',        'Bias-Cut Satin Midi Skirt',    'Midi · Bias-Cut · Side Slit · Satin',         'Sale',       69.00,  99.00,  array['#C9A96E','#8C5E3C','#F5ECD7'], array['6','8','10','12','14','16'], true, 'Our eternally elegant bias-cut satin skirt. A side slit gives movement, a full lining ensures comfort.', '100% Polyester Satin · Fully Lined', 'True to size. Model wears a 10.', null),
(307, 'bottoms', 'Aria',            'Cigarette Trousers',           'Cigarette · High-Rise · Cropped · Tailored',  'New In',     105.00, null,   array['#1C0F09','#8C5E3C','#E8D5C4'], array['6','8','10','12','14'],   true,  'Sleek cropped cigarette trousers with a high-rise cut and a clean silhouette. Tailored but comfortable all day.', 'Stretch Crepe', 'Slim. True to size. Model wears a 10.', 'the-classics'),
(308, 'bottoms', 'SIENNA',          'Ruched Bodycon Midi Skirt',    'Midi · Ruched · Fitted · Stretch',             'Bestseller', 79.00,  null,   array['#8C5E3C','#1C0F09','#E8D5C4'], array['XS','S','M','L'],         true,  'Ruched stretch midi that wraps and flatters any figure. Works with a satin blouse or an oversized knit.', 'Stretch Viscose', 'Fitted. True to size. Model wears S.', null),
(309, 'bottoms', 'Millicent',       'Tailored Pinstripe Trousers',  'Wide-Leg · High-Rise · Pinstripe · Pockets',  'New In',     139.00, null,   array['#1C0F09','#F5ECD7'],          array['6','8','10','12','14'],    true,  'Elevated pinstripe wide-legs with a high-rise cut and real pockets. Power dressing, redefined.', 'Wool Blend', 'Relaxed wide-leg. True to size. Model wears a 10.', 'the-classics'),
(310, 'bottoms', 'Studio Nuage',    'Linen Shorts',                 'Shorts · High-Rise · Pockets · Relaxed',       'Sale',       55.00,  75.00,  array['#F5ECD7','#E8D5C4'],          array['6','8','10','12','14'],   true,  'Relaxed linen shorts with a high-rise waistband and deep side pockets. Sun-ready and stylish.', '100% Linen', 'Relaxed. True to size. Model wears a 10.', 'summer-edit'),

-- BAGS (401–410)
(401, 'bags',    'SIENNA',          'Cognac Leather Tote',          'Large Tote · Grain Leather · Gold Hardware',  'Bestseller', 285.00, null,   array['#8C5E3C','#C9A96E','#1C0F09'], array['One Size'],               true,  'Our iconic large tote in buttery-soft cognac grain leather. Fits a 13" laptop, beautifully structured, endlessly versatile.', 'Full-Grain Leather · Suede Lining', null, 'the-classics'),
(402, 'bags',    'Maison Leila',    'Mini Chain Shoulder Bag',      'Mini · Chain Strap · Quilted · Crossbody',    'New In',     195.00, null,   array['#1C0F09','#C9A96E','#8C5E3C'], array['One Size'],               true,  'Quilted mini bag with a golden chain strap. Carries your essentials and elevates any look instantly.', 'Quilted Lambskin · Gold Chain', null, null),
(403, 'bags',    'Beau Collective', 'Raffia Summer Tote',           'Large Tote · Raffia · Leather Handles',        'New In',     125.00, null,   array['#C9A96E','#F5ECD7'],           array['One Size'],               true,  'Hand-woven raffia tote finished with leather-wrapped handles and a cotton lining. The perfect summer companion.', 'Natural Raffia · Cotton Lining', null, 'summer-edit'),
(404, 'bags',    'Lyra Studio',     'Crescent Clutch',              'Clutch · Suede · Magnetic Closure',           'Limited',    165.00, null,   array['#8C5E3C','#1C0F09','#E8D5C4'], array['One Size'],               true,  'A sculptural half-moon clutch in soft suede. Slim enough to style under the arm or carry in hand.', 'Suede · Fully Lined', null, 'evening-edit'),
(405, 'bags',    'The Edit',        'Woven Leather Belt Bag',       'Belt Bag · Woven Leather · Adjustable Strap', 'Bestseller', 145.00, null,   array['#C9A96E','#8C5E3C'],          array['One Size'],               true,  'Woven leather belt bag that wears on the waist or across the body. Handcrafted with an adjustable strap.', 'Woven Leather · Suede Lining', null, null),
(406, 'bags',    'Aria',            'Structured Top-Handle',        'Structured · Top Handle · Box Shape · Lined', 'New In',     225.00, null,   array['#1C0F09','#C9A96E','#F5ECD7'], array['One Size'],               true,  'A polished box bag with a structured silhouette and resin top handle. A true investment piece.', 'Saffiano Leather · Suede Lining', null, null),
(407, 'bags',    'Millicent',       'Oversized Shopper',            'Oversized · Canvas · Leather Trim · Pockets',  'Sale',       89.00,  129.00, array['#F5ECD7','#1C0F09'],          array['One Size'],               true,  'The grown-up canvas shopper with leather trim and an interior zip pocket. Holds everything and still looks effortless.', 'Canvas · Leather Trim · Cotton Lining', null, null),
(408, 'bags',    'Studio Nuage',    'Wicker Basket Bag',            'Basket · Wicker · Leather Clasp · Lined',     'New In',     95.00,  null,   array['#C9A96E'],                     array['One Size'],               true,  'A classic wicker basket bag with a leather clasp and gingham lining. Timeless and utterly charming.', 'Wicker · Leather · Gingham Lining', null, 'summer-edit'),
(409, 'bags',    'SIENNA',          'Suede Bucket Bag',             'Bucket Bag · Suede · Drawstring · Crossbody',  'Bestseller', 175.00, null,   array['#8C5E3C','#1C0F09','#E8D5C4'], array['One Size'],               true,  'A luxuriously soft suede bucket bag with a drawstring top and an adjustable crossbody strap.', 'Suede · Fully Lined', null, 'the-classics'),
(410, 'bags',    'Beau Collective', 'Patent Micro Bag',             'Micro · Patent Leather · Top Handle · Chain', 'Limited',    145.00, null,   array['#1C0F09','#8C5E3C','#C9A96E'], array['One Size'],               true,  'The tiny bag that makes a massive statement. Patent leather with a gold chain and contrasting lining.', 'Patent Leather · Satin Lining', null, null),

-- ACCESSORIES (501–510)
(501, 'accessories', 'SIENNA',          'Silk Twill Scarf',             '90x90cm · Twill Weave · Hand-Rolled Hem',     'Bestseller', 95.00,  null,   array['#8C5E3C','#C9A96E','#1C0F09'], array['One Size'],               true,  'Our signature 90x90cm silk scarf in a rich abstract print. Wear in the hair, around the neck, or on your bag.', '100% Silk Twill', null, null),
(502, 'accessories', 'Lyra Studio',     'Wide Leather Belt',            'Wide · Leather · Gold Buckle · Adjustable',   'New In',     85.00,  null,   array['#8C5E3C','#1C0F09'],          array['XS/S','M/L','XL'],         true,  'A statement wide belt in smooth cognac leather with a heavy gold-tone buckle. The finishing touch every outfit needs.', 'Full-Grain Leather', null, 'the-classics'),
(503, 'accessories', 'Maison Leila',    'Gold Hoop Earrings',           'Large Hoops · Gold-Filled · Lightweight',      'Bestseller', 65.00,  null,   array['#C9A96E'],                     array['One Size'],               true,  'Statement large hoop earrings in gold-filled brass. Lightweight enough for all-day wear, impactful enough to elevate anything.', 'Gold-Filled Brass', null, null),
(504, 'accessories', 'The Edit',        'Tortoiseshell Sunglasses',     'Oversized · Acetate · UV400 · Case Included',  'New In',     120.00, null,   array['#8C5E3C','#1C0F09'],          array['One Size'],               true,  'Oversized round frames in warm tortoiseshell acetate. UV400 lenses and a protective case included.', 'Acetate · Glass Lenses', null, 'summer-edit'),
(505, 'accessories', 'Studio Nuage',    'Cashmere Beanie',              'Slouchy · Fine Knit · 100% Cashmere',          'New In',     75.00,  null,   array['#8C5E3C','#F5ECD7','#1C0F09'], array['One Size'],               true,  'A cloud-soft cashmere beanie in a slouchy fit. The kind of hat you reach for every single day.', '100% Cashmere', null, null),
(506, 'accessories', 'Aria',            'Chain Link Necklace',          'Gold Chain · Chunky Links · Adjustable',       'Limited',    89.00,  null,   array['#C9A96E'],                     array['One Size'],               true,  'A chunky gold chain link necklace with an adjustable length. Bold but versatile — wear alone or layer up.', 'Gold-Plated Brass', null, 'evening-edit'),
(507, 'accessories', 'Millicent',       'Printed Silk Hair Scarf',      '60x60cm · Silk · Double Hem',                 'New In',     45.00,  null,   array['#8C5E3C','#C9A96E'],          array['One Size'],               true,  'A petite 60x60cm silk scarf made to be worn in the hair. Tie into a bow, wrap around a bun, or thread through a ponytail.', '100% Silk', null, null),
(508, 'accessories', 'Beau Collective', 'Leather Gloves',               'Lined · Soft Leather · Wrist-Length',          'Sale',       65.00,  89.00,  array['#1C0F09','#8C5E3C'],          array['S','M','L'],               true,  'Buttery soft leather gloves with a warm jersey lining. Classic wrist-length cut in deep espresso.', 'Nappa Leather · Jersey Lined', null, null),
(509, 'accessories', 'SIENNA',          'Gold Pendant Necklace',        'Fine Chain · Oval Pendant · 18k Gold-Filled',  'Bestseller', 75.00,  null,   array['#C9A96E'],                     array['One Size'],               true,  'A dainty 18k gold-filled pendant necklace on a delicate fine chain. Understated elegance, effortlessly layered.', '18k Gold-Filled', null, null),
(510, 'accessories', 'Lyra Studio',     'Suede Bucket Hat',             'Structured · Suede · Leather Trim · UPF 30',  'New In',     79.00,  null,   array['#8C5E3C','#1C0F09'],          array['One Size'],               true,  'A luxe suede bucket hat with leather trim and a structured brim. Your new favourite summer essential.', 'Suede · Leather Trim', null, 'summer-edit')

on conflict (id) do nothing;

-- ── Product Images ─────────────────────────────────────────────
-- Placeholder images via picsum.photos (seeded = consistent).
-- Replace urls with real Supabase Storage paths before launch.

insert into product_images (product_id, url, alt, sort_order, price_modifier, is_primary) values

-- DRESSES
(101, 'https://picsum.photos/seed/silk-bias-midi-1/600/800',    'Silk Bias-Cut Midi — Front',          0, 0, true),
(101, 'https://picsum.photos/seed/silk-bias-midi-2/600/800',    'Silk Bias-Cut Midi — Back',           1, 0, false),
(101, 'https://picsum.photos/seed/silk-bias-midi-3/600/800',    'Silk Bias-Cut Midi — Detail',         2, 0, false),

(102, 'https://picsum.photos/seed/broderie-maxi-1/600/800',     'Broderie Maxi — Front',               0, 0, true),
(102, 'https://picsum.photos/seed/broderie-maxi-2/600/800',     'Broderie Maxi — Back',                1, 0, false),

(103, 'https://picsum.photos/seed/wrap-knit-midi-1/600/800',    'Wrap Knit Midi — Front',              0, 0, true),
(103, 'https://picsum.photos/seed/wrap-knit-midi-2/600/800',    'Wrap Knit Midi — Side',               1, 0, false),

(104, 'https://picsum.photos/seed/linen-shirt-dress-1/600/800', 'Linen Shirt Dress — Front',           0, 0, true),
(104, 'https://picsum.photos/seed/linen-shirt-dress-2/600/800', 'Linen Shirt Dress — Belted',          1, 0, false),

(105, 'https://picsum.photos/seed/velvet-slip-1/600/800',       'Velvet Slip Dress — Front',           0, 0, true),
(105, 'https://picsum.photos/seed/velvet-slip-2/600/800',       'Velvet Slip Dress — Back',            1, 0, false),

(106, 'https://picsum.photos/seed/pleated-satin-maxi-1/600/800','Pleated Satin Maxi — Front',          0, 0, true),
(106, 'https://picsum.photos/seed/pleated-satin-maxi-2/600/800','Pleated Satin Maxi — Detail',         1, 0, false),

(107, 'https://picsum.photos/seed/floral-wrap-1/600/800',       'Floral Print Wrap — Front',           0, 0, true),
(107, 'https://picsum.photos/seed/floral-wrap-2/600/800',       'Floral Print Wrap — Back',            1, 0, false),

(108, 'https://picsum.photos/seed/cutout-bodycon-1/600/800',    'Cut-Out Bodycon — Front',             0, 0, true),
(108, 'https://picsum.photos/seed/cutout-bodycon-2/600/800',    'Cut-Out Bodycon — Side',              1, 0, false),

(109, 'https://picsum.photos/seed/corset-flare-1/600/800',      'Corset-Seam Flare — Front',           0, 0, true),
(109, 'https://picsum.photos/seed/corset-flare-2/600/800',      'Corset-Seam Flare — Back',            1, 0, false),

(110, 'https://picsum.photos/seed/sequin-mini-1/600/800',       'Sequin Mini — Front',                 0, 0, true),
(110, 'https://picsum.photos/seed/sequin-mini-2/600/800',       'Sequin Mini — Detail',                1, 0, false),

(111, 'https://picsum.photos/seed/knit-sweater-dress-1/600/800','Knit Sweater Dress — Front',          0, 0, true),
(111, 'https://picsum.photos/seed/knit-sweater-dress-2/600/800','Knit Sweater Dress — Side',           1, 0, false),

(112, 'https://picsum.photos/seed/denim-maxi-dress-1/600/800',  'Denim Maxi Skirt Dress — Front',      0, 0, true),
(112, 'https://picsum.photos/seed/denim-maxi-dress-2/600/800',  'Denim Maxi Skirt Dress — Back',       1, 0, false),

-- TOPS
(201, 'https://picsum.photos/seed/cashmere-crew-1/600/800',     'Cashmere Knit Crew — Front',          0, 0, true),
(201, 'https://picsum.photos/seed/cashmere-crew-2/600/800',     'Cashmere Knit Crew — Back',           1, 0, false),

(202, 'https://picsum.photos/seed/silk-camisole-1/600/800',     'Silk Camisole — Front',               0, 0, true),
(202, 'https://picsum.photos/seed/silk-camisole-2/600/800',     'Silk Camisole — Detail',              1, 0, false),

(203, 'https://picsum.photos/seed/broderie-blouse-1/600/800',   'Sheer Broderie Blouse — Front',       0, 0, true),
(203, 'https://picsum.photos/seed/broderie-blouse-2/600/800',   'Sheer Broderie Blouse — Detail',      1, 0, false),

(204, 'https://picsum.photos/seed/satin-wrap-blouse-1/600/800', 'Wrap Satin Blouse — Front',           0, 0, true),
(204, 'https://picsum.photos/seed/satin-wrap-blouse-2/600/800', 'Wrap Satin Blouse — Side',            1, 0, false),

(205, 'https://picsum.photos/seed/bandeau-tube-1/600/800',      'Bandeau Tube Top — Front',            0, 0, true),
(205, 'https://picsum.photos/seed/bandeau-tube-2/600/800',      'Bandeau Tube Top — Side',             1, 0, false),

(206, 'https://picsum.photos/seed/linen-shirt-1/600/800',       'Oversized Linen Shirt — Front',       0, 0, true),
(206, 'https://picsum.photos/seed/linen-shirt-2/600/800',       'Oversized Linen Shirt — Open',        1, 0, false),

(207, 'https://picsum.photos/seed/bardot-knit-1/600/800',       'Bardot Knit Top — Front',             0, 0, true),
(207, 'https://picsum.photos/seed/bardot-knit-2/600/800',       'Bardot Knit Top — Side',              1, 0, false),

(208, 'https://picsum.photos/seed/waistcoat-1/600/800',         'Tailored Waistcoat — Front',          0, 0, true),
(208, 'https://picsum.photos/seed/waistcoat-2/600/800',         'Tailored Waistcoat — Back',           1, 0, false),

(209, 'https://picsum.photos/seed/chiffon-blouse-1/600/800',    'Chiffon Tie-Neck Blouse — Front',     0, 0, true),
(209, 'https://picsum.photos/seed/chiffon-blouse-2/600/800',    'Chiffon Tie-Neck Blouse — Detail',    1, 0, false),

(210, 'https://picsum.photos/seed/corset-top-1/600/800',        'Stretch Corset Top — Front',          0, 0, true),
(210, 'https://picsum.photos/seed/corset-top-2/600/800',        'Stretch Corset Top — Back',           1, 0, false),

-- BOTTOMS
(301, 'https://picsum.photos/seed/linen-trousers-1/600/800',    'Wide-Leg Linen Trousers — Front',     0, 0, true),
(301, 'https://picsum.photos/seed/linen-trousers-2/600/800',    'Wide-Leg Linen Trousers — Side',      1, 0, false),

(302, 'https://picsum.photos/seed/satin-midi-skirt-1/600/800',  'Pleated Satin Midi Skirt — Front',    0, 0, true),
(302, 'https://picsum.photos/seed/satin-midi-skirt-2/600/800',  'Pleated Satin Midi Skirt — Detail',   1, 0, false),

(303, 'https://picsum.photos/seed/barrel-jeans-1/600/800',      'Denim Barrel Jeans — Front',          0, 0, true),
(303, 'https://picsum.photos/seed/barrel-jeans-2/600/800',      'Denim Barrel Jeans — Back',           1, 0, false),

(304, 'https://picsum.photos/seed/wool-culottes-1/600/800',     'Tailored Wool Culottes — Front',      0, 0, true),
(304, 'https://picsum.photos/seed/wool-culottes-2/600/800',     'Tailored Wool Culottes — Side',       1, 0, false),

(305, 'https://picsum.photos/seed/leather-mini-1/600/800',      'Leather-Look Mini Skirt — Front',     0, 0, true),
(305, 'https://picsum.photos/seed/leather-mini-2/600/800',      'Leather-Look Mini Skirt — Back',      1, 0, false),

(306, 'https://picsum.photos/seed/bias-satin-skirt-1/600/800',  'Bias-Cut Satin Midi Skirt — Front',   0, 0, true),
(306, 'https://picsum.photos/seed/bias-satin-skirt-2/600/800',  'Bias-Cut Satin Midi Skirt — Detail',  1, 0, false),

(307, 'https://picsum.photos/seed/cigarette-trousers-1/600/800','Cigarette Trousers — Front',          0, 0, true),
(307, 'https://picsum.photos/seed/cigarette-trousers-2/600/800','Cigarette Trousers — Side',           1, 0, false),

(308, 'https://picsum.photos/seed/ruched-midi-1/600/800',       'Ruched Bodycon Midi Skirt — Front',   0, 0, true),
(308, 'https://picsum.photos/seed/ruched-midi-2/600/800',       'Ruched Bodycon Midi Skirt — Side',    1, 0, false),

(309, 'https://picsum.photos/seed/pinstripe-trousers-1/600/800','Tailored Pinstripe Trousers — Front', 0, 0, true),
(309, 'https://picsum.photos/seed/pinstripe-trousers-2/600/800','Tailored Pinstripe Trousers — Side',  1, 0, false),

(310, 'https://picsum.photos/seed/linen-shorts-1/600/800',      'Linen Shorts — Front',                0, 0, true),
(310, 'https://picsum.photos/seed/linen-shorts-2/600/800',      'Linen Shorts — Side',                 1, 0, false),

-- BAGS
(401, 'https://picsum.photos/seed/cognac-tote-1/600/800',       'Cognac Leather Tote — Front',         0, 0, true),
(401, 'https://picsum.photos/seed/cognac-tote-2/600/800',       'Cognac Leather Tote — Back',          1, 0, false),
(401, 'https://picsum.photos/seed/cognac-tote-3/600/800',       'Cognac Leather Tote — Interior',      2, 0, false),

(402, 'https://picsum.photos/seed/chain-shoulder-1/600/800',    'Mini Chain Shoulder Bag — Front',     0, 0, true),
(402, 'https://picsum.photos/seed/chain-shoulder-2/600/800',    'Mini Chain Shoulder Bag — Detail',    1, 0, false),

(403, 'https://picsum.photos/seed/raffia-tote-1/600/800',       'Raffia Summer Tote — Front',          0, 0, true),
(403, 'https://picsum.photos/seed/raffia-tote-2/600/800',       'Raffia Summer Tote — Side',           1, 0, false),

(404, 'https://picsum.photos/seed/crescent-clutch-1/600/800',   'Crescent Clutch — Front',             0, 0, true),
(404, 'https://picsum.photos/seed/crescent-clutch-2/600/800',   'Crescent Clutch — Side',              1, 0, false),

(405, 'https://picsum.photos/seed/belt-bag-1/600/800',          'Woven Leather Belt Bag — Front',      0, 0, true),
(405, 'https://picsum.photos/seed/belt-bag-2/600/800',          'Woven Leather Belt Bag — Worn',       1, 0, false),

(406, 'https://picsum.photos/seed/top-handle-bag-1/600/800',    'Structured Top-Handle — Front',       0, 0, true),
(406, 'https://picsum.photos/seed/top-handle-bag-2/600/800',    'Structured Top-Handle — Side',        1, 0, false),

(407, 'https://picsum.photos/seed/canvas-shopper-1/600/800',    'Oversized Shopper — Front',           0, 0, true),
(407, 'https://picsum.photos/seed/canvas-shopper-2/600/800',    'Oversized Shopper — Interior',        1, 0, false),

(408, 'https://picsum.photos/seed/wicker-basket-1/600/800',     'Wicker Basket Bag — Front',           0, 0, true),
(408, 'https://picsum.photos/seed/wicker-basket-2/600/800',     'Wicker Basket Bag — Detail',          1, 0, false),

(409, 'https://picsum.photos/seed/suede-bucket-bag-1/600/800',  'Suede Bucket Bag — Front',            0, 0, true),
(409, 'https://picsum.photos/seed/suede-bucket-bag-2/600/800',  'Suede Bucket Bag — Side',             1, 0, false),

(410, 'https://picsum.photos/seed/patent-micro-bag-1/600/800',  'Patent Micro Bag — Front',            0, 0, true),
(410, 'https://picsum.photos/seed/patent-micro-bag-2/600/800',  'Patent Micro Bag — Detail',           1, 0, false),

-- ACCESSORIES
(501, 'https://picsum.photos/seed/silk-twill-scarf-1/600/800',  'Silk Twill Scarf — Flat Lay',         0, 0, true),
(501, 'https://picsum.photos/seed/silk-twill-scarf-2/600/800',  'Silk Twill Scarf — Styled',           1, 0, false),

(502, 'https://picsum.photos/seed/leather-belt-1/600/800',      'Wide Leather Belt — Flat Lay',        0, 0, true),
(502, 'https://picsum.photos/seed/leather-belt-2/600/800',      'Wide Leather Belt — Worn',            1, 0, false),

(503, 'https://picsum.photos/seed/gold-hoops-1/600/800',        'Gold Hoop Earrings — Pair',           0, 0, true),
(503, 'https://picsum.photos/seed/gold-hoops-2/600/800',        'Gold Hoop Earrings — Worn',           1, 0, false),

(504, 'https://picsum.photos/seed/tortoise-sunglasses-1/600/800','Tortoiseshell Sunglasses — Front',   0, 0, true),
(504, 'https://picsum.photos/seed/tortoise-sunglasses-2/600/800','Tortoiseshell Sunglasses — Side',    1, 0, false),

(505, 'https://picsum.photos/seed/cashmere-beanie-1/600/800',   'Cashmere Beanie — Flat Lay',          0, 0, true),
(505, 'https://picsum.photos/seed/cashmere-beanie-2/600/800',   'Cashmere Beanie — Worn',              1, 0, false),

(506, 'https://picsum.photos/seed/chain-necklace-1/600/800',    'Chain Link Necklace — Flat Lay',      0, 0, true),
(506, 'https://picsum.photos/seed/chain-necklace-2/600/800',    'Chain Link Necklace — Worn',          1, 0, false),

(507, 'https://picsum.photos/seed/hair-scarf-1/600/800',        'Printed Silk Hair Scarf — Flat Lay',  0, 0, true),
(507, 'https://picsum.photos/seed/hair-scarf-2/600/800',        'Printed Silk Hair Scarf — Styled',    1, 0, false),

(508, 'https://picsum.photos/seed/leather-gloves-1/600/800',    'Leather Gloves — Pair',               0, 0, true),
(508, 'https://picsum.photos/seed/leather-gloves-2/600/800',    'Leather Gloves — Worn',               1, 0, false),

(509, 'https://picsum.photos/seed/gold-pendant-1/600/800',      'Gold Pendant Necklace — Flat Lay',    0, 0, true),
(509, 'https://picsum.photos/seed/gold-pendant-2/600/800',      'Gold Pendant Necklace — Worn',        1, 0, false),

(510, 'https://picsum.photos/seed/suede-bucket-hat-1/600/800',  'Suede Bucket Hat — Front',            0, 0, true),
(510, 'https://picsum.photos/seed/suede-bucket-hat-2/600/800',  'Suede Bucket Hat — Side',             1, 0, false)

on conflict do nothing;

-- ── Colour Variants (demo: Cashmere Knit Crew, product 201) ────

insert into color_variants (product_id, color_hex, color_name, price_modifier, in_stock) values
(201, '#F5ECD7', 'Cream',   0,   true),
(201, '#8C5E3C', 'Cognac',  10,  true),
(201, '#1C0F09', 'Espresso', 0,  true)
on conflict do nothing;

-- Cognac Leather Tote colour variants (product 401) — tan costs more
insert into color_variants (product_id, color_hex, color_name, price_modifier, in_stock) values
(401, '#8C5E3C', 'Cognac',  0,   true),
(401, '#C9A96E', 'Tan',     25,  true),
(401, '#1C0F09', 'Black',   0,   true)
on conflict do nothing;
