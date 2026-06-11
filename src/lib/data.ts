import { Product, CategoryMeta, Brand, Testimonial, FAQ, Category } from './types';

export const PHONES: Product[] = [
  { id: 1, category: 'phones', brand: 'Apple', model: 'iPhone SE (2020) 64GB Black', specs: '64GB · Black · Unlocked · Good Condition', condition: 'Good', price: 69.99, oldPrice: 119.99, colors: ['#1A1A1A', '#C0392B', '#F5F5F5'], inStock: true, rating: 4.6, reviews: 312 },
  { id: 2, category: 'phones', brand: 'Apple', model: 'iPhone SE (2022) 5G 64GB Midnight', specs: '64GB · Midnight · Unlocked · Good Condition', condition: 'Good', price: 119.99, oldPrice: 199.99, colors: ['#1A1A1A', '#C0392B', '#F5F5F5'], inStock: true, rating: 4.7, reviews: 198 },
  { id: 3, category: 'phones', brand: 'Apple', model: 'iPhone SE (2022)', specs: '64GB · Starlight · Unlocked', condition: 'Good', price: 99.99, oldPrice: 120.00, colors: ['#F5F5F5', '#C0392B', '#1A1A1A'], inStock: true, rating: 4.6, reviews: 241 },
  { id: 4, category: 'phones', brand: 'Apple', model: 'iPhone SE (2020) 64GB Unlocked', specs: '64GB · Black · Unlocked', condition: 'Good', price: 59.99, oldPrice: 120.00, colors: ['#1A1A1A', '#C0392B', '#F5F5F5'], inStock: true, rating: 4.5, reviews: 189 },
  { id: 5, category: 'phones', brand: 'Apple', model: 'iPhone X', specs: '64GB · Space Grey · Unlocked', condition: 'Good', price: 99.99, oldPrice: 120.00, colors: ['#2D2D2D', '#E8E8E8'], inStock: true, rating: 4.4, reviews: 412 },
  { id: 6, category: 'phones', brand: 'Apple', model: 'iPhone 11', specs: '64GB · Black · Unlocked · Good', condition: 'Good', price: 149.99, oldPrice: 199.99, colors: ['#1A1A1A', '#F5F5F5', '#6B5B95'], inStock: true, rating: 4.8, reviews: 541 },
  { id: 7, category: 'phones', brand: 'Apple', model: 'iPhone 12', specs: '128GB · Black · Unlocked · Excellent', condition: 'Excellent', price: 229.99, oldPrice: 279.99, colors: ['#1A1A1A', '#F5F5F5', '#264653'], inStock: true, rating: 4.8, reviews: 423 },
  { id: 8, category: 'phones', brand: 'Apple', model: 'iPhone 13', specs: '128GB · Midnight · Unlocked · Excellent', condition: 'Excellent', price: 329.99, oldPrice: 429.99, colors: ['#1A1A1A', '#E8E8E8', '#4E9F3D'], inStock: true, rating: 4.9, reviews: 289 },
  { id: 9, category: 'phones', brand: 'Apple', model: 'iPhone 14', specs: '128GB · Midnight · Unlocked · Excellent', condition: 'Excellent', price: 449.99, oldPrice: 549.99, colors: ['#1A1A1A', '#F5F5F5', '#4A6FA5'], inStock: true, rating: 4.9, reviews: 167 },
  { id: 10, category: 'phones', brand: 'Samsung', model: 'Galaxy S23 128GB', specs: '128GB · Phantom Black · Unlocked', condition: 'Excellent', price: 349.99, oldPrice: 449.99, colors: ['#1A1A1A', '#C8AA7C', '#7CB5A0'], inStock: true, rating: 4.7, reviews: 234 },
  { id: 11, category: 'phones', brand: 'Samsung', model: 'Galaxy A54 5G', specs: '128GB · Awesome Black · Unlocked', condition: 'Excellent', price: 189.99, oldPrice: 249.99, colors: ['#1A1A1A', '#7CB5A0', '#C8AA7C'], inStock: true, rating: 4.5, reviews: 178 },
  { id: 12, category: 'phones', brand: 'Samsung', model: 'Galaxy S22', specs: '128GB · Phantom White · Unlocked', condition: 'Good', price: 259.99, oldPrice: 329.99, colors: ['#F5F5F5', '#1A1A1A', '#C0392B'], inStock: true, rating: 4.6, reviews: 312 },
  { id: 13, category: 'phones', brand: 'Google', model: 'Pixel 7a', specs: '128GB · Charcoal · Unlocked', condition: 'Excellent', price: 279.99, oldPrice: 349.99, colors: ['#1A1A1A', '#E8E8E8', '#4E9F3D'], inStock: true, rating: 4.7, reviews: 156 },
  { id: 14, category: 'phones', brand: 'Google', model: 'Pixel 7 Pro', specs: '128GB · Obsidian · Unlocked', condition: 'Excellent', price: 399.99, oldPrice: 499.99, colors: ['#1A1A1A', '#E8E8E8', '#C8AA7C'], inStock: true, rating: 4.8, reviews: 203 },
  { id: 15, category: 'phones', brand: 'OnePlus', model: 'OnePlus 11 5G', specs: '256GB · Titan Black · Unlocked', condition: 'Excellent', price: 379.99, oldPrice: 499.99, colors: ['#1A1A1A', '#7CB5A0'], inStock: true, rating: 4.6, reviews: 89 },
];

