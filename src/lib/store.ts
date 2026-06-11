import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, CartItem } from './types';

interface AddItemOptions {
  colorHex?: string;
  colorName?: string;
  selectedSize?: string;
  imageId?: string;
  imageUrl?: string;
  unitPrice?: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, options?: AddItemOptions) => void;
  removeItem: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: (open?: boolean) => void;
  totalItems: () => number;
  totalPrice: () => number;
}

function makeCartId(productId: number, colorHex?: string, size?: string) {
  return `${productId}-${colorHex ?? 'default'}-${size ?? 'default'}`;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, options = {}) => {
        const { colorHex, colorName, selectedSize, imageId, imageUrl, unitPrice } = options;
        const cartId = makeCartId(product.id, colorHex, selectedSize);
        const resolvedPrice = unitPrice ?? product.price;

        const currentItems = get().items;
        const existingItem = currentItems.find(item => item.cartId === cartId);

        if (existingItem) {
          set({
            items: currentItems.map(item =>
              item.cartId === cartId
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          const newItem: CartItem = {
            ...product,
            cartId,
            quantity: 1,
            unitPrice: resolvedPrice,
            selectedColorHex: colorHex,
            selectedColorName: colorName,
            selectedSize,
            selectedImageId: imageId,
            selectedImageUrl: imageUrl,
          };
          set({ items: [...currentItems, newItem] });
        }
        set({ isOpen: true });
      },

      removeItem: (cartId) => {
        set({ items: get().items.filter(item => item.cartId !== cartId) });
      },

      updateQuantity: (cartId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(cartId);
          return;
        }
        set({
          items: get().items.map(item =>
            item.cartId === cartId ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      toggleCart: (open) => set(state => ({ isOpen: open ?? !state.isOpen })),

      totalItems: () => get().items.reduce((acc, item) => acc + item.quantity, 0),

      totalPrice: () =>
        get().items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0),
    }),
    { name: 'sienna-cart-v1', partialize: (state) => ({ items: state.items }) }
  )
);
