"use client";

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Truck, RotateCcw, BadgeCheck, ShoppingCart, Plus, Minus, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DeviceSVG } from '@/components/ui/DeviceSVG';
import { Stars } from '@/components/ui/Stars';
import { useCart } from '@/lib/store';
import type { Product, ProductImage, ColorVariant } from '@/lib/types';

const conditionLabel: Record<string, string> = {
  New:       'Brand New',
  Excellent: 'Excellent Condition',
  Good:      'Good Condition',
  Fair:      'Fair Condition',
};

const conditionColour: Record<string, string> = {
  New:       'bg-emerald-500 text-white',
  Excellent: 'bg-[#1A2B5E] text-white',
  Good:      'bg-brand text-black',
  Fair:      'bg-gray-500 text-white',
};

interface ProductInteractiveProps {
  product: Product;
}

export function ProductInteractive({ product }: ProductInteractiveProps) {
  const { addItem, updateQuantity } = useCart();
  const [added, setAdded]       = React.useState(false);
  const [quantity, setQuantity] = React.useState(1);
  const [descExpanded, setDescExpanded] = React.useState(false);

  const images: ProductImage[]    = product.images ?? [];
  const colorVariants: ColorVariant[] = product.colorVariants ?? [];

  const defaultImageIdx = Math.max(0, images.findIndex(img => img.isPrimary));
  const [selectedImageIdx, setSelectedImageIdx] = React.useState(defaultImageIdx);
  const [selectedColorIdx, setSelectedColorIdx] = React.useState(0);

  const selectedImage = images[selectedImageIdx];
  const selectedColor = colorVariants[selectedColorIdx];

  const displayPrice =
    product.price +
    (selectedImage?.priceModifier ?? 0) +
    (selectedColor?.priceModifier ?? 0);

  const hasPriceVariance =
    images.some(img => img.priceModifier !== 0) ||
    colorVariants.some(cv => cv.priceModifier !== 0);

  const specItems = product.specs.split(' · ').filter(Boolean);

  function handleAddToCart() {
    const cartId = `${product.id}-${selectedColor?.colorHex ?? 'default'}-${selectedImage?.id ?? 'default'}`;
    addItem(product, {
      colorHex:  selectedColor?.colorHex,
      colorName: selectedColor?.colorName,
      imageId:   selectedImage?.id,
      imageUrl:  selectedImage?.url,
      unitPrice: displayPrice,
    });
    if (quantity > 1) {
      updateQuantity(cartId, quantity);
    }
    setAdded(true);
    setQuantity(1);
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 lg:items-start">

      {/* ── Left: Image Gallery ─────────────────────────── */}
      <div className="flex flex-col gap-3">

        {/* Main image */}
        <div className="aspect-square bg-white border border-gray-100 shadow-sm flex items-center justify-center relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedImageIdx}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {selectedImage?.url ? (
                <Image
                  src={selectedImage.url}
                  alt={selectedImage.alt}
                  fill
                  className="object-contain p-8"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <DeviceSVG category={product.category} size={180} className="text-gray-150" />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Condition badge */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            <span className={cn(
              'font-bungee text-[9px] px-2.5 py-1 tracking-widest uppercase',
              conditionColour[product.condition] ?? 'bg-gray-200 text-black'
            )}>
              {conditionLabel[product.condition] ?? product.condition}
            </span>
            {selectedImage && hasPriceVariance && (
              <motion.span
                key={selectedImage.id}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-black text-brand font-bungee text-[9px] px-2.5 py-1 tracking-widest max-w-[160px] leading-tight"
              >
                {selectedImage.alt}
              </motion.span>
            )}
          </div>

          {/* Savings badge */}
          {product.oldPrice && (
            <div className="absolute top-3 right-3 z-10 bg-red-600 text-white font-bungee text-[9px] px-2 py-1 tracking-wider">
              SAVE £{(product.oldPrice - product.price).toFixed(2)}
            </div>
          )}
        </div>

        {/* Thumbnails — only if images exist */}
        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setSelectedImageIdx(i)}
                className={cn(
                  "flex-shrink-0 w-20 h-20 bg-white border-2 flex flex-col items-center justify-center gap-1 transition-all p-1.5 relative",
                  selectedImageIdx === i
                    ? "border-brand shadow-[2px_2px_0_rgba(0,0,0,0.1)]"
                    : "border-gray-100 hover:border-gray-300"
                )}
              >
                {img.url ? (
                  <Image src={img.url} alt={img.alt} width={56} height={56} className="object-contain w-full h-full" />
                ) : (
                  <DeviceSVG
                    category={product.category}
                    size={32}
                    className={selectedImageIdx === i ? "text-gray-400" : "text-gray-200"}
                  />
                )}
                {img.priceModifier !== 0 && (
                  <span className={cn(
                    "font-barlow text-[8px] font-bold leading-none",
                    img.priceModifier < 0 ? "text-green-600" : "text-[#1A2B5E]"
                  )}>
                    {img.priceModifier > 0 ? '+' : ''}£{Math.abs(img.priceModifier).toFixed(2)}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {hasPriceVariance && images.length > 1 && (
          <p className="font-barlow text-[11px] text-gray-400 italic">
            Select an option above — price updates automatically.
          </p>
        )}
      </div>

      {/* ── Right: Product Info — STICKY ────────────────── */}
      <div className="flex flex-col lg:sticky lg:top-[156px]">

        {/* Brand */}
        <span className="font-barlow text-[11px] font-bold text-brand uppercase tracking-[0.25em] mb-2">
          {product.brand}
        </span>

        {/* Name */}
        <h1 className="font-bungee text-2xl sm:text-3xl md:text-4xl text-black leading-tight mb-3">
          {product.model}
        </h1>

        {/* Stars */}
        {product.rating > 0 && (
          <div className="flex items-center gap-3 mb-5">
            <Stars rating={product.rating} />
            <span className="font-barlow text-sm font-bold text-black">{product.rating}</span>
            <span className="font-barlow text-xs text-gray-400 font-bold uppercase tracking-widest">
              {product.reviews.toLocaleString()} Reviews
            </span>
          </div>
        )}

        <div className="border-t border-gray-100 my-1" />

        {/* Price */}
        <div className="flex items-baseline gap-4 flex-wrap py-5">
          <AnimatePresence mode="wait">
            <motion.span
              key={displayPrice.toFixed(2)}
              initial={{ y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 8, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="font-bungee text-4xl sm:text-5xl text-black"
            >
              £{displayPrice.toFixed(2)}
            </motion.span>
          </AnimatePresence>

          {product.oldPrice && (
            <div className="flex flex-col">
              <span className="font-barlow text-sm text-gray-400 line-through">
                £{product.oldPrice.toFixed(2)}
              </span>
              <span className="font-barlow text-[11px] text-red-600 font-bold uppercase tracking-wide">
                Save £{(product.oldPrice - product.price).toFixed(2)}
              </span>
            </div>
          )}
        </div>

        {/* Specs pills */}
        <div className="mb-5">
          <p className="font-bungee text-[9px] text-gray-400 tracking-[0.25em] uppercase mb-2">
            Specifications
          </p>
          <div className="flex flex-wrap gap-2">
            {specItems.map((spec, i) => (
              <span
                key={i}
                className="font-barlow text-[11px] font-bold text-gray-700 bg-gray-100 px-3 py-1.5 leading-none"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        {product.description && (
          <div className="mb-5 border-t border-gray-100 pt-5">
            <p className={cn(
              "font-barlow text-sm text-gray-600 leading-relaxed",
              !descExpanded && "line-clamp-3"
            )}>
              {product.description}
            </p>
            <button
              onClick={() => setDescExpanded(v => !v)}
              className="mt-2 flex items-center gap-1 font-barlow text-[11px] font-bold text-black hover:text-brand transition-colors uppercase tracking-wider"
            >
              {descExpanded ? 'Show less' : 'Read more'}
              <ChevronDown size={12} className={cn("transition-transform", descExpanded && "rotate-180")} />
            </button>
          </div>
        )}

        {/* Colour selector */}
        {colorVariants.length > 0 && (
          <div className="mb-6 border-t border-gray-100 pt-5">
            <div className="flex items-center justify-between mb-3">
              <p className="font-bungee text-[9px] text-gray-400 tracking-[0.25em] uppercase">
                Colour
              </p>
              {selectedColor && (
                <span className="font-barlow text-xs font-bold text-black">
                  {selectedColor.colorName}
                  {selectedColor.priceModifier !== 0 && (
                    <span className="ml-1 text-[#1A2B5E]">
                      ({selectedColor.priceModifier > 0 ? '+' : ''}£{selectedColor.priceModifier.toFixed(2)})
                    </span>
                  )}
                </span>
              )}
            </div>
            <div className="flex gap-2.5 flex-wrap">
              {colorVariants.map((cv, i) => (
                <button
                  key={cv.id}
                  onClick={() => setSelectedColorIdx(i)}
                  title={cv.colorName}
                  className={cn(
                    "w-9 h-9 rounded-full border-2 transition-all p-0.5 focus:outline-none",
                    selectedColorIdx === i
                      ? "border-brand shadow-[0_0_0_2px_rgba(255,193,7,0.3)]"
                      : "border-gray-200 hover:border-gray-400"
                  )}
                >
                  <div className="w-full h-full rounded-full" style={{ backgroundColor: cv.colorHex }} />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Basic colour dots (no variants) */}
        {colorVariants.length === 0 && product.colors.some(c => c !== 'none') && (
          <div className="mb-6 border-t border-gray-100 pt-5">
            <p className="font-bungee text-[9px] text-gray-400 tracking-[0.25em] uppercase mb-3">
              Colour Options
            </p>
            <div className="flex gap-2.5 flex-wrap">
              {product.colors.filter(c => c !== 'none').map((color, i) => (
                <button
                  key={i}
                  className={cn(
                    "w-9 h-9 rounded-full border-2 transition-all p-0.5",
                    i === 0 ? "border-brand" : "border-gray-200 hover:border-gray-400"
                  )}
                >
                  <div className="w-full h-full rounded-full" style={{ backgroundColor: color }} />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quantity + Add to Cart */}
        <div className="flex gap-3 mb-6 border-t border-gray-100 pt-5">
          {/* Quantity stepper */}
          <div className="flex items-center border-[1.5px] border-gray-200 shrink-0">
            <button
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              className="w-10 h-14 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600 disabled:opacity-40"
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
            >
              <Minus size={13} strokeWidth={2.5} />
            </button>
            <span className="w-10 h-14 flex items-center justify-center font-bungee text-sm border-x border-gray-200">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(q => q + 1)}
              className="w-10 h-14 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600"
              aria-label="Increase quantity"
            >
              <Plus size={13} strokeWidth={2.5} />
            </button>
          </div>

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={cn(
              "flex-grow h-14 font-bungee text-sm tracking-widest shadow-[4px_4px_0_rgba(0,0,0,0.2)] transition-all flex items-center justify-center gap-3",
              product.inStock
                ? added
                  ? "bg-green-600 text-white translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0_rgba(0,0,0,0.2)]"
                  : "bg-[#1A2B5E] text-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_rgba(0,0,0,0.2)]"
                : "bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
            )}
          >
            <ShoppingCart size={17} strokeWidth={2.5} />
            {!product.inStock ? 'OUT OF STOCK' : added ? `ADDED ${quantity > 1 ? `×${quantity}` : ''}!` : 'ADD TO CART'}
          </button>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 gap-y-5 gap-x-6 pt-5 border-t-[2px] border-gray-100">
          {[
            { icon: ShieldCheck, title: "12-Month Warranty",  desc: "Full peace of mind"      },
            { icon: Truck,       title: "Fast UK Delivery",   desc: "Tracked & insured"        },
            { icon: RotateCcw,   title: "30-Day Returns",     desc: "No quibble policy"        },
            { icon: BadgeCheck,  title: "Quality Checked",    desc: "Thoroughly inspected"     },
          ].map((badge, i) => (
            <div key={i} className="flex gap-3 items-start">
              <badge.icon size={18} className="text-brand shrink-0 mt-0.5" strokeWidth={2} />
              <div className="flex flex-col">
                <span className="font-barlow text-[11px] font-bold text-black uppercase tracking-wide leading-snug">
                  {badge.title}
                </span>
                <span className="font-barlow text-[11px] text-gray-400">
                  {badge.desc}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
