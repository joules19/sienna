export type Category = 'dresses' | 'tops' | 'bottoms' | 'bags' | 'accessories';
export type ProductLabel = 'New In' | 'Bestseller' | 'Sale' | 'Limited';
export type OrderStatus = 'pending' | 'confirmed' | 'dispatched' | 'delivered' | 'cancelled';

export interface ProductImage {
  id: string;
  productId: number;
  url: string;
  alt: string;
  sortOrder: number;
  priceModifier: number;
  isPrimary: boolean;
}

export interface ColorVariant {
  id: string;
  productId: number;
  colorHex: string;
  colorName: string;
  priceModifier: number;
  inStock: boolean;
}

export interface SizeVariant {
  id: string;
  productId: number;
  size: string;
  inStock: boolean;
  stockQty: number;
}

export interface Product {
  id: number;
  category: Category;
  brand: string;
  model: string;
  specs: string;           // material · care · fit details
  label: ProductLabel;     // badge: New In / Bestseller / Sale / Limited
  price: number;
  oldPrice: number | null;
  colors: string[];        // hex codes for color swatches
  sizes: string[];         // available sizes e.g. ['XS','S','M','L','XL'] or ['6','8','10','12','14','16']
  inStock: boolean;
  rating: number;
  reviews: number;
  description?: string;
  material?: string;
  fit?: string;
  collection?: string;
  images?: ProductImage[];
  colorVariants?: ColorVariant[];
  sizeVariants?: SizeVariant[];
}

export interface CartItem extends Product {
  quantity: number;
  cartId: string;          // `${productId}-${colorHex}-${size}`
  unitPrice: number;
  selectedColorHex?: string;
  selectedColorName?: string;
  selectedSize?: string;
  selectedImageId?: string;
  selectedImageUrl?: string;
}

export interface Order {
  id?: string;
  customerEmail: string;
  customerName: string;
  addressLine1: string;
  city: string;
  postcode: string;
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  createdAt?: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id?: number;
  orderId?: string;
  productId: number;
  quantity: number;
  priceAtPurchase: number;
  selectedColor?: string;
  selectedSize?: string;
  selectedImageId?: string;
}

export interface Review {
  id: string;
  productId: number;
  userId?: string | null;
  reviewerName: string;
  reviewerEmail?: string | null;
  rating: number;
  title?: string | null;
  body: string;
  isVerifiedPurchase: boolean;
  isApproved: boolean;
  createdAt: string;
}

export interface ReviewStats {
  average: number;
  count: number;
  distribution: Record<number, number>;
}

export interface Testimonial {
  name: string;
  initial: string;
  color: string;
  date: string;
  rating: number;
  text: string;
}

export interface Profile {
  id: string;
  fullName?: string | null;
  phone?: string | null;
  addressLine1?: string | null;
  city?: string | null;
  postcode?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface CategoryMeta {
  label: string;
  subtitle: string;
  subs: string[];
}

export interface Brand {
  name: string;
  icon: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
  bannerUrl?: string;
  season?: string;
  isActive: boolean;
}
