"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const stats = [
  { value: '500+', label: 'Happy Customers' },
  { value: '4.9★', label: 'Avg Rating' },
  { value: '30d', label: 'Free Returns' },
  { value: '£0', label: 'UK Delivery' },
];

const categoryLinks = [
  { label: 'Dresses', href: '/collections/dresses', accent: '#8C5E3C' },
  { label: 'Tops', href: '/collections/tops', accent: '#C4A882' },
  { label: 'Bottoms', href: '/collections/bottoms', accent: '#5C4338' },
  { label: 'Bags', href: '/collections/bags', accent: '#C9A96E' },
  { label: 'Accessories', href: '/collections/accessories', accent: '#E8D5C4' },
];

export function Hero() {
  return (
    <section className="relative bg-black text-cream overflow-hidden">
      {/* Warm ambient glows */}
      <div className="absolute top-0 left-0 w-[700px] h-[700px] rounded-full bg-brand/10 blur-[160px] -translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-gold/8 blur-[120px] translate-x-1/4 translate-y-1/4 pointer-events-none" />

      {/* Subtle texture grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(201,169,110,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(201,169,110,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      {/* Main content — two-column on desktop */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-0 md:pt-28 grid grid-cols-1 lg:grid-cols-[1fr_400px] lg:gap-8 items-start">

        {/* ── Left: copy ── */}
        <div className="pb-12 md:pb-16">
          {/* Eyebrow tag */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 border border-gold/30 bg-gold/5 px-4 py-2 mb-8"
          >
            <Sparkles size={12} className="text-gold" />
            <span className="font-barlow text-[11px] font-bold tracking-[0.3em] text-gold uppercase">
              New Collection — Autumn Edit
            </span>
          </motion.div>

          {/* Hero heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="leading-[0.92] mb-8"
          >
            <span
              className="block font-cormorant font-300 italic text-cream"
              style={{ fontSize: 'clamp(52px, 10vw, 128px)' }}
            >
              Wear your
            </span>
            <span
              className="block font-bungee-inline text-brand"
              style={{ fontSize: 'clamp(52px, 9vw, 118px)', letterSpacing: '-0.01em' }}
            >
              STORY
            </span>
            <span
              className="block font-cormorant font-300 italic text-transparent"
              style={{
                fontSize: 'clamp(40px, 7vw, 96px)',
                WebkitTextStroke: '1px rgba(201,169,110,0.6)',
              }}
            >
              beautifully.
            </span>
          </motion.h1>

          {/* Sub copy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="font-barlow text-lg text-gray-400 max-w-lg leading-relaxed mb-10"
          >
            Curated women&apos;s fashion — dresses, bags and pieces that feel as good as they look.
            Free UK delivery &amp;{' '}
            <span className="text-gold font-semibold">30-day free returns</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <Link
              href="/collections/dresses"
              className="group inline-flex items-center gap-2 bg-brand text-cream font-bungee text-sm px-8 py-4 shadow-[5px_5px_0_rgba(140,94,60,0.3)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_rgba(140,94,60,0.3)] transition-all"
            >
              SHOP DRESSES
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              href="/collections/bags"
              className="inline-flex items-center gap-2 border border-gray-700 text-gray-400 font-bungee text-sm px-8 py-4 hover:border-gold/60 hover:text-gold transition-all"
            >
              SHOP BAGS
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="grid grid-cols-2 sm:grid-cols-4 border border-gray-800 max-w-lg"
          >
            {stats.map((s, i) => (
              <div key={i} className="px-4 sm:px-6 py-4 text-center border-r border-gray-800 last:border-r-0 bg-white/[0.02]">
                <div className="font-bungee text-xl sm:text-2xl text-brand mb-0.5">{s.value}</div>
                <div className="font-barlow text-[10px] text-gray-500 uppercase tracking-wider font-bold">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right: editorial image mosaic (desktop only) ── */}
        <div className="hidden lg:block relative h-[600px]">

          {/* Tall portrait — bottom-left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute top-[110px] left-0 w-[255px] h-[430px] overflow-hidden border border-white/10 shadow-[6px_6px_0_rgba(201,169,110,0.15)]"
          >
            <Image
              src="https://images.unsplash.com/photo-1695996966975-9ed413650619?w=600&q=80&fit=crop"
              alt="SIENNA Collection — editorial"
              fill
              className="object-cover scale-[1.02] hover:scale-100 transition-transform duration-700"
              sizes="235px"
              priority
            />
            {/* Gradient overlay + label */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pt-16 pb-4 px-4">
              <Link
                href="/collections/dresses"
                className="group inline-flex items-center gap-1.5 font-bungee text-[9px] text-brand tracking-widest uppercase hover:text-cream transition-colors"
              >
                Shop Dresses <ArrowRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Small square — top-right, offset */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute top-0 right-0 w-[200px] h-[200px] overflow-hidden border border-white/10 shadow-[4px_4px_0_rgba(201,169,110,0.12)]"
          >
            <Image
              src="https://images.unsplash.com/photo-1675215452934-ab9954f0aa78?w=600&q=80&fit=crop"
              alt="SIENNA Accessories"
              fill
              className="object-cover scale-[1.02] hover:scale-100 transition-transform duration-700"
              sizes="175px"
            />
          </motion.div>

          {/* Floating collection tag */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
            className="absolute top-[214px] right-0 w-[200px] flex items-center justify-between px-3 py-2.5 border border-gray-800 bg-black/60 backdrop-blur-sm"
          >
            <span className="font-barlow text-[10px] font-bold text-gray-500 uppercase tracking-widest">Accessories</span>
            <Link
              href="/collections/accessories"
              className="font-bungee text-[8px] text-brand hover:text-cream transition-colors tracking-wider"
            >
              VIEW →
            </Link>
          </motion.div>

          {/* Thin vertical connector line between the two images */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.6, delay: 0.65, ease: 'easeOut' }}
            style={{ transformOrigin: 'top' }}
            className="absolute top-[200px] right-[100px] w-px h-[80px] bg-gradient-to-b from-gold/40 to-transparent"
          />
        </div>
      </div>

      {/* Category quick-links bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="relative z-10 border-t border-gray-800/80 bg-white/[0.02]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-5 divide-x divide-gray-800/60">
            {categoryLinks.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="group flex flex-col items-center gap-1.5 py-4 px-2 hover:bg-white/5 transition-colors"
              >
                <div
                  className="w-2 h-2 rounded-full transition-transform group-hover:scale-125"
                  style={{ backgroundColor: link.accent }}
                />
                <span className="font-barlow text-[11px] sm:text-xs font-bold text-gray-400 group-hover:text-cream transition-colors text-center">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
