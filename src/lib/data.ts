import type { Product, CategoryMeta, Brand, Testimonial, FAQ } from './types';

// ─── DRESSES ─────────────────────────────────────────────────────────────────

const DRESSES: Product[] = [
  {
    id: 101, category: 'dresses', brand: 'SIENNA', model: 'Cognac Wrap Midi Dress',
    specs: '100% Viscose · Dry Clean Recommended · Wrap Silhouette', label: 'Bestseller',
    price: 145, oldPrice: null, colors: ['#8C5E3C', '#1C0F09', '#FDF8F3'],
    sizes: ['6','8','10','12','14','16'], inStock: true, rating: 4.9, reviews: 84,
    material: '100% Viscose', fit: 'Wrap — adjustable', collection: 'The Autumn Edit',
    description: 'Our signature wrap midi in rich cognac. Adjustable tie waist, flutter sleeves and a fluid drape that moves beautifully. The dress that does everything.',
    colorVariants: [
      { id: 'cv-101-1', productId: 101, colorHex: '#8C5E3C', colorName: 'Cognac', priceModifier: 0, inStock: true },
      { id: 'cv-101-2', productId: 101, colorHex: '#1C0F09', colorName: 'Espresso', priceModifier: 0, inStock: true },
      { id: 'cv-101-3', productId: 101, colorHex: '#FDF8F3', colorName: 'Ivory', priceModifier: 0, inStock: true },
    ],
  },
  {
    id: 102, category: 'dresses', brand: 'Maison Leila', model: 'Black Satin Slip Dress',
    specs: '100% Satin Polyester · Hand Wash · Bias-Cut Midi', label: 'New In',
    price: 165, oldPrice: null, colors: ['#1C0F09', '#C4A882'],
    sizes: ['6','8','10','12','14'], inStock: true, rating: 4.8, reviews: 52,
    material: '100% Satin Polyester', fit: 'Bias-cut — slim', collection: 'Evening Essentials',
    description: 'A bias-cut satin slip in deep black. Spaghetti straps, a gentle V-neckline and midi length make this utterly timeless.',
    colorVariants: [
      { id: 'cv-102-1', productId: 102, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-102-2', productId: 102, colorHex: '#C4A882', colorName: 'Champagne', priceModifier: 5, inStock: true },
    ],
  },
  {
    id: 103, category: 'dresses', brand: 'Studio Nuage', model: 'Cream Linen Shirt Dress',
    specs: '100% Linen · Machine Wash · Relaxed Fit', label: 'Bestseller',
    price: 110, oldPrice: null, colors: ['#FDF8F3', '#C4A882', '#1C0F09'],
    sizes: ['6','8','10','12','14','16','18'], inStock: true, rating: 4.7, reviews: 118,
    material: '100% Linen', fit: 'Relaxed',
    description: 'Effortlessly chic shirt dress in breathable linen. Buttoned through, belted waist and a calf-skimming length.',
    colorVariants: [
      { id: 'cv-103-1', productId: 103, colorHex: '#FDF8F3', colorName: 'Cream', priceModifier: 0, inStock: true },
      { id: 'cv-103-2', productId: 103, colorHex: '#C4A882', colorName: 'Camel', priceModifier: 0, inStock: true },
      { id: 'cv-103-3', productId: 103, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
    ],
  },
  {
    id: 104, category: 'dresses', brand: 'The Edit', model: 'Rust Tiered Maxi Dress',
    specs: '100% Cotton · Machine Wash · Tiered Skirt', label: 'New In',
    price: 135, oldPrice: null, colors: ['#7C3F2A', '#8C5E3C'],
    sizes: ['6','8','10','12','14','16'], inStock: true, rating: 4.6, reviews: 37,
    material: '100% Cotton', fit: 'Regular',
    description: 'Romantic tiered maxi with a smocked bodice and off-shoulder neckline. In a striking terracotta rust that photographs beautifully.',
  },
  {
    id: 105, category: 'dresses', brand: 'Beau Collective', model: 'Chocolate Velvet Wrap Dress',
    specs: '92% Polyester 8% Elastane · Dry Clean · Wrap Silhouette', label: 'Limited',
    price: 185, oldPrice: null, colors: ['#3D2B1F', '#1C0F09'],
    sizes: ['6','8','10','12','14'], inStock: true, rating: 4.9, reviews: 29,
    material: '92% Polyester, 8% Elastane', fit: 'Wrap', collection: 'Evening Essentials',
    description: 'Luxurious crushed velvet wrap dress in deep chocolate. A tactile evening piece with long sleeves and a sweeping hem.',
  },
  {
    id: 106, category: 'dresses', brand: 'Lyra Studio', model: 'Ivory Off-Shoulder Maxi',
    specs: '100% Chiffon · Hand Wash · Flowy Maxi', label: 'New In',
    price: 155, oldPrice: null, colors: ['#FDF8F3', '#E8D5C4'],
    sizes: ['6','8','10','12','14','16'], inStock: true, rating: 4.7, reviews: 43,
    material: '100% Chiffon', fit: 'Flowing',
    description: 'Dreamy off-shoulder maxi in sheer chiffon over a satin underlay. Gathered sleeves, ruched bodice and a floor-length skirt.',
  },
  {
    id: 107, category: 'dresses', brand: 'SIENNA', model: 'Camel Knit Midi Dress',
    specs: '85% Merino Wool 15% Nylon · Wool Wash · Ribbed Knit', label: 'Bestseller',
    price: 125, oldPrice: 155, colors: ['#C4A882', '#1C0F09', '#8C5E3C'],
    sizes: ['XS','S','M','L','XL'], inStock: true, rating: 4.8, reviews: 96,
    material: '85% Merino Wool, 15% Nylon', fit: 'Slim-relaxed', collection: 'The Autumn Edit',
    description: 'Our most-loved knit midi. Fine-rib merino blend, turtleneck, long sleeves and a column silhouette. Cosy without the bulk.',
    colorVariants: [
      { id: 'cv-107-1', productId: 107, colorHex: '#C4A882', colorName: 'Camel', priceModifier: 0, inStock: true },
      { id: 'cv-107-2', productId: 107, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-107-3', productId: 107, colorHex: '#8C5E3C', colorName: 'Cognac', priceModifier: 0, inStock: true },
    ],
  },
  {
    id: 108, category: 'dresses', brand: 'Millicent', model: 'Terracotta Mini Bodycon',
    specs: '95% Viscose 5% Elastane · Machine Wash · Bodycon Fit', label: 'Sale',
    price: 65, oldPrice: 95, colors: ['#C0876F', '#1C0F09'],
    sizes: ['6','8','10','12','14'], inStock: true, rating: 4.5, reviews: 61,
    material: '95% Viscose, 5% Elastane', fit: 'Bodycon',
    description: 'Effortlessly sexy bodycon mini in terracotta. Square neckline, slim straps and just the right amount of stretch.',
  },
  {
    id: 109, category: 'dresses', brand: 'Aria', model: 'Navy Satin Wrap Midi',
    specs: '100% Satin Polyester · Hand Wash · Wrap Silhouette', label: 'New In',
    price: 140, oldPrice: null, colors: ['#2C3E50', '#1C0F09'],
    sizes: ['6','8','10','12','14','16'], inStock: true, rating: 4.6, reviews: 28,
    material: '100% Satin Polyester', fit: 'Wrap',
    description: 'Rich navy satin wrap with a deep V, flutter sleeves and a self-tie belt. From desk to dinner with ease.',
  },
  {
    id: 110, category: 'dresses', brand: 'Maison Leila', model: 'Blush Floral Silk Midi',
    specs: '100% Silk · Dry Clean Only · Relaxed A-Line', label: 'Limited',
    price: 230, oldPrice: null, colors: ['#D4B8A0', '#FDF8F3'],
    sizes: ['6','8','10','12','14'], inStock: true, rating: 4.9, reviews: 19,
    material: '100% Silk', fit: 'A-Line', collection: 'Garden Party Edit',
    description: 'A limited-edition hand-printed silk midi in the softest blush florals. Notched collar, button-front and patch pockets. Precious and playful.',
  },
  {
    id: 111, category: 'dresses', brand: 'Studio Nuage', model: 'Black Turtleneck Knit Dress',
    specs: '80% Acrylic 20% Wool · Machine Wash · Column Silhouette', label: 'Bestseller',
    price: 150, oldPrice: null, colors: ['#1C0F09'],
    sizes: ['XS','S','M','L','XL'], inStock: true, rating: 4.8, reviews: 72,
    material: '80% Acrylic, 20% Wool', fit: 'Column',
    description: 'The wardrobe essential. Fine-knit column dress with a roll neck and long sleeves. Style with barely-there heels or chunky boots.',
  },
  {
    id: 112, category: 'dresses', brand: 'Beau Collective', model: 'Taupe Blazer Mini Dress',
    specs: '70% Polyester 30% Viscose · Dry Clean · Tailored Fit', label: 'New In',
    price: 175, oldPrice: null, colors: ['#8B7355', '#1C0F09'],
    sizes: ['6','8','10','12','14','16'], inStock: true, rating: 4.7, reviews: 34,
    material: '70% Polyester, 30% Viscose', fit: 'Tailored',
    description: 'Power dressing redefined. A double-breasted blazer cut into a thigh-grazing mini with structured shoulders and gold hardware buttons.',
  },
];

// ─── TOPS ─────────────────────────────────────────────────────────────────────

const TOPS: Product[] = [
  {
    id: 201, category: 'tops', brand: 'SIENNA', model: 'Cream Cashmere Knit',
    specs: '100% Cashmere · Dry Clean · Relaxed Fit', label: 'Bestseller',
    price: 195, oldPrice: null, colors: ['#FDF8F3', '#C4A882', '#1C0F09', '#8C5E3C'],
    sizes: ['XS','S','M','L','XL'], inStock: true, rating: 4.9, reviews: 143,
    material: '100% Cashmere', fit: 'Relaxed', collection: 'The Autumn Edit',
    description: 'Impossibly soft pure cashmere knit in winter-cream. Round neck, dropped shoulders and a relaxed body — the jumper you will reach for every day.',
    colorVariants: [
      { id: 'cv-201-1', productId: 201, colorHex: '#FDF8F3', colorName: 'Cream', priceModifier: 0, inStock: true },
      { id: 'cv-201-2', productId: 201, colorHex: '#C4A882', colorName: 'Camel', priceModifier: 0, inStock: true },
      { id: 'cv-201-3', productId: 201, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-201-4', productId: 201, colorHex: '#8C5E3C', colorName: 'Cognac', priceModifier: 10, inStock: true },
    ],
  },
  {
    id: 202, category: 'tops', brand: 'Maison Leila', model: 'Black Silk Blouse',
    specs: '100% Silk · Dry Clean · Regular Fit', label: 'New In',
    price: 155, oldPrice: null, colors: ['#1C0F09', '#FDF8F3', '#8C5E3C'],
    sizes: ['XS','S','M','L','XL'], inStock: true, rating: 4.8, reviews: 67,
    material: '100% Silk', fit: 'Regular',
    description: 'Fluid silk blouse with a V-neckline and softly gathered shoulders. Tuck into trousers or wear loose over tailored shorts.',
    colorVariants: [
      { id: 'cv-202-1', productId: 202, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-202-2', productId: 202, colorHex: '#FDF8F3', colorName: 'Ivory', priceModifier: 0, inStock: true },
      { id: 'cv-202-3', productId: 202, colorHex: '#8C5E3C', colorName: 'Cognac', priceModifier: 0, inStock: false },
    ],
  },
  {
    id: 203, category: 'tops', brand: 'Studio Nuage', model: 'Camel Oversized Sweater',
    specs: '60% Wool 40% Acrylic · Machine Wash Cool · Oversized', label: 'Bestseller',
    price: 95, oldPrice: 120, colors: ['#C4A882', '#1C0F09', '#FDF8F3'],
    sizes: ['XS','S','M','L','XL','XXL'], inStock: true, rating: 4.7, reviews: 209,
    material: '60% Wool, 40% Acrylic', fit: 'Oversized',
    description: 'The classic camel sweater. Chunky ribbed trim, dropped shoulders and a generous oversized silhouette.',
  },
  {
    id: 204, category: 'tops', brand: 'The Edit', model: 'Mocha Ribbed Bodysuit',
    specs: '95% Cotton 5% Elastane · Machine Wash · Fitted', label: 'Bestseller',
    price: 55, oldPrice: null, colors: ['#5C4338', '#1C0F09', '#FDF8F3', '#C4A882'],
    sizes: ['XS','S','M','L','XL'], inStock: true, rating: 4.6, reviews: 184,
    material: '95% Cotton, 5% Elastane', fit: 'Fitted',
    description: 'A fine-rib cotton bodysuit in warm mocha. Scoop neck, long sleeves and press-stud fasten. The perfect base layer.',
    colorVariants: [
      { id: 'cv-204-1', productId: 204, colorHex: '#5C4338', colorName: 'Mocha', priceModifier: 0, inStock: true },
      { id: 'cv-204-2', productId: 204, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-204-3', productId: 204, colorHex: '#FDF8F3', colorName: 'Cream', priceModifier: 0, inStock: true },
      { id: 'cv-204-4', productId: 204, colorHex: '#C4A882', colorName: 'Camel', priceModifier: 0, inStock: false },
    ],
  },
  {
    id: 205, category: 'tops', brand: 'Lyra Studio', model: 'Ivory Broderie Blouse',
    specs: '100% Cotton · Machine Wash · Relaxed Fit', label: 'New In',
    price: 85, oldPrice: null, colors: ['#FDF8F3'],
    sizes: ['XS','S','M','L','XL'], inStock: true, rating: 4.7, reviews: 49,
    material: '100% Cotton', fit: 'Relaxed',
    description: 'A romantic broderie anglaise blouse with delicate puffed sleeves and a square neckline. Beautiful layered or worn alone.',
  },
  {
    id: 206, category: 'tops', brand: 'Millicent', model: 'Black Corset Top',
    specs: '80% Cotton 20% Polyester · Machine Wash · Structured', label: 'Bestseller',
    price: 75, oldPrice: null, colors: ['#1C0F09', '#8C5E3C'],
    sizes: ['XS','S','M','L','XL'], inStock: true, rating: 4.8, reviews: 127,
    material: '80% Cotton, 20% Polyester', fit: 'Structured boning',
    description: 'Editorial corset top with boning, lace-up back and a sweetheart neckline. Pair with wide-leg trousers or a satin skirt.',
    colorVariants: [
      { id: 'cv-206-1', productId: 206, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-206-2', productId: 206, colorHex: '#8C5E3C', colorName: 'Cognac', priceModifier: 5, inStock: true },
    ],
  },
  {
    id: 207, category: 'tops', brand: 'Aria', model: 'Rust Linen Blouse',
    specs: '100% Linen · Machine Wash · Relaxed Fit', label: 'Sale',
    price: 48, oldPrice: 70, colors: ['#7C3F2A', '#C4A882'],
    sizes: ['XS','S','M','L','XL'], inStock: true, rating: 4.5, reviews: 72,
    material: '100% Linen', fit: 'Relaxed',
    description: 'Easy linen blouse in burnt rust with a relaxed collar, roll-up sleeves and a curved hem.',
  },
  {
    id: 208, category: 'tops', brand: 'SIENNA', model: 'Caramel Turtleneck Knit',
    specs: '100% Merino Wool · Wool Wash · Slim Fit', label: 'Bestseller',
    price: 105, oldPrice: null, colors: ['#C4A882', '#1C0F09', '#FDF8F3'],
    sizes: ['XS','S','M','L','XL'], inStock: true, rating: 4.9, reviews: 98,
    material: '100% Merino Wool', fit: 'Slim', collection: 'The Autumn Edit',
    description: 'A merino turtleneck in warm caramel — lightweight, non-itchy and elegantly slim. The smartest cold-weather layer.',
  },
  {
    id: 209, category: 'tops', brand: 'Beau Collective', model: 'Black Satin Camisole',
    specs: '100% Satin Polyester · Hand Wash · Slip Fit', label: 'New In',
    price: 65, oldPrice: null, colors: ['#1C0F09', '#C4A882', '#E8D5C4'],
    sizes: ['XS','S','M','L','XL'], inStock: true, rating: 4.6, reviews: 55,
    material: '100% Satin Polyester', fit: 'Slip',
    description: 'A sleek satin cami with lace trim. Wear it tucked in or flowing, layered under a blazer or as a going-out top.',
  },
  {
    id: 210, category: 'tops', brand: 'Studio Nuage', model: 'White Oversized Shirt',
    specs: '100% Cotton · Machine Wash · Oversized Fit', label: 'Bestseller',
    price: 80, oldPrice: null, colors: ['#FFFFFF', '#FDF8F3', '#1C0F09'],
    sizes: ['XS','S','M','L','XL','XXL'], inStock: true, rating: 4.7, reviews: 231,
    material: '100% Cotton', fit: 'Oversized',
    description: 'The perfect oversized shirt. Crisp cotton, classic collar, dropped shoulders and a longer back hem. Wear open, tucked or knotted at the waist.',
  },
];

// ─── BOTTOMS ─────────────────────────────────────────────────────────────────

const BOTTOMS: Product[] = [
  {
    id: 301, category: 'bottoms', brand: 'SIENNA', model: 'Camel Wide-Leg Trousers',
    specs: '70% Polyester 30% Viscose · Dry Clean · Wide-Leg', label: 'Bestseller',
    price: 120, oldPrice: null, colors: ['#C4A882', '#1C0F09', '#FDF8F3', '#8B7355'],
    sizes: ['6','8','10','12','14','16'], inStock: true, rating: 4.9, reviews: 162,
    material: '70% Polyester, 30% Viscose', fit: 'Wide-leg, high-waist', collection: 'The Autumn Edit',
    description: 'Elevated wide-leg trousers with a pressed centre crease and smooth flat front. High-rise, fluid drape and a floor-grazing hem.',
    colorVariants: [
      { id: 'cv-301-1', productId: 301, colorHex: '#C4A882', colorName: 'Camel', priceModifier: 0, inStock: true },
      { id: 'cv-301-2', productId: 301, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-301-3', productId: 301, colorHex: '#FDF8F3', colorName: 'Cream', priceModifier: 0, inStock: true },
      { id: 'cv-301-4', productId: 301, colorHex: '#8B7355', colorName: 'Taupe', priceModifier: 0, inStock: false },
    ],
  },
  {
    id: 302, category: 'bottoms', brand: 'Millicent', model: 'Black Leather Mini Skirt',
    specs: '100% Real Leather · Specialist Clean · Mini Length', label: 'New In',
    price: 225, oldPrice: null, colors: ['#1C0F09', '#8C5E3C'],
    sizes: ['6','8','10','12','14'], inStock: true, rating: 4.8, reviews: 44,
    material: '100% Genuine Leather', fit: 'Mini — A-line',
    description: 'Genuine leather mini skirt with a zip back and subtle A-line flare. A forever piece that gets better every season.',
    colorVariants: [
      { id: 'cv-302-1', productId: 302, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-302-2', productId: 302, colorHex: '#8C5E3C', colorName: 'Cognac', priceModifier: 20, inStock: true },
    ],
  },
  {
    id: 303, category: 'bottoms', brand: 'Maison Leila', model: 'Cream Pleated Midi Skirt',
    specs: '100% Polyester · Machine Wash · Pleated Midi', label: 'Bestseller',
    price: 110, oldPrice: null, colors: ['#FDF8F3', '#C4A882', '#E8D5C4'],
    sizes: ['6','8','10','12','14','16'], inStock: true, rating: 4.8, reviews: 137,
    material: '100% Polyester', fit: 'Pleated — full',
    description: 'A swishing knife-pleated midi in silky cream. Elasticated waist and a romantic movement that turns every pavement into a runway.',
    colorVariants: [
      { id: 'cv-303-1', productId: 303, colorHex: '#FDF8F3', colorName: 'Cream', priceModifier: 0, inStock: true },
      { id: 'cv-303-2', productId: 303, colorHex: '#C4A882', colorName: 'Camel', priceModifier: 0, inStock: true },
      { id: 'cv-303-3', productId: 303, colorHex: '#E8D5C4', colorName: 'Blush', priceModifier: 0, inStock: true },
    ],
  },
  {
    id: 304, category: 'bottoms', brand: 'Beau Collective', model: 'Rust Satin Midi Skirt',
    specs: '100% Satin Polyester · Hand Wash · Midi Bias', label: 'Sale',
    price: 68, oldPrice: 95, colors: ['#7C3F2A', '#1C0F09'],
    sizes: ['6','8','10','12','14','16'], inStock: true, rating: 4.6, reviews: 58,
    material: '100% Satin Polyester', fit: 'Bias-cut midi',
    description: 'Liquid satin midi skirt in a deep burnt rust. Slip on, slip off. Looks expensive because it is.',
  },
  {
    id: 305, category: 'bottoms', brand: 'Lyra Studio', model: 'Cognac Leather Trousers',
    specs: '100% Real Leather · Specialist Clean · Slim Leg', label: 'Limited',
    price: 295, oldPrice: null, colors: ['#8C5E3C', '#1C0F09'],
    sizes: ['6','8','10','12','14'], inStock: true, rating: 4.9, reviews: 22,
    material: '100% Genuine Leather', fit: 'Slim-leg, mid-rise',
    description: 'Investment-worthy cognac leather trousers. Slim-leg with a mid-rise, minimal seaming and a clean straight hem.',
  },
  {
    id: 306, category: 'bottoms', brand: 'The Edit', model: 'Black Wide-Leg Tailored Trousers',
    specs: '65% Polyester 35% Viscose · Dry Clean · Tailored Wide-Leg', label: 'Bestseller',
    price: 105, oldPrice: null, colors: ['#1C0F09', '#8B7355'],
    sizes: ['6','8','10','12','14','16','18'], inStock: true, rating: 4.8, reviews: 192,
    material: '65% Polyester, 35% Viscose', fit: 'Wide-leg, tailored',
    description: 'Power tailored wide-leg trousers in black with a pressed front crease and side pockets. Works with everything.',
  },
  {
    id: 307, category: 'bottoms', brand: 'Aria', model: 'Brown Suede Mini Skirt',
    specs: '100% Real Suede · Specialist Clean · Mini A-Line', label: 'New In',
    price: 185, oldPrice: null, colors: ['#8C5E3C', '#1C0F09'],
    sizes: ['6','8','10','12','14'], inStock: true, rating: 4.7, reviews: 31,
    material: '100% Genuine Suede', fit: 'Mini A-line',
    description: 'Real suede mini in a rich warm brown. Zip closure, A-line cut and a butter-soft feel that makes you never want to take it off.',
  },
  {
    id: 308, category: 'bottoms', brand: 'Studio Nuage', model: 'Ivory Linen Wide-Leg Shorts',
    specs: '100% Linen · Machine Wash · Relaxed Wide-Leg', label: 'Sale',
    price: 52, oldPrice: 75, colors: ['#FDF8F3', '#C4A882'],
    sizes: ['6','8','10','12','14','16'], inStock: true, rating: 4.5, reviews: 76,
    material: '100% Linen', fit: 'Relaxed wide-leg',
    description: 'Breezy wide-leg shorts in pure ivory linen. Elasticated waist, front pleats and a midi-short length that works anywhere warm.',
  },
  {
    id: 309, category: 'bottoms', brand: 'SIENNA', model: 'Black High-Waist Jeans',
    specs: '98% Cotton 2% Elastane · Machine Wash · Straight Leg', label: 'Bestseller',
    price: 115, oldPrice: null, colors: ['#1C0F09'],
    sizes: ['6','8','10','12','14','16','18'], inStock: true, rating: 4.8, reviews: 284,
    material: '98% Cotton, 2% Elastane', fit: 'High-rise straight',
    description: 'The black jeans of your dreams. High-rise, straight-leg with just a touch of stretch for comfort.',
  },
  {
    id: 310, category: 'bottoms', brand: 'Millicent', model: 'Chocolate Wool Trousers',
    specs: '80% Wool 20% Polyester · Dry Clean · Straight Leg', label: 'New In',
    price: 175, oldPrice: null, colors: ['#3D2B1F', '#1C0F09', '#8B7355'],
    sizes: ['6','8','10','12','14','16'], inStock: true, rating: 4.7, reviews: 38,
    material: '80% Wool, 20% Polyester', fit: 'Straight-leg tailored',
    description: 'Rich chocolate wool-blend trousers with a clean tailored finish. Heritage-quality fabric that drapes beautifully.',
  },
];

// ─── BAGS ─────────────────────────────────────────────────────────────────────

const BAGS: Product[] = [
  {
    id: 401, category: 'bags', brand: 'SIENNA', model: 'Cognac Leather Tote',
    specs: '100% Full-Grain Leather · Spot Clean · 40cm × 35cm', label: 'Bestseller',
    price: 285, oldPrice: null, colors: ['#8C5E3C', '#1C0F09', '#C4A882'],
    sizes: ['One Size'], inStock: true, rating: 4.9, reviews: 76,
    material: '100% Full-Grain Leather',
    description: 'Our signature tote in buttery full-grain leather. Spacious enough for a laptop, with an interior zip pocket and gold-tone hardware.',
    colorVariants: [
      { id: 'cv-401-1', productId: 401, colorHex: '#8C5E3C', colorName: 'Cognac', priceModifier: 0, inStock: true },
      { id: 'cv-401-2', productId: 401, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-401-3', productId: 401, colorHex: '#C4A882', colorName: 'Tan', priceModifier: 25, inStock: true },
    ],
  },
  {
    id: 402, category: 'bags', brand: 'Maison Leila', model: 'Black Mini Crossbody',
    specs: '100% Pebbled Leather · Spot Clean · 20cm × 15cm', label: 'New In',
    price: 185, oldPrice: null, colors: ['#1C0F09', '#8C5E3C', '#E8D5C4'],
    sizes: ['One Size'], inStock: true, rating: 4.8, reviews: 54,
    material: '100% Pebbled Leather',
    description: 'Compact pebbled leather crossbody with an adjustable chain strap, flip-top clasp and a hidden back pocket.',
    colorVariants: [
      { id: 'cv-402-1', productId: 402, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-402-2', productId: 402, colorHex: '#8C5E3C', colorName: 'Cognac', priceModifier: 0, inStock: true },
      { id: 'cv-402-3', productId: 402, colorHex: '#E8D5C4', colorName: 'Blush', priceModifier: 10, inStock: true },
    ],
  },
  {
    id: 403, category: 'bags', brand: 'Beau Collective', model: 'Camel Bucket Bag',
    specs: '100% Vegetable-Tanned Leather · Spot Clean · 28cm × 30cm', label: 'Bestseller',
    price: 235, oldPrice: null, colors: ['#C4A882', '#1C0F09'],
    sizes: ['One Size'], inStock: true, rating: 4.7, reviews: 88,
    material: '100% Vegetable-Tanned Leather',
    description: 'Slouchy bucket bag in vegetable-tanned camel leather. Drawstring closure, interior zip pouch and a long strap.',
    colorVariants: [
      { id: 'cv-403-1', productId: 403, colorHex: '#C4A882', colorName: 'Camel', priceModifier: 0, inStock: true },
      { id: 'cv-403-2', productId: 403, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
    ],
  },
  {
    id: 404, category: 'bags', brand: 'Lyra Studio', model: 'Brown Nappa Shoulder Bag',
    specs: '100% Nappa Leather · Spot Clean · 32cm × 24cm', label: 'New In',
    price: 265, oldPrice: null, colors: ['#5C4338', '#8C5E3C'],
    sizes: ['One Size'], inStock: true, rating: 4.8, reviews: 41,
    material: '100% Nappa Leather',
    description: 'Structured nappa leather shoulder bag with a half-moon body, top handle and a detachable shoulder strap.',
  },
  {
    id: 405, category: 'bags', brand: 'Studio Nuage', model: 'Ivory Structured Clutch',
    specs: '100% Satin · Spot Clean · 28cm × 16cm', label: 'New In',
    price: 115, oldPrice: null, colors: ['#FDF8F3', '#1C0F09', '#C9A96E'],
    sizes: ['One Size'], inStock: true, rating: 4.7, reviews: 33,
    material: '100% Satin',
    description: 'Sleek structured clutch in ivory satin with a fold-over top and gold-tone clasp. Perfect for events and dinners.',
    colorVariants: [
      { id: 'cv-405-1', productId: 405, colorHex: '#FDF8F3', colorName: 'Ivory', priceModifier: 0, inStock: true },
      { id: 'cv-405-2', productId: 405, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-405-3', productId: 405, colorHex: '#C9A96E', colorName: 'Gold', priceModifier: 15, inStock: true },
    ],
  },
  {
    id: 406, category: 'bags', brand: 'Millicent', model: 'Black Chain Mini Bag',
    specs: '100% Faux Leather · Spot Clean · 18cm × 12cm', label: 'Bestseller',
    price: 95, oldPrice: null, colors: ['#1C0F09', '#C9A96E'],
    sizes: ['One Size'], inStock: true, rating: 4.8, reviews: 112,
    material: '100% Faux Leather',
    description: 'Mini bag with a gold-tone chain strap, quilted front and magnetic clasp. A statement piece that punches above its weight.',
    colorVariants: [
      { id: 'cv-406-1', productId: 406, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-406-2', productId: 406, colorHex: '#C9A96E', colorName: 'Gold', priceModifier: 20, inStock: true },
    ],
  },
  {
    id: 407, category: 'bags', brand: 'The Edit', model: 'Tan Quilted Lambskin Bag',
    specs: '100% Lambskin Leather · Spot Clean · 30cm × 22cm', label: 'Limited',
    price: 345, oldPrice: null, colors: ['#C4A882', '#1C0F09'],
    sizes: ['One Size'], inStock: true, rating: 4.9, reviews: 27,
    material: '100% Lambskin Leather',
    description: 'Diamond-quilted lambskin shoulder bag with double chain straps and a gold clasp. Crafted in limited batches.',
  },
  {
    id: 408, category: 'bags', brand: 'Aria', model: 'Espresso Doctor Bag',
    specs: '100% Smooth Calfskin · Spot Clean · 36cm × 26cm', label: 'New In',
    price: 315, oldPrice: null, colors: ['#2C1A10', '#8C5E3C'],
    sizes: ['One Size'], inStock: true, rating: 4.8, reviews: 19,
    material: '100% Smooth Calfskin',
    description: 'Structured doctor bag in espresso calfskin. Top-handle, frame clasp, suede interior and brass-tone hardware. Architectural and ageless.',
  },
  {
    id: 409, category: 'bags', brand: 'SIENNA', model: 'Caramel Hobo Bag',
    specs: '100% Soft Nappa Leather · Spot Clean · 38cm × 28cm', label: 'Bestseller',
    price: 225, oldPrice: null, colors: ['#C4A882', '#1C0F09', '#8C5E3C'],
    sizes: ['One Size'], inStock: true, rating: 4.7, reviews: 63,
    material: '100% Soft Nappa Leather',
    description: 'Slouchy hobo in buttery nappa leather. Crescent shape, wide shoulder strap and a zip pocket interior.',
    colorVariants: [
      { id: 'cv-409-1', productId: 409, colorHex: '#C4A882', colorName: 'Caramel', priceModifier: 0, inStock: true },
      { id: 'cv-409-2', productId: 409, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-409-3', productId: 409, colorHex: '#8C5E3C', colorName: 'Cognac', priceModifier: 0, inStock: true },
    ],
  },
  {
    id: 410, category: 'bags', brand: 'Maison Leila', model: 'Black Velvet Evening Bag',
    specs: '100% Velvet · Spot Clean · 24cm × 16cm', label: 'New In',
    price: 125, oldPrice: null, colors: ['#1C0F09', '#2C3E50'],
    sizes: ['One Size'], inStock: true, rating: 4.7, reviews: 28,
    material: '100% Velvet', collection: 'Evening Essentials',
    description: 'Midnight velvet evening bag with a chain handle, jewelled clasp and ivory satin lining. Drop it into your evening and watch heads turn.',
  },
];

// ─── ACCESSORIES ─────────────────────────────────────────────────────────────

const ACCESSORIES: Product[] = [
  {
    id: 501, category: 'accessories', brand: 'SIENNA', model: 'Gold Oversized Hoop Earrings',
    specs: '18K Gold-Plated Brass · 5cm Diameter · Hypoallergenic', label: 'Bestseller',
    price: 38, oldPrice: null, colors: ['#C9A96E'],
    sizes: ['One Size'], inStock: true, rating: 4.8, reviews: 219,
    material: '18K Gold-Plated Brass',
    description: 'Classic oversized hoops in warm 18K gold plate. Lightweight everyday jewellery that frames the face beautifully.',
  },
  {
    id: 502, category: 'accessories', brand: 'The Edit', model: 'Cognac Leather Belt',
    specs: '100% Real Leather · 3cm Width · Sizes XS–XL', label: 'Bestseller',
    price: 65, oldPrice: null, colors: ['#8C5E3C', '#1C0F09'],
    sizes: ['XS/S','M/L','XL/XXL'], inStock: true, rating: 4.9, reviews: 87,
    material: '100% Genuine Leather',
    description: 'A slim leather belt with a gold-tone pin buckle and neat stitched edge. Cinch a blazer dress or define a wide-leg trouser.',
    colorVariants: [
      { id: 'cv-502-1', productId: 502, colorHex: '#8C5E3C', colorName: 'Cognac', priceModifier: 0, inStock: true },
      { id: 'cv-502-2', productId: 502, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
    ],
  },
  {
    id: 503, category: 'accessories', brand: 'Lyra Studio', model: 'Ivory Silk Square Scarf',
    specs: '100% Mulberry Silk · Dry Clean · 90cm × 90cm', label: 'New In',
    price: 95, oldPrice: null, colors: ['#FDF8F3', '#C4A882', '#8C5E3C'],
    sizes: ['One Size'], inStock: true, rating: 4.8, reviews: 43,
    material: '100% Mulberry Silk',
    description: 'Hand-rolled 90cm silk scarf with an abstract terracotta print. Wear it knotted at the neck, on a bag or as a hair wrap.',
    colorVariants: [
      { id: 'cv-503-1', productId: 503, colorHex: '#FDF8F3', colorName: 'Ivory', priceModifier: 0, inStock: true },
      { id: 'cv-503-2', productId: 503, colorHex: '#C4A882', colorName: 'Camel', priceModifier: 0, inStock: true },
      { id: 'cv-503-3', productId: 503, colorHex: '#8C5E3C', colorName: 'Cognac', priceModifier: 5, inStock: true },
    ],
  },
  {
    id: 504, category: 'accessories', brand: 'Aria', model: 'Black Oversized Sunglasses',
    specs: 'Acetate Frame · UV400 Protection · Polarised', label: 'Bestseller',
    price: 58, oldPrice: null, colors: ['#1C0F09', '#8C5E3C'],
    sizes: ['One Size'], inStock: true, rating: 4.7, reviews: 134,
    material: 'Premium Acetate',
    description: 'Oversized square frames in deep black with UV400 polarised lenses. Bold, shielding and endlessly chic.',
    colorVariants: [
      { id: 'cv-504-1', productId: 504, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-504-2', productId: 504, colorHex: '#8C5E3C', colorName: 'Tortoise', priceModifier: 5, inStock: true },
    ],
  },
  {
    id: 505, category: 'accessories', brand: 'SIENNA', model: 'Gold Layered Necklace Set',
    specs: '18K Gold-Plated Sterling Silver · 40cm + 46cm · Hypoallergenic', label: 'Bestseller',
    price: 55, oldPrice: null, colors: ['#C9A96E'],
    sizes: ['One Size'], inStock: true, rating: 4.9, reviews: 176,
    material: '18K Gold-Plated Sterling Silver',
    description: 'A set of two delicate layering necklaces — one with a fine pendant star, one a clean chain. Stack or wear individually.',
  },
  {
    id: 506, category: 'accessories', brand: 'Beau Collective', model: 'Brown Cashmere-Lined Gloves',
    specs: '100% Nappa Leather · Cashmere Lined · Sizes XS–XL', label: 'New In',
    price: 88, oldPrice: null, colors: ['#5C4338', '#1C0F09'],
    sizes: ['XS','S','M','L','XL'], inStock: true, rating: 4.8, reviews: 29,
    material: '100% Nappa Leather, Cashmere lining',
    description: 'Buttery nappa leather gloves lined in soft cashmere. A single-stitch seam and clean cuff — understated luxury.',
  },
  {
    id: 507, category: 'accessories', brand: 'Studio Nuage', model: 'Camel Merino Knit Beanie',
    specs: '100% Merino Wool · Machine Wash Cool · One Size', label: 'Sale',
    price: 22, oldPrice: 35, colors: ['#C4A882', '#1C0F09', '#FDF8F3', '#8C5E3C'],
    sizes: ['One Size'], inStock: true, rating: 4.6, reviews: 97,
    material: '100% Merino Wool',
    description: 'Fine merino rib beanie in warm camel. Relaxed fit, minimal branding and a softness that makes it impossible not to wear it every day.',
  },
  {
    id: 508, category: 'accessories', brand: 'Millicent', model: 'Gold Wide Cuff Bracelet',
    specs: '18K Gold-Plated Brass · 3cm Width · Adjustable', label: 'New In',
    price: 65, oldPrice: null, colors: ['#C9A96E'],
    sizes: ['One Size'], inStock: true, rating: 4.7, reviews: 52,
    material: '18K Gold-Plated Brass',
    description: 'Statement cuff in high-shine 18K gold plate. Wide hammered surface and an open back for easy sizing. Wear alone or stacked.',
  },
  {
    id: 509, category: 'accessories', brand: 'Maison Leila', model: 'Leopard Print Silk Scarf',
    specs: '100% Mulberry Silk · Dry Clean · 70cm × 70cm', label: 'Bestseller',
    price: 85, oldPrice: null, colors: ['#C4A882', '#8C5E3C'],
    sizes: ['One Size'], inStock: true, rating: 4.8, reviews: 64,
    material: '100% Mulberry Silk',
    description: 'Hand-printed leopard-spot silk scarf in warm camel and chocolate tones. A SIENNA bestseller in collaboration with Maison Leila.',
  },
  {
    id: 510, category: 'accessories', brand: 'SIENNA', model: 'Black Wide Waist Belt',
    specs: '100% Real Leather · 7cm Width · Sizes XS–XL', label: 'Bestseller',
    price: 75, oldPrice: null, colors: ['#1C0F09', '#8C5E3C'],
    sizes: ['XS','S','M','L','XL'], inStock: true, rating: 4.8, reviews: 103,
    material: '100% Genuine Leather',
    description: 'A wide corset-style waist belt in smooth leather with gold-tone eyelet detailing. Transforms any outfit instantly.',
    colorVariants: [
      { id: 'cv-510-1', productId: 510, colorHex: '#1C0F09', colorName: 'Black', priceModifier: 0, inStock: true },
      { id: 'cv-510-2', productId: 510, colorHex: '#8C5E3C', colorName: 'Cognac', priceModifier: 0, inStock: true },
    ],
  },
];

// ─── COMBINED CATALOG ─────────────────────────────────────────────────────────

export const ALL_PRODUCTS: Product[] = [
  ...DRESSES, ...TOPS, ...BOTTOMS, ...BAGS, ...ACCESSORIES,
];

export function getProductById(id: number): Product | undefined {
  return ALL_PRODUCTS.find(p => p.id === id);
}

// ─── CATEGORY META ────────────────────────────────────────────────────────────

export const CATEGORY_META: Record<string, CategoryMeta> = {
  dresses: {
    label: 'Dresses',
    subtitle: 'From midi wraps to silk maxis — a dress for every story.',
    subs: ['All Dresses', 'Midi', 'Maxi', 'Mini', 'Wrap', 'Knit', 'Evening'],
  },
  tops: {
    label: 'Tops & Knitwear',
    subtitle: 'The layers that make every outfit. Blouses, bodysuits, knits and more.',
    subs: ['All Tops', 'Blouses', 'Knitwear', 'Bodysuits', 'Camisoles', 'Shirts'],
  },
  bottoms: {
    label: 'Bottoms',
    subtitle: 'Trousers, skirts and denim crafted to be lived in.',
    subs: ['All Bottoms', 'Trousers', 'Skirts', 'Jeans', 'Shorts'],
  },
  bags: {
    label: 'Bags',
    subtitle: 'Carry something beautiful. Totes, crossbodies and evening pieces.',
    subs: ['All Bags', 'Totes', 'Crossbody', 'Shoulder', 'Clutches', 'Mini Bags'],
  },
  accessories: {
    label: 'Accessories',
    subtitle: 'The finishing touch. Jewellery, scarves, belts and sunglasses.',
    subs: ['All Accessories', 'Jewellery', 'Scarves', 'Belts', 'Sunglasses', 'Gloves'],
  },
};

// ─── NAV ITEMS ────────────────────────────────────────────────────────────────

export const NAV_ITEMS = [
  { k: 'dresses',     l: 'Dresses',      sub: ['All Dresses', 'Midi', 'Maxi', 'Mini', 'Wrap', 'Knit', 'Evening'] },
  { k: 'tops',        l: 'Tops',         sub: ['All Tops', 'Blouses', 'Knitwear', 'Bodysuits', 'Camisoles', 'Shirts'] },
  { k: 'bottoms',     l: 'Bottoms',      sub: ['All Bottoms', 'Trousers', 'Skirts', 'Jeans', 'Shorts'] },
  { k: 'bags',        l: 'Bags',         sub: ['All Bags', 'Totes', 'Crossbody', 'Shoulder', 'Clutches', 'Mini Bags'] },
  { k: 'accessories', l: 'Accessories',  sub: ['All Accessories', 'Jewellery', 'Scarves', 'Belts', 'Sunglasses', 'Gloves'] },
];

// ─── BRANDS ──────────────────────────────────────────────────────────────────

export const BRANDS_DATA: Brand[] = [
  { name: 'SIENNA',          icon: '' },
  { name: 'Maison Leila',    icon: '' },
  { name: 'Studio Nuage',    icon: '' },
  { name: 'Beau Collective', icon: '' },
  { name: 'Lyra Studio',     icon: '' },
  { name: 'Millicent',       icon: '' },
  { name: 'The Edit',        icon: '' },
  { name: 'Aria',            icon: '' },
];

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

export const REVIEWS_DATA: Testimonial[] = [
  {
    name: 'Isabelle M.', initial: 'I', color: '#8C5E3C', date: 'November 2025', rating: 5,
    text: "The Cognac Wrap Midi is the most flattering dress I've ever worn. I wore it to a wedding and got more compliments than the bride. Exquisite quality.",
  },
  {
    name: 'Priya S.', initial: 'P', color: '#C4A882', date: 'October 2025', rating: 5,
    text: 'My SIENNA leather tote is the best bag I have ever owned. Three months in and it only looks better. Worth every penny.',
  },
  {
    name: 'Charlotte R.', initial: 'C', color: '#7C3F2A', date: 'December 2025', rating: 5,
    text: 'The camel wide-leg trousers are absolutely perfect. The drape is incredible and the waist sits exactly right. Ordering a second pair.',
  },
  {
    name: 'Amara O.', initial: 'A', color: '#5C4338', date: 'January 2026', rating: 5,
    text: 'Everything from SIENNA is consistently exceptional. The cashmere knit is the softest thing I own. Packaging is gorgeous too.',
  },
  {
    name: 'Jenna L.', initial: 'J', color: '#C9A96E', date: 'February 2026', rating: 5,
    text: "The black corset top is a showstopper. Incredibly well-made — the boning is comfortable and it photographed beautifully. Delivery was next-day.",
  },
];

// ─── FAQs ─────────────────────────────────────────────────────────────────────

export const FAQS_DATA: FAQ[] = [
  {
    q: 'What is your returns policy?',
    a: "We offer free returns within 30 days of delivery. Items must be unworn with all tags attached. Book a return via your account and we'll collect from your door.",
  },
  {
    q: 'How quickly will my order arrive?',
    a: 'Free standard delivery arrives in 2–3 working days. Next-day delivery (order before 2pm Mon–Fri) is £4.99.',
  },
  {
    q: 'How do I find my size?',
    a: "We use UK sizing. Our size guide on each product page includes measurements. If you're between sizes, size up for dresses and relaxed-fit pieces.",
  },
  {
    q: 'Are your leather goods genuine?',
    a: 'Yes — all leather products are made from genuine animal leather unless stated as faux. We list exact materials in every product description.',
  },
  {
    q: 'Can I order as a gift?',
    a: "Tick 'This is a gift' at checkout and we will include a handwritten card and ship in our signature ribbon-tied tissue packaging.",
  },
];