export const MACBOOKS: Product[] = [
  {
    id: 101, category: 'macbooks', brand: 'Apple', model: 'MacBook Air M1 13"',
    specs: '8GB RAM · 256GB SSD · QWERTY English', condition: 'Excellent', price: 549.99, oldPrice: 999.00,
    colors: ['#3D3D3D', '#E8E8E8', '#C0BDB8'], inStock: true, rating: 4.9, reviews: 341,
    // Demo: colour selection affects price
    colorVariants: [
      { id: '101-grey', productId: 101, colorHex: '#3D3D3D', colorName: 'Space Grey', priceModifier: 0, inStock: true },
      { id: '101-silver', productId: 101, colorHex: '#E8E8E8', colorName: 'Silver', priceModifier: 0, inStock: true },
      { id: '101-gold', productId: 101, colorHex: '#C0BDB8', colorName: 'Gold', priceModifier: 50, inStock: true },
    ],
  },
  { id: 102, category: 'macbooks', brand: 'Apple', model: 'MacBook Air M1 13" — Gold', specs: '8GB RAM · 512GB SSD · QWERTY English', condition: 'Excellent', price: 649.99, oldPrice: 1099.00, colors: ['#C0A882', '#E8E8E8'], inStock: true, rating: 4.9, reviews: 287 },
  { id: 103, category: 'macbooks', brand: 'Apple', model: 'MacBook Pro 14" M1 Pro', specs: '16GB RAM · 512GB SSD · Space Grey', condition: 'Excellent', price: 999.99, oldPrice: 1999.99, colors: ['#3D3D3D', '#E8E8E8'], inStock: true, rating: 5.0, reviews: 198 },
  { id: 104, category: 'macbooks', brand: 'Apple', model: 'MacBook Pro 16" M1 Pro', specs: '16GB RAM · 1TB SSD · Space Grey', condition: 'Excellent', price: 1199.99, oldPrice: 2499.99, colors: ['#3D3D3D', '#E8E8E8'], inStock: true, rating: 5.0, reviews: 145 },
  { id: 105, category: 'macbooks', brand: 'Apple', model: 'MacBook Air M2 13" — Midnight', specs: '8GB RAM · 256GB SSD · QWERTY English', condition: 'Excellent', price: 799.99, oldPrice: 1299.00, colors: ['#1A2B3C', '#E8E8E8', '#C0A882'], inStock: true, rating: 4.9, reviews: 112 },
  { id: 106, category: 'macbooks', brand: 'Apple', model: 'MacBook Pro 13" M2', specs: '8GB RAM · 512GB SSD · Space Grey', condition: 'Good', price: 749.99, oldPrice: 1499.99, colors: ['#3D3D3D', '#E8E8E8'], inStock: true, rating: 4.8, reviews: 89 },
  { id: 107, category: 'macbooks', brand: 'Apple', model: 'MacBook Air 13" Intel — Silver', specs: '8GB RAM · 256GB SSD · QWERTY', condition: 'Good', price: 349.99, oldPrice: 599.99, colors: ['#E8E8E8', '#3D3D3D'], inStock: true, rating: 4.6, reviews: 234 },
];

