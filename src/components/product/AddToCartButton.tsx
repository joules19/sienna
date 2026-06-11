"use client";

import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/lib/store';
import { cn } from '@/lib/utils';

interface AddToCartButtonProps {
  product: Product;
  unitPrice?: number;
  selectedColorHex?: string;
  selectedColorName?: string;
  selectedSize?: string;
  selectedImageId?: string;
  selectedImageUrl?: string;
  className?: string;
}

export function AddToCartButton({
  product,
  unitPrice,
  selectedColorHex,
  selectedColorName,
  selectedSize,
  selectedImageId,
  selectedImageUrl,
  className,
}: AddToCartButtonProps) {
  const addItem = useCart(state => state.addItem);
  const [added, setAdded] = React.useState(false);

  function handleClick() {
    addItem(product, {
      colorHex:     selectedColorHex,
      colorName:    selectedColorName,
      selectedSize: selectedSize,
      imageId:      selectedImageId,
      imageUrl:     selectedImageUrl,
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
        "flex-grow bg-black text-cream font-bungee text-sm py-5 tracking-widest shadow-retro-md hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-retro-sm transition-all flex items-center justify-center gap-3",
        added && "bg-green-600 translate-x-[2px] translate-y-[2px] shadow-retro-sm",
        !product.inStock && "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none hover:translate-x-0 hover:translate-y-0",
        className
      )}
    >
      <ShoppingBag size={18} strokeWidth={2.5} />
      {added ? 'ADDED TO BAG!' : product.inStock ? 'ADD TO BAG' : 'SOLD OUT'}
    </button>
  );
}
