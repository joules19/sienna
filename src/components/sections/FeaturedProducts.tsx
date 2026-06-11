"use client";

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/lib/types';

const TAB_KEYS = [
  { label: 'Phones',   key: 'phones',   href: '/collections/phones'   },
  { label: 'MacBooks', key: 'macbooks', href: '/collections/macbooks' },
  { label: 'Laptops',  key: 'laptops',  href: '/collections/laptops'  },
  { label: 'Desktops', key: 'desktops', href: '/collections/desktops' },
] as const;

export function FeaturedProducts({ products }: { products: Product[] }) {
  const [active, setActive] = useState('phones');

  const tabs = TAB_KEYS.map(t => ({
    ...t,
    products: products
      .filter(p => p.category === t.key && p.inStock)
      .slice(0, 4),
  }));

  const tab = tabs.find(t => t.key === active)!;

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-0.5 bg-brand" />
              <span className="font-barlow text-xs font-bold text-brand uppercase tracking-[0.2em]">
                Featured Deals
              </span>
            </div>
            <h2 className="font-bungee text-4xl md:text-5xl text-black leading-none uppercase">
              TOP PICKS<br />
              <span className="text-gray-200">THIS WEEK</span>
            </h2>
          </div>
          <Link
            href={tab.href}
            className="group font-bungee text-xs text-black border-b-2 border-brand pb-1 flex items-center gap-2 hover:text-brand transition-colors self-start md:self-auto"
          >
            SEE ALL {tab.label.toUpperCase()}
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Category tabs */}
        <div className="flex border-b border-gray-100 mb-8 overflow-x-auto no-scrollbar">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={cn(
                'font-bungee text-xs px-6 py-3 border-b-2 -mb-px whitespace-nowrap transition-all',
                active === t.key
                  ? 'border-brand text-black'
                  : 'border-transparent text-gray-400 hover:text-gray-700 hover:border-gray-200'
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Product grid with animated tab switching */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {tab.products.length > 0 ? (
            tab.products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full py-16 text-center">
              <p className="font-barlow text-sm text-gray-400">No products available in this category right now.</p>
            </div>
          )}
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href={tab.href}
            className="inline-flex items-center gap-2 border-2 border-black font-bungee text-xs px-8 py-4 hover:bg-black hover:text-white transition-all shadow-retro-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
          >
            VIEW ALL {tab.label.toUpperCase()}
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
