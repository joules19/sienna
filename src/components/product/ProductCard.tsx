"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import type { Product } from '@/lib/types';
import { cn, generateProductSlug } from '@/lib/utils';
import { Stars } from '@/components/ui/Stars';
import { useCart } from '@/lib/store';

const labelBadge: Record<string, string> = {
  'New In':     'bg-black text-cream',
  'Bestseller': 'bg-brand text-cream',
  'Sale':       'bg-red-500 text-white',
  'Limited':    'bg-gray-800 text-cream',
};

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const addItem = useCart((state) => state.addItem);

  const savePct = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  const hasVariants = (product.colorVariants && product.colorVariants.length > 1)
    || (product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'One Size')
    || (product.images && product.images.length > 1);

  const primaryImage = product.images?.find(img => img.isPrimary && img.url)
    ?? product.images?.find(img => img.url);

  function handleCartClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (hasVariants) {
      window.location.href = `/product/${generateProductSlug(product.id, product.brand, product.model)}`;
    } else {
      addItem(product);
    }
  }

  return (
    <Link href={`/product/${generateProductSlug(product.id, product.brand, product.model)}`} className={cn('group block h-full', className)}>
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        className="relative flex flex-col h-full bg-cream border border-gray-200 group-hover:border-brand/40 group-hover:shadow-retro-sm transition-all duration-200"
      >
        {/* Top badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
          {savePct && savePct >= 5 && (
            <span className="bg-red-500 text-white font-barlow font-extrabold text-[10px] px-2 py-0.5 uppercase tracking-tight">
              -{savePct}%
            </span>
          )}
          <span className={cn('font-barlow font-bold text-[9px] px-2 py-0.5 uppercase tracking-wide', labelBadge[product.label] ?? 'bg-gray-200 text-gray-700')}>
            {product.label}
          </span>
        </div>

        {/* Quick-view icon */}
        <div className="absolute top-2.5 right-2.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <div className="w-7 h-7 bg-cream border border-gray-200 shadow-retro-sm flex items-center justify-center">
            <Eye size={12} className="text-gray-500" />
          </div>
        </div>

        {/* Product image */}
        <div className="relative h-52 sm:h-60 bg-gray-50 flex items-center justify-center overflow-hidden">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt || product.model}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            /* Fashion placeholder — elegant monogram */
            <div className="flex flex-col items-center justify-center gap-1 text-gray-200">
              <span className="font-cormorant text-7xl font-300 italic leading-none">
                {product.brand.charAt(0)}
              </span>
              <span className="font-barlow text-[9px] font-bold uppercase tracking-[0.3em] text-gray-300">
                {product.brand}
              </span>
            </div>
          )}
        </div>

        {/* Card body */}
        <div className="p-3 sm:p-4 flex flex-col flex-1 gap-1.5">
          <span className="font-barlow text-[10px] font-bold text-brand uppercase tracking-[0.18em]">
            {product.brand}
          </span>

          <h3 className="font-cormorant text-[15px] sm:text-[17px] font-500 text-black leading-snug line-clamp-2 min-h-[38px]">
            {product.model}
          </h3>

          <p className="font-barlow text-[10px] sm:text-[11px] text-gray-400 line-clamp-1 leading-tight">
            {product.specs}
          </p>

          {product.rating > 0 && (
            <div className="flex items-center gap-1.5 mt-0.5">
              <Stars rating={product.rating} />
              <span className="font-barlow text-[10px] text-gray-400">
                {product.rating.toFixed(1)}{' '}
                <span className="text-gray-300">({product.reviews.toLocaleString()})</span>
              </span>
            </div>
          )}

          {/* Color swatches */}
          {product.colors.length > 0 && (
            <div className="flex gap-1 mt-0.5">
              {product.colors.slice(0, 5).map((c, i) => (
                <div
                  key={i}
                  className="w-3 h-3 border border-black/10"
                  style={{ backgroundColor: c }}
                  title={`Colour ${i + 1}`}
                />
              ))}
              {product.colors.length > 5 && (
                <span className="font-barlow text-[9px] text-gray-400 self-center">+{product.colors.length - 5}</span>
              )}
            </div>
          )}

          {/* Sizes preview */}
          {product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'One Size' && (
            <div className="flex gap-1 flex-wrap mt-0.5">
              {product.sizes.slice(0, 4).map(size => (
                <span key={size} className="font-barlow text-[9px] border border-gray-200 px-1.5 py-0.5 text-gray-500">
                  {size}
                </span>
              ))}
              {product.sizes.length > 4 && (
                <span className="font-barlow text-[9px] text-gray-400 self-center">+{product.sizes.length - 4}</span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="mt-auto pt-3 flex flex-col gap-0.5">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="font-bungee text-lg sm:text-xl text-black">
                {hasVariants && product.sizes?.[0] !== 'One Size' && <span className="text-sm font-barlow text-gray-400 font-normal">From </span>}
                £{product.price.toFixed(2)}
              </span>
              {product.oldPrice && (
                <span className="font-barlow text-[11px] text-gray-400 line-through">
                  £{product.oldPrice.toFixed(2)}
                </span>
              )}
            </div>
            {savePct && savePct > 0 && (
              <span className="font-barlow text-[10px] font-bold text-red-500">Save {savePct}%</span>
            )}
          </div>

          {/* CTA */}
          <button
            onClick={handleCartClick}
            disabled={!product.inStock}
            className={cn(
              'w-full font-bungee text-xs py-3 flex items-center justify-center gap-2 transition-all duration-150 mt-2',
              !product.inStock
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : hasVariants
                  ? 'bg-brand text-cream hover:bg-brand-hover shadow-retro-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none'
                  : 'bg-black text-cream hover:bg-gray-800 shadow-retro-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none'
            )}
          >
            <ShoppingBag size={13} />
            {!product.inStock ? 'SOLD OUT' : hasVariants ? 'SELECT OPTIONS' : 'ADD TO BAG'}
          </button>
        </div>
      </motion.article>
    </Link>
  );
}