export const LAPTOPS: Product[] = [
  { id: 201, category: 'laptops', brand: 'Dell', model: 'Latitude 5420 14"', specs: 'Core i5-1145G7 · 16GB · 256GB NVMe · Win 11 Pro', condition: 'Good', price: 229.99, oldPrice: null, colors: ['#3D3D3D'], inStock: true, rating: 4.6, reviews: 234 },
  { id: 202, category: 'laptops', brand: 'Dell', model: 'Latitude 5420 14"', specs: 'Core i5-1145G7 · 16GB · 512GB NVMe · Win 11 Pro', condition: 'Good', price: 239.99, oldPrice: null, colors: ['#3D3D3D'], inStock: true, rating: 4.6, reviews: 189 },
  { id: 203, category: 'laptops', brand: 'Dell', model: 'Latitude 3420 14"', specs: 'Core i5-1135G7 · 8GB · 256GB SSD · Win 11 Pro', condition: 'Good', price: 178.00, oldPrice: null, colors: ['#3D3D3D'], inStock: true, rating: 4.5, reviews: 156 },
  { id: 204, category: 'laptops', brand: 'Dell', model: 'Latitude 5310 13"', specs: 'Core i5-10210U · 16GB · 256GB NVMe · Win 11 Pro', condition: 'Good', price: 169.99, oldPrice: null, colors: ['#3D3D3D'], inStock: false, rating: 4.5, reviews: 201 },
  { id: 205, category: 'laptops', brand: 'Lenovo', model: 'ThinkPad X13 G2 13"', specs: 'Core i7-1165G7 · 16GB · 256GB SSD · QWERTY', condition: 'Good', price: 199.00, oldPrice: 399.00, colors: ['#1A1A1A'], inStock: true, rating: 4.7, reviews: 178 },
  { id: 206, category: 'laptops', brand: 'Lenovo', model: 'ThinkPad T14 G1 14"', specs: 'Core i5-10210U · 16GB · 256GB NVMe · Win 11 Pro', condition: 'Good', price: 179.99, oldPrice: null, colors: ['#1A1A1A'], inStock: true, rating: 4.6, reviews: 145 },
  { id: 207, category: 'laptops', brand: 'Lenovo', model: 'ThinkPad T14 G2 14"', specs: 'Core i5-1145G7 · 16GB · 256GB NVMe · Win 11 Pro', condition: 'Good', price: 279.99, oldPrice: null, colors: ['#1A1A1A'], inStock: true, rating: 4.7, reviews: 123 },
  { id: 208, category: 'laptops', brand: 'HP', model: 'EliteBook 840 G8 14"', specs: 'Core i5-1145G7 · 16GB · 512GB SSD · Win 11 Pro', condition: 'Excellent', price: 299.99, oldPrice: null, colors: ['#3D3D3D'], inStock: true, rating: 4.6, reviews: 167 },
  { id: 209, category: 'laptops', brand: 'Lenovo', model: 'ThinkPad T14 G2 14" — Save £200', specs: 'Core i5-1145G7 · 16GB · 512GB SSD · Win 11 Pro', condition: 'Good', price: 199.00, oldPrice: 399.00, colors: ['#1A1A1A'], inStock: true, rating: 4.8, reviews: 98 },
];

export const DESKTOPS: Product[] = [
  { id: 301, category: 'desktops', brand: 'Dell', model: 'OptiPlex 7080 SFF', specs: 'Core i7-10700 · 16GB · 512GB SSD · Win 11 Pro', condition: 'Excellent', price: 349.99, oldPrice: 599.99, colors: ['#1A1A1A'], inStock: true, rating: 4.7, reviews: 112 },
  { id: 302, category: 'desktops', brand: 'HP', model: 'EliteDesk 800 G6 SFF', specs: 'Core i5-10500 · 8GB · 256GB SSD · Win 11 Pro', condition: 'Good', price: 179.99, oldPrice: 299.99, colors: ['#3D3D3D'], inStock: true, rating: 4.5, reviews: 89 },
  { id: 303, category: 'desktops', brand: 'Dell', model: 'OptiPlex 5090 MFF', specs: 'Core i5-10500T · 16GB · 256GB SSD · Win 11', condition: 'Good', price: 249.99, oldPrice: 399.99, colors: ['#1A1A1A'], inStock: true, rating: 4.6, reviews: 134 },
  { id: 304, category: 'desktops', brand: 'HP', model: 'ProDesk 600 G6 SFF', specs: 'Core i7-10700 · 16GB · 512GB SSD · Win 11 Pro', condition: 'Excellent', price: 329.99, oldPrice: 549.99, colors: ['#3D3D3D'], inStock: true, rating: 4.7, reviews: 78 },
  { id: 305, category: 'desktops', brand: 'Dell', model: 'OptiPlex 3080 MT', specs: 'Core i5-10500 · 8GB · 256GB SSD · Win 11', condition: 'Good', price: 189.99, oldPrice: null, colors: ['#1A1A1A'], inStock: true, rating: 4.4, reviews: 67 },
  { id: 306, category: 'desktops', brand: 'HP', model: 'EliteDesk 800 G5 TWR', specs: 'Core i9-9900K · 32GB · 1TB SSD · Win 11 Pro', condition: 'Excellent', price: 549.99, oldPrice: 899.99, colors: ['#3D3D3D'], inStock: true, rating: 4.8, reviews: 45 },
];

