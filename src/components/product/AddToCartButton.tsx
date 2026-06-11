"use client";

import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/lib/store';
import { cn } from '@/lib/utils';

interface AddToCartButtonProps {
  product: Product;
  unitPrice?: number;
  selectedColorHex?: string;
  selectedColorName?: string;
  selectedImageId?: string;
  selectedImageUrl?: string;
  className?: string;
}

export function AddToCartButton({
  product,
  unitPrice,
  selectedColorHex,
  selectedColorName,
  selectedImageId,
  selectedImageUrl,
  className,
}: AddToCartButtonProps) {
  const addItem = useCart(state => state.addItem);
  const [added, setAdded] = React.useState(false);

  function handleClick() {
    addItem(product, {
      colorHex: selectedColorHex,
      colorName: selectedColorName,
      imageId: selectedImageId,
      imageUrl: selectedImageUrl,
      unitPrice,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <button
      onClick={handleClick}
      disabled={!product.inStock}
      className={cn(
        "flex-grow bg-[#1A2B5E] text-white font-bungee text-sm py-5 tracking-widest shadow-retro-md hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-retro-sm transition-all flex items-center justify-center gap-3",
        added && "bg-green-600 translate-x-[2px] translate-y-[2px] shadow-retro-sm",
        !product.inStock && "bg-gray-300 text-gray-500 cursor-not-allowed shadow-none hover:translate-x-0 hover:translate-y-0",
        className
      )}
    >
      <ShoppingCart size={18} strokeWidth={2.5} />
      {added ? 'ADDED!' : 'ADD TO CART'}
    </button>
  );
}
