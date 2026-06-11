"use client";

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Truck, Leaf, BadgeCheck, ShoppingBag, Plus, Minus, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Stars } from '@/components/ui/Stars';
import { SizeSelector } from '@/components/product/SizeSelector';
import { useCart } from '@/lib/store';
import type { Product, ProductImage, ColorVariant } from '@/lib/types';

const labelBadge: Record<string, string> = {
  'New In':     'bg-black text-cream',
  'Bestseller': 'bg-brand text-cream',
  'Sale':       'bg-red-500 text-white',
  'Limited':    'bg-gray-800 text-cream',
};

export function ProductInteractive({ product }: { product: Product }) {
  const { addItem, updateQuantity } = useCart();
  const [added, setAdded]             = React.useState(false);
  const [quantity, setQuantity]       = React.useState(1);
  const [selectedSize, setSelectedSize] = React.useState<string | null>(
    product.sizes?.[0] === 'One Size' ? 'One Size' : null
  );
  const [descExpanded, setDescExpanded] = React.useState(false);
  const [sizeError, setSizeError]     = React.useState(false);
  const [showStickyBar, setShowStickyBar] = React.useState(false);
  const addToCartRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = addToCartRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const images: ProductImage[]        = product.images ?? [];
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
  const needsSizeSelection = product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'One Size';

  function handleAddToCart() {
    if (needsSizeSelection && !selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }

    const cartId = `${product.id}-${selectedColor?.colorHex ?? 'default'}-${selectedSize ?? 'default'}`;
    addItem(product, {
      colorHex:     selectedColor?.colorHex,
      colorName:    selectedColor?.colorName,
      selectedSize: selectedSize ?? undefined,
      imageId:      selectedImage?.id,
      imageUrl:     selectedImage?.url,
      unitPrice:    displayPrice,
    });
    if (quantity > 1) updateQuantity(cartId, quantity);
    setAdded(true);
    setQuantity(1);
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 lg:items-start">

      {/* ── Left: Gallery ──────────────────────────────── */}
      <div className="flex flex-col gap-3">
        {/* Gallery: thumbs left on desktop, below on mobile */}
        <div className="flex flex-col gap-3 lg:flex-row lg:gap-3 lg:items-start">

          {/* Thumbnail strip — horizontal on mobile, vertical on desktop */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:pb-0 lg:max-h-[520px] lg:w-[72px] lg:shrink-0">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImageIdx(i)}
                  className={cn(
                    'flex-shrink-0 w-[68px] h-[68px] bg-gray-50 border-2 overflow-hidden transition-all',
                    selectedImageIdx === i
                      ? 'border-brand shadow-retro-sm'
                      : 'border-gray-200 hover:border-gray-400'
                  )}
                >
                  {img.url ? (
                    <Image src={img.url} alt={img.alt} width={68} height={68} className="object-cover w-full h-full" />
                  ) : (
                    <span className="w-full h-full flex items-center justify-center font-cormorant text-2xl italic text-gray-300">
                      {product.brand.charAt(0)}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Main image */}
          <div className="flex-1 aspect-[4/5] bg-gray-50 border border-gray-200 flex items-center justify-center relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedImageIdx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {selectedImage?.url ? (
                  <Image
                    src={selectedImage.url}
                    alt={selectedImage.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 text-gray-200">
                    <span className="font-cormorant font-300 italic text-[120px] leading-none">{product.brand.charAt(0)}</span>
                    <span className="font-barlow text-[10px] font-bold uppercase tracking-[0.4em] text-gray-300">{product.brand}</span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Label badge */}
            <div className="absolute top-3 left-3 z-10">
              <span className={cn('font-bungee text-[9px] px-2.5 py-1 tracking-widest uppercase', labelBadge[product.label] ?? 'bg-gray-200 text-black')}>
                {product.label}
              </span>
            </div>

            {/* Save badge */}
            {product.oldPrice && (
              <div className="absolute top-3 right-3 z-10 bg-red-500 text-white font-bungee text-[9px] px-2 py-1 tracking-wider">
                SAVE £{(product.oldPrice - product.price).toFixed(2)}
              </div>
            )}
          </div>
        </div>

        {hasPriceVariance && images.length > 1 && (
          <p className="font-barlow text-[11px] text-gray-400 italic">
            Select an option — price updates automatically.
          </p>
        )}

        {/* Material & Care note */}
        {product.material && (
          <div className="border border-gray-200 p-4 bg-brand-pale">
            <p className="font-barlow text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">Material &amp; Care</p>
            <p className="font-barlow text-xs text-gray-500">{product.material}</p>
            {product.fit && <p className="font-barlow text-xs text-gray-400 mt-1 italic">Fit: {product.fit}</p>}
          </div>
        )}
      </div>

      {/* ── Right: Info (sticky) ───────────────────────── */}
      <div className="flex flex-col lg:sticky lg:top-[156px]">

        {/* Brand */}
        <span className="font-barlow text-[11px] font-bold text-brand uppercase tracking-[0.25em] mb-1">
          {product.brand}
        </span>
        {product.collection && (
          <span className="font-cormorant italic text-[13px] text-gray-400 mb-2">{product.collection}</span>
        )}

        {/* Name */}
        <h1 className="font-cormorant font-400 text-3xl sm:text-4xl md:text-5xl text-black leading-tight mb-3">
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

        <div className="border-t border-gray-200 my-1" />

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
              <span className="font-barlow text-sm text-gray-400 line-through">£{product.oldPrice.toFixed(2)}</span>
              <span className="font-barlow text-[11px] text-red-500 font-bold uppercase tracking-wide">
                Save £{(product.oldPrice - product.price).toFixed(2)}
              </span>
            </div>
          )}
        </div>

        {/* Specs pills */}
        <div className="mb-5">
          <p className="font-bungee text-[9px] text-gray-400 tracking-[0.25em] uppercase mb-2">Details</p>
          <div className="flex flex-wrap gap-2">
            {specItems.map((spec, i) => (
              <span key={i} className="font-barlow text-[11px] font-bold text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1.5 leading-none">
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        {product.description && (
          <div className="mb-5 border-t border-gray-200 pt-5">
            <p className={cn("font-barlow text-sm text-gray-600 leading-relaxed", !descExpanded && "line-clamp-3")}>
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
          <div className="mb-5 border-t border-gray-200 pt-5">
            <div className="flex items-center justify-between mb-3">
              <p className="font-bungee text-[9px] text-gray-400 tracking-[0.25em] uppercase">Colour</p>
              {selectedColor && (
                <span className="font-barlow text-xs font-bold text-black">
                  {selectedColor.colorName}
                  {selectedColor.priceModifier !== 0 && (
                    <span className="ml-1 text-brand">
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
                  aria-label={cv.colorName}
                  aria-pressed={selectedColorIdx === i}
                  className={cn(
                    "w-9 h-9 border-2 transition-all p-0.5",
                    selectedColorIdx === i
                      ? "border-brand shadow-retro-sm translate-x-[1px] translate-y-[1px]"
                      : "border-gray-200 hover:border-gray-500"
                  )}
                >
                  <div className="w-full h-full border border-black/5" style={{ backgroundColor: cv.colorHex }} />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Basic color swatches (no colorVariants) */}
        {colorVariants.length === 0 && product.colors.length > 0 && (
          <div className="mb-5 border-t border-gray-200 pt-5">
            <p className="font-bungee text-[9px] text-gray-400 tracking-[0.25em] uppercase mb-3">Colours Available</p>
            <div className="flex gap-2.5 flex-wrap">
              {product.colors.map((color, i) => (
                <div key={i} className="w-9 h-9 border border-gray-200 p-0.5">
                  <div className="w-full h-full border border-black/5" style={{ backgroundColor: color }} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Size selector */}
        {product.sizes && product.sizes.length > 0 && (
          <div className={cn("mb-5 border-t border-gray-200 pt-5", sizeError && "animate-pulse")}>
            {sizeError && (
              <p className="font-barlow text-xs text-red-500 font-bold mb-2">Please select a size to continue</p>
            )}
            <SizeSelector
              sizes={product.sizes}
              selected={selectedSize}
              onSelect={setSelectedSize}
            />
          </div>
        )}

        {/* Quantity + Add to bag */}
        <div ref={addToCartRef} className="flex gap-3 mb-6 border-t border-gray-200 pt-5">
          {/* Stepper */}
          <div className="flex items-center border border-gray-300 shrink-0">
            <button
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              className="w-10 h-14 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600 disabled:opacity-40"
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
            >
              <Minus size={13} strokeWidth={2.5} />
            </button>
            <span className="w-10 h-14 flex items-center justify-center font-bungee text-sm border-x border-gray-300">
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

          {/* Add to bag */}
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={cn(
              "flex-grow h-14 font-bungee text-sm tracking-widest transition-all flex items-center justify-center gap-3 shadow-retro-md",
              product.inStock
                ? added
                  ? "bg-green-600 text-white translate-x-[2px] translate-y-[2px] shadow-retro-sm"
                  : "bg-black text-cream hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-retro-sm"
                : "bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
            )}
          >
            <ShoppingBag size={17} strokeWidth={2.5} />
            {!product.inStock ? 'SOLD OUT' : added ? `ADDED ${quantity > 1 ? `×${quantity}` : ''}!` : 'ADD TO BAG'}
          </button>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 gap-y-5 gap-x-6 pt-5 border-t border-gray-200">
          {[
            { icon: RefreshCw,   title: "Free 30-Day Returns",  desc: "No questions asked"      },
            { icon: Truck,       title: "Free UK Delivery",      desc: "Orders over £60"         },
            { icon: Leaf,        title: "Sustainably Sourced",   desc: "Ethical production"      },
            { icon: BadgeCheck,  title: "Authenticity Guarantee",desc: "Every piece verified"    },
          ].map((badge, i) => (
            <div key={i} className="flex gap-3 items-start">
              <badge.icon size={18} className="text-brand shrink-0 mt-0.5" strokeWidth={1.8} />
              <div className="flex flex-col">
                <span className="font-barlow text-[11px] font-bold text-black uppercase tracking-wide leading-snug">{badge.title}</span>
                <span className="font-barlow text-[11px] text-gray-400">{badge.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Sticky add-to-bag bar (all screen sizes) ─────── */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed bottom-0 inset-x-0 z-40 bg-white border-t-2 border-black px-4 py-3 flex items-center gap-4 shadow-[0_-4px_0_rgba(0,0,0,1)]"
          >
            {/* Product snapshot */}
            <div className="flex-1 min-w-0">
              <p className="font-cormorant text-lg leading-tight truncate">{product.model}</p>
              <p className="font-bungee text-xl">£{displayPrice.toFixed(2)}</p>
            </div>

            {/* Selected colour dot — desktop context cue */}
            {selectedColor && (
              <div
                className="hidden sm:block w-6 h-6 border-2 border-black shrink-0"
                style={{ backgroundColor: selectedColor.colorHex }}
                title={selectedColor.colorName}
              />
            )}

            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={cn(
                'shrink-0 h-12 px-6 font-bungee text-[11px] tracking-widest flex items-center gap-2 shadow-retro-sm transition-all',
                product.inStock
                  ? added
                    ? 'bg-green-600 text-white'
                    : 'bg-black text-cream hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
              )}
            >
              <ShoppingBag size={15} strokeWidth={2.5} />
              {!product.inStock ? 'SOLD OUT' : added ? 'ADDED!' : 'ADD TO BAG'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
