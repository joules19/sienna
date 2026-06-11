"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight, Smartphone, Laptop, Monitor, Package } from 'lucide-react';

const stats = [
  { value: '50k+', label: 'Devices Sold' },
  { value: '4.9★', label: 'Avg Rating' },
  { value: '12mo', label: 'Warranty' },
  { value: '£0', label: 'Delivery' },
];

const quickLinks = [
  { label: 'iPhones', sub: 'From £59', href: '/collections/phones', Icon: Smartphone },
  { label: 'MacBooks', sub: 'From £349', href: '/collections/macbooks', Icon: Laptop },
  { label: 'Laptops', sub: 'From £169', href: '/collections/laptops', Icon: Laptop },
  { label: 'Desktops', sub: 'From £179', href: '/collections/desktops', Icon: Monitor },
  { label: 'Accessories', sub: 'From £3.99', href: '/collections/accessories', Icon: Package },
];

export function Hero() {
  return (
    <section className="relative bg-black text-white overflow-hidden">
      {/* Ambient glow orbs */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] rounded-full bg-brand/8 blur-[180px] -translate-x-1/2 -translate-y-1/3 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] rounded-full bg-[#1A2B5E]/50 blur-[140px] translate-x-1/3 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 w-[400px] h-[400px] rounded-full bg-brand/4 blur-[100px] pointer-events-none" />

      {/* Fine grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,193,7,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,193,7,0.025)_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-12 md:pt-28 md:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 border border-brand/30 bg-brand/5 px-4 py-2 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
          <span className="font-barlow text-[11px] font-bold tracking-[0.25em] text-brand uppercase">
            UK&apos;s #1 Tech &amp; Gadget Store
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-bungee-inline leading-[0.88] mb-8"
        >
          <span className="block text-[clamp(52px,9vw,120px)] text-white">PREMIUM</span>
          <span className="block text-[clamp(52px,9vw,120px)] text-transparent [-webkit-text-stroke:2px_#FFC107]">TECH &amp;</span>
          <span className="block text-[clamp(52px,9vw,120px)] text-brand">GADGETS UK</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-barlow text-xl text-gray-400 max-w-lg leading-relaxed mb-10"
        >
          Top prices on phones, MacBooks &amp; gadgets —
          every device quality-checked, tested, and backed by a{' '}
          <span className="text-brand font-semibold">12-month warranty</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-4 mb-14"
        >
          <Link
            href="/collections/phones"
            className="group inline-flex items-center gap-2 bg-brand text-black font-bungee text-sm px-8 py-4 shadow-[5px_5px_0_rgba(255,193,7,0.25)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_rgba(255,193,7,0.25)] transition-all"
          >
            SHOP ALL DEALS
            <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/sell"
            className="inline-flex items-center gap-2 border-2 border-gray-700 text-gray-400 font-bungee text-sm px-8 py-4 hover:border-gray-400 hover:text-white transition-all"
          >
            SELL YOUR DEVICE
          </Link>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 border border-gray-800 max-w-xl"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="px-4 sm:px-6 py-4 text-center border-r border-gray-800 last:border-r-0 bg-white/[0.02]"
            >
              <div className="font-bungee text-xl sm:text-2xl text-brand mb-0.5">{s.value}</div>
              <div className="font-barlow text-[10px] text-gray-500 uppercase tracking-wider font-bold">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Category quick-nav */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.55 }}
        className="relative z-10 border-t border-gray-800/80 bg-white/[0.02]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-5 divide-x divide-gray-800/60">
            {quickLinks.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="group flex flex-col items-center gap-1 py-4 px-2 hover:bg-brand/5 transition-colors min-w-0"
              >
                <link.Icon size={18} className="text-gray-600 group-hover:text-brand transition-colors flex-shrink-0" />
                <span className="font-barlow text-[10px] sm:text-xs font-bold text-gray-300 group-hover:text-white transition-colors text-center leading-tight">
                  {link.label}
                </span>
                <span className="hidden sm:block font-barlow text-[10px] text-gray-600 group-hover:text-brand/70 transition-colors">
                  {link.sub}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
