"use client";

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/lib/types';

const TAB_KEYS = [
  { label: 'Dresses',     key: 'dresses',     href: '/collections/dresses'     },
  { label: 'Bags',        key: 'bags',         href: '/collections/bags'        },
  { label: 'Tops',        key: 'tops',         href: '/collections/tops'        },
  { label: 'Accessories', key: 'accessories',  href: '/collections/accessories' },
] as const;

export function FeaturedProducts({ products }: { products: Product[] }) {
  const [active, setActive] = useState('dresses');

  const tabs = TAB_KEYS.map(t => ({
    ...t,
    products: products.filter(p => p.category === t.key && p.inStock).slice(0, 4),
  }));

  const tab = tabs.find(t => t.key === active)!;

  return (
    <section className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-0.5 bg-brand" />
              <span className="font-barlow text-xs font-bold text-brand uppercase tracking-[0.2em]">
                Curated For You
              </span>
            </div>
            <h2 className="font-cormorant font-300 text-5xl md:text-6xl text-black leading-none">
              The Edit
              <br />
              <em className="text-brand" style={{ fontSize: '0.75em' }}>this season</em>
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

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8 overflow-x-auto no-scrollbar">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={cn(
                'font-bungee text-xs px-6 py-3 border-b-2 -mb-px whitespace-nowrap transition-all',
                active === t.key
                  ? 'border-brand text-black'
                  : 'border-transparent text-gray-400 hover:text-gray-700 hover:border-gray-300'
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {tab.products.length > 0 ? (
            tab.products.map(product => <ProductCard key={product.id} product={product} />)
          ) : (
            <div className="col-span-full py-16 text-center">
              <p className="font-barlow text-sm text-gray-400">No products in this category yet.</p>
            </div>
          )}
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href={tab.href}
            className="inline-flex items-center gap-2 border-2 border-black font-bungee text-xs px-8 py-4 hover:bg-black hover:text-cream transition-all shadow-retro-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
          >
            VIEW ALL {tab.label.toUpperCase()}
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
