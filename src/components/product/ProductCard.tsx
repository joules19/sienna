"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye } from 'lucide-react';
import { Product } from '@/lib/types';
import { cn, generateProductSlug } from '@/lib/utils';
import { DeviceSVG } from '@/components/ui/DeviceSVG';
import { Stars } from '@/components/ui/Stars';
import { useCart } from '@/lib/store';

const conditionBadge: Record<string, string> = {
  New: 'bg-emerald-500 text-white',
  Excellent: 'bg-blue-600 text-white',
  Good: 'bg-amber-500 text-black',
  Fair: 'bg-gray-500 text-white',
};

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const addItem = useCart((state) => state.addItem);

  const savePct = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;
  const hasOptions = product.colors.filter(c => c !== 'none').length > 1
    || (product.images && product.images.length > 1);
  const primaryImage = product.images?.find(img => img.isPrimary && img.url)
    ?? product.images?.find(img => img.url);

  function handleCartClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (hasOptions) {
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
        className="relative flex flex-col h-full bg-white border border-gray-100 group-hover:border-gray-300 group-hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition-all duration-200"
      >
        {/* Top badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
          {savePct && savePct >= 10 && (
            <span className="bg-brand text-black font-barlow font-extrabold text-[10px] px-2 py-0.5 uppercase tracking-tight">
              -{savePct}%
            </span>
          )}
          <span className={cn('font-barlow font-bold text-[9px] px-2 py-0.5 uppercase tracking-wide', conditionBadge[product.condition])}>
            {product.condition}
          </span>
        </div>

        {/* Quick-view icon */}
        <div className="absolute top-2.5 right-2.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <div className="w-7 h-7 bg-white border border-gray-200 shadow flex items-center justify-center">
            <Eye size={12} className="text-gray-500" />
          </div>
        </div>

        {/* Product image */}
        <div className="relative h-36 sm:h-44 bg-[#ffffff] flex items-center justify-center overflow-hidden">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt || product.model}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <DeviceSVG
              category={product.category}
              size={60}
              className="text-gray-200 group-hover:text-gray-300 transition-colors duration-200"
            />
          )}
        </div>

        {/* Card body */}
        <div className="p-3 sm:p-4 flex flex-col flex-1 gap-1.5">
          <span className="font-barlow text-[10px] font-bold text-gray-400 uppercase tracking-[0.18em]">
            {product.brand}
          </span>

          <h3 className="font-barlow text-[12px] sm:text-[13px] font-bold text-gray-900 leading-snug line-clamp-2 min-h-[32px] sm:min-h-[36px]">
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

          {/* Color dots */}
          {product.colors.some(c => c !== 'none') && (
            <div className="flex gap-1 mt-0.5">
              {product.colors.filter(c => c !== 'none').map((c, i) => (
                <div
                  key={i}
                  className="w-3 h-3 rounded-full border border-black/10 ring-1 ring-transparent hover:ring-gray-300"
                  style={{ backgroundColor: c }}
                  title={`Color ${i + 1}`}
                />
              ))}
            </div>
          )}

          {/* Price */}
          <div className="mt-auto pt-3 flex flex-col gap-0.5">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="font-bungee text-lg sm:text-xl text-gray-900">
                {hasOptions && <span className="text-sm text-gray-400">From </span>}
                £{product.price.toFixed(2)}
              </span>
              {product.oldPrice && (
                <span className="font-barlow text-[11px] text-gray-400 line-through">
                  £{product.oldPrice.toFixed(2)}
                </span>
              )}
            </div>
            {savePct && savePct > 0 && (
              <span className="font-barlow text-[10px] font-bold text-green-600">
                Save {savePct}%
              </span>
            )}
          </div>

          {/* Stock indicator */}
          <div className="flex items-center gap-1.5 mb-2">
            <div className={cn('w-1.5 h-1.5 rounded-full', product.inStock ? 'bg-green-500' : 'bg-red-400')} />
            <span className={cn('font-barlow text-[10px] font-bold uppercase tracking-wider', product.inStock ? 'text-green-600' : 'text-red-500')}>
              {product.inStock ? 'In Stock' : 'Sold Out'}
            </span>
          </div>

          {/* CTA */}
          <button
            onClick={handleCartClick}
            disabled={!product.inStock}
            className={cn(
              'w-full font-barlow text-xs font-bold py-3 flex items-center justify-center gap-2 transition-all duration-150',
              !product.inStock
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : hasOptions
                  ? 'bg-brand text-black hover:bg-brand-hover'
                  : 'bg-[#1A2B5E] text-white hover:bg-[#142040]'
            )}
          >
            <ShoppingCart size={13} />
            {!product.inStock ? 'SOLD OUT' : hasOptions ? 'CHOOSE OPTIONS' : 'ADD TO CART'}
          </button>
        </div>
      </motion.article>
    </Link>
  );
}
