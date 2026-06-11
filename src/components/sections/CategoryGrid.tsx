import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DeviceSVG } from '@/components/ui/DeviceSVG';
import type { Category } from '@/lib/types';

const categories: Array<{
  label: string;
  subtitle: string;
  href: string;
  category: Category;
  accent: string;
  count: string;
  featured?: boolean;
}> = [
  {
    label: 'Mobile Phones',
    subtitle: 'iPhone SE to iPhone 14 · Samsung Galaxy · Google Pixel',
    href: '/collections/phones',
    category: 'phones',
    accent: '#FFC107',
    count: '15+ models',
    featured: true,
  },
  {
    label: 'Apple MacBooks',
    subtitle: 'M1, M2 & Intel — all grades',
    href: '/collections/macbooks',
    category: 'macbooks',
    accent: '#60A5FA',
    count: '7+ models',
  },
  {
    label: 'Windows Laptops',
    subtitle: 'Dell, Lenovo, HP business grade',
    href: '/collections/laptops',
    category: 'laptops',
    accent: '#A78BFA',
    count: '9+ models',
  },
  {
    label: 'Desktop PCs',
    subtitle: 'SFF, MFF & Tower systems',
    href: '/collections/desktops',
    category: 'desktops',
    accent: '#34D399',
    count: '6+ models',
  },
  {
    label: 'Accessories',
    subtitle: 'Chargers, cables, audio & more',
    href: '/collections/accessories',
    category: 'accessories',
    accent: '#FB923C',
    count: '9+ items',
  },
];

function CategoryCard({
  label, subtitle, href, category, accent, count, featured,
}: (typeof categories)[0]) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden bg-[#111111] border border-gray-800 p-7 flex flex-col gap-3 hover:border-gray-600 hover:bg-[#161616] transition-all duration-200"
    >
      {/* Accent line */}
      <div className="w-10 h-[3px] transition-all duration-200 group-hover:w-16" style={{ backgroundColor: accent }} />

      <div>
        <span className="font-barlow text-[10px] font-bold uppercase tracking-[0.2em] text-gray-600">
          {count}
        </span>
        <h3
          className={`font-bungee text-white mt-1 transition-colors duration-200 group-hover:text-white/90 ${
            featured ? 'text-2xl md:text-3xl' : 'text-xl'
          }`}
        >
          {label}
        </h3>
        <p className="font-barlow text-sm text-gray-500 mt-2 leading-snug">{subtitle}</p>
      </div>

      <div className="flex items-center gap-1.5 font-barlow text-xs font-bold text-gray-600 group-hover:text-white transition-colors mt-auto">
        Shop now
        <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-200" />
      </div>

      {/* Ghost device icon */}
      <div
        className="absolute right-5 bottom-3 opacity-[0.06] group-hover:opacity-[0.1] transition-opacity duration-200 pointer-events-none"
        aria-hidden="true"
      >
        <DeviceSVG category={category} size={featured ? 100 : 72} />
      </div>

      {/* Subtle glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: `radial-gradient(circle at 0% 0%, ${accent}0a 0%, transparent 60%)` }}
      />
    </Link>
  );
}

export function CategoryGrid() {
  const [featured, ...rest] = categories;

  return (
    <section className="bg-[#0A0A0A] py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-8 h-0.5 bg-brand" />
          <span className="font-barlow text-xs font-bold text-brand uppercase tracking-[0.2em]">
            Browse Categories
          </span>
        </div>
        <h2 className="font-bungee text-4xl md:text-5xl text-white uppercase leading-none mb-12">
          SHOP BY<br />
          <span className="text-gray-700">CATEGORY</span>
        </h2>

        {/* Bento-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Featured tall card */}
          <div className="lg:row-span-2">
            <CategoryCard {...featured} />
          </div>
          {/* 4 smaller cards */}
          {rest.map(cat => (
            <CategoryCard key={cat.href} {...cat} />
          ))}
        </div>
      </div>
    </section>
  );
}
