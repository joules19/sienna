export type Category = 'phones' | 'macbooks' | 'laptops' | 'desktops' | 'accessories';
export type Condition = 'Excellent' | 'Good' | 'Fair' | 'New';
export type OrderStatus = 'pending' | 'confirmed' | 'dispatched' | 'delivered' | 'cancelled';
export type RepairStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type SellInquiryStatus = 'pending' | 'accepted' | 'rejected' | 'completed';

export interface ProductImage {
  id: string;
  productId: number;
  url: string;
  alt: string;
  sortOrder: number;
  priceModifier: number; // added to base price when this image is selected; 0 = no change
  isPrimary: boolean;
}

export interface ColorVariant {
  id: string;
  productId: number;
  colorHex: string;
  colorName: string;
  priceModifier: number; // added to base price when this color is selected; 0 = no change
  inStock: boolean;
}

export interface Product {
  id: number;
  category: Category;
  brand: string;
  model: string;
  specs: string;
  condition: Condition;
  price: number; // base price
  oldPrice: number | null;
  colors: string[]; // hex codes kept for backward compat / ProductCard usage
  inStock: boolean;
  rating: number;
  reviews: number;
  description?: string;
  images?: ProductImage[];
  colorVariants?: ColorVariant[];
}

export interface CartItem extends Product {
  quantity: number;
  cartId: string; // composite key: `${productId}-${colorHex}-${imageId}`
  unitPrice: number; // base price + active modifiers
  selectedColorHex?: string;
  selectedColorName?: string;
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
  selectedImageId?: string;
}

export interface RepairBooking {
  id?: string;
  serviceName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deviceDescription: string;
  preferredDate: string;
  status?: RepairStatus;
  createdAt?: string;
}

export interface SellInquiry {
  id?: string;
  brand: string;
  model: string;
  condition: string;
  quotedPrice: number;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  status?: SellInquiryStatus;
  createdAt?: string;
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