export const ACCESSORIES: Product[] = [
  { id: 401, category: 'accessories', brand: 'Samsung', model: 'Samsung 15W Type-C Fast Charger', specs: 'Power Adapter + USB-C Cable 1m', condition: 'New', price: 4.99, oldPrice: 11.99, colors: ['#1A1A1A', '#F5F5F5'], inStock: true, rating: 4.4, reviews: 567 },
  { id: 402, category: 'accessories', brand: 'Samsung', model: 'Samsung 25W Super Fast Charger', specs: 'Plug with USB-C Cable 1m', condition: 'New', price: 4.99, oldPrice: 19.99, colors: ['#1A1A1A', '#F5F5F5'], inStock: true, rating: 4.6, reviews: 423 },
  { id: 403, category: 'accessories', brand: 'Samsung', model: 'Samsung AKG Type-C Earphones', specs: 'EO-IC100BBEGEU · Black', condition: 'New', price: 14.99, oldPrice: null, colors: ['#1A1A1A'], inStock: true, rating: 4.3, reviews: 234 },
  { id: 404, category: 'accessories', brand: 'Samsung', model: 'Samsung EHS64 Earbud Earphones', specs: '3.5mm · Black', condition: 'New', price: 4.99, oldPrice: null, colors: ['#1A1A1A'], inStock: true, rating: 4.2, reviews: 189 },
  { id: 405, category: 'accessories', brand: 'Samsung', model: 'Samsung AKG IC100 Earphones', specs: 'Type-C · White', condition: 'New', price: 14.99, oldPrice: null, colors: ['#F5F5F5'], inStock: true, rating: 4.3, reviews: 156 },
  {
    id: 406, category: 'accessories', brand: 'Apple', model: 'Apple 20W USB-C Power Adapter',
    specs: 'Fast Charging · White · s', condition: 'New', price: 14.99, oldPrice: 29.99,
    colors: ['#F5F5F5'], inStock: true, rating: 4.7, reviews: 278,
    // Demo: price changes per image selection
    images: [
      { id: '406-full', productId: 406, url: '', alt: 'Full Kit (Head + Cable)', sortOrder: 0, priceModifier: 0, isPrimary: true },
      { id: '406-head', productId: 406, url: '', alt: 'Charger Head Only', sortOrder: 1, priceModifier: -5, isPrimary: false },
      { id: '406-cable', productId: 406, url: '', alt: 'USB-C Cable Only (1m)', sortOrder: 2, priceModifier: -8, isPrimary: false },
      { id: '406-2pack', productId: 406, url: '', alt: 'Twin Pack (2 full kits)', sortOrder: 3, priceModifier: 10.01, isPrimary: false },
    ],
  },
  { id: 407, category: 'accessories', brand: 'Apple', model: 'Apple Lightning to USB-C Cable 1m', specs: 'MFi Certified · White · Braided', condition: 'New', price: 9.99, oldPrice: 19.99, colors: ['#F5F5F5'], inStock: true, rating: 4.5, reviews: 312 },
  {
    id: 408, category: 'accessories', brand: 'Generic', model: 'Wireless Charging Stand 3-in-1',
    specs: 'iPhone / AirPods / Apple Watch · 15W', condition: 'New', price: 24.99, oldPrice: 49.99,
    colors: ['#1A1A1A', '#F5F5F5'], inStock: true, rating: 4.5, reviews: 134,
    // Demo: color affects price
    colorVariants: [
      { id: '408-black', productId: 408, colorHex: '#1A1A1A', colorName: 'Space Black', priceModifier: 0, inStock: true },
      { id: '408-white', productId: 408, colorHex: '#F5F5F5', colorName: 'Arctic White', priceModifier: 0, inStock: true },
    ],
  },
  { id: 409, category: 'accessories', brand: 'Generic', model: 'Tempered Glass Screen Protector', specs: 'Universal 6.1" · Pack of 2', condition: 'New', price: 3.99, oldPrice: 9.99, colors: ['none'], inStock: true, rating: 4.1, reviews: 456 },
];

export const ALL_PRODUCTS: Product[] = [...PHONES, ...MACBOOKS, ...LAPTOPS, ...DESKTOPS, ...ACCESSORIES];

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  phones: { label: 'Mobile Phones', subtitle: 'Smartphones & Mobile Devices', subs: ['All Phones', 'Apple iPhone', 'Samsung Galaxy', 'Google Pixel', 'OnePlus', 'Budget Phones', 'Flagship Phones'] },
  macbooks: { label: 'Apple MacBooks', subtitle: 'MacBooks & Apple Laptops', subs: ['All MacBooks', 'MacBook Air', 'MacBook Pro', 'MacBook Air M1', 'MacBook Air M2', 'MacBook Pro M1', 'MacBook Intel'] },
  laptops: { label: 'Laptops', subtitle: 'Laptops & Notebooks', subs: ['All Laptops', 'Dell Laptops', 'Lenovo ThinkPad', 'HP EliteBook', 'Gaming Laptops', 'Chromebooks'] },
  desktops: { label: 'Desktop PCs', subtitle: 'Desktop PCs & Workstations', subs: ['All Desktops', 'Dell OptiPlex', 'HP EliteDesk', 'Gaming PCs', 'Mini PCs', 'All-in-One'] },
  accessories: { label: 'Accessories', subtitle: 'Phone & Laptop Accessories', subs: ['All Accessories', 'Chargers', 'Cases', 'Earphones', 'Cables', 'Screen Protectors'] },
};

export const NAV_ITEMS = [
  { l: 'Phones', k: 'phones', sub: CATEGORY_META.phones.subs },
  { l: 'MacBooks', k: 'macbooks', sub: CATEGORY_META.macbooks.subs },
  { l: 'Laptops', k: 'laptops', sub: CATEGORY_META.laptops.subs },
  { l: 'Desktops', k: 'desktops', sub: CATEGORY_META.desktops.subs },
  { l: 'Accessories', k: 'accessories', sub: CATEGORY_META.accessories.subs },
];

export const BRANDS_DATA: Brand[] = [
  { name: 'iPhone', icon: 'https://cdn.simpleicons.org/apple/1A1A1A' },
  { name: 'Samsung', icon: 'https://cdn.simpleicons.org/samsung/1428A0' },
  { name: 'Dell', icon: 'https://cdn.simpleicons.org/dell/007DB8' },
  { name: 'Lenovo', icon: 'https://cdn.simpleicons.org/lenovo/E2001A' },
  { name: 'HP', icon: 'https://cdn.simpleicons.org/hp/0096D6' },
];

export const REVIEWS_DATA: Testimonial[] = [
  { name: 'Akinyemi O.', initial: 'A', color: '#E67E22', date: 'Apr 2025', rating: 5, text: "You guys are amazing. I got my laptop delivered barely 48hrs after I ordered online. It is almost like brand new. Highly recommended!" },
  { name: 'Ryan M.', initial: 'R', color: '#2980B9', date: 'Mar 2025', rating: 5, text: "Great quality product and an added bonus for productivity. Touchscreen display fitted perfectly. Will buy again." },
  { name: 'Folashade O.', initial: 'F', color: '#8E44AD', date: 'Jul 2025', rating: 5, text: "This laptop is all I needed. Big thanks for the free next day delivery. I will definitely recommend to everyone." },
  { name: 'James T.', initial: 'J', color: '#27AE60', date: 'Mar 2025', rating: 5, text: "Arrived next day, perfectly packaged. Phone looks brand new. Excellent service and incredible value for money." },
  { name: 'Sarah M.', initial: 'S', color: '#C0392B', date: 'Feb 2025', rating: 5, text: "Bought for my daughter — she loves it. Battery life is great, it came fully reset and looked spotless. Five stars!" },
];

export const FAQS_DATA: FAQ[] = [
  { q: 'Is The Tech Quality-Checked?', a: 'Absolutely. Every device we sell is inspected and graded before listing. Excellent condition items look and perform like new, and everything ships with a 12-month warranty.' },
  { q: 'Why Buy From The Phone Shop?', a: 'Save up to 70% vs high-street prices while getting the same performance. We offer free next-day UK delivery, no-quibble returns, and a 12-month warranty on every device.' },
  { q: 'How Do You Grade Your Products?', a: 'Every device is graded before sale. Excellent means like new — no visible marks. Good means fully functional with light signs of use. Fair means functional with visible wear. All grades are fully tested.' },
  { q: 'Do You Deliver Across The UK?', a: 'Yes! The Phone Shop offers free next-day delivery across the UK on all orders. We stock phones, MacBooks, laptops, desktops and accessories.' },
  { q: 'Is Pre-Owned Tech Worth It?', a: 'Absolutely — you get the same performance at a fraction of the price, backed by our 12-month warranty, no-quibble returns, and free next-day delivery on every order.' },
];

export function getProductsByCategory(category: Category): Product[] {
  return ALL_PRODUCTS.filter(p => p.category === category);
}

export function getProductById(id: number): Product | undefined {
  return ALL_PRODUCTS.find(p => p.id === id);
}
