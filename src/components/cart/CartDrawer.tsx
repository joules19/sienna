"use client";

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '@/lib/store';
// Fashion placeholder — no DeviceSVG in this project
import Link from 'next/link';
import { generateProductSlug } from '@/lib/utils';

export function CartDrawer() {
  const { items, isOpen, toggleCart, updateQuantity, removeItem, totalPrice, totalItems } = useCart();

  React.useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => toggleCart(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
          />

          <div className="fixed inset-0 overflow-hidden z-[101] pointer-events-none">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-full max-w-md bg-cream flex flex-col shadow-2xl border-l-[3px] border-black pointer-events-auto"
            >
              {/* Header */}
              <div className="px-5 sm:px-6 py-4 bg-black border-b-[3px] border-brand flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingBag size={22} strokeWidth={2.5} className="text-brand" />
                  <h2 className="font-bungee text-lg text-cream uppercase tracking-wide">
                    Your Bag
                    <span className="ml-2 text-cream/50 text-base">({totalItems()})</span>
                  </h2>
                </div>
                <button
                  onClick={() => toggleCart(false)}
                  className="w-9 h-9 flex items-center justify-center text-cream hover:text-brand rounded-full hover:bg-white/10 transition-colors"
                  aria-label="Close cart"
                >
                  <X size={20} strokeWidth={2.5} />
                </button>
              </div>

              {/* Items */}
              <div className="flex-grow overflow-y-auto flex flex-col no-scrollbar">
                {items.length === 0 ? (
                  <div className="flex-grow flex flex-col items-center justify-center text-center gap-4 px-6 py-20">
                    <div className="w-20 h-20 bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center rounded-full mb-2">
                      <ShoppingBag size={36} className="text-gray-300" />
                    </div>
                    <h3 className="font-bungee text-lg text-gray-800 uppercase">Nothing here yet</h3>
                    <p className="font-barlow text-sm text-gray-400 max-w-[220px] leading-relaxed">
                      Browse our range and add something you love.
                    </p>
                    <Link
                      href="/collections/dresses"
                      onClick={() => toggleCart(false)}
                      className="mt-2 inline-flex items-center gap-2 bg-brand text-cream font-bungee text-xs px-6 py-3 shadow-retro-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
                    >
                      START SHOPPING <ArrowRight size={14} />
                    </Link>
                  </div>
                ) : (
                  <div className="p-5 sm:p-6 flex flex-col gap-5">
                    {items.map(item => {
                      const thumbUrl = item.selectedImageUrl
                        ?? item.images?.find(img => img.isPrimary && img.url)?.url
                        ?? item.images?.find(img => img.url)?.url;
                      return (
                      <div key={item.cartId} className="flex gap-4 pb-5 border-b border-gray-100 last:border-none last:pb-0">
                        {/* Product thumbnail */}
                        <Link
                          href={`/product/${generateProductSlug(item.id, item.brand, item.model)}`}
                          onClick={() => toggleCart(false)}
                          className="w-20 h-24 bg-gray-50 border border-gray-200 flex items-center justify-center shrink-0 overflow-hidden hover:border-brand transition-colors"
                        >
                          {thumbUrl ? (
                            <Image
                              src={thumbUrl}
                              alt={item.model}
                              width={80}
                              height={96}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="font-cormorant italic text-4xl text-gray-300">{item.brand.charAt(0)}</span>
                          )}
                        </Link>

                        <div className="flex-grow flex flex-col gap-1.5 min-w-0">
                          {/* Name + delete */}
                          <div className="flex justify-between items-start gap-2">
                            <Link
                              href={`/product/${generateProductSlug(item.id, item.brand, item.model)}`}
                              onClick={() => toggleCart(false)}
                              className="font-barlow text-sm font-bold text-black leading-snug line-clamp-2 hover:text-brand transition-colors"
                            >
                              {item.model}
                            </Link>
                            <button
                              onClick={() => removeItem(item.cartId)}
                              className="p-1 -mr-1 text-gray-300 hover:text-red-500 transition-colors shrink-0"
                              aria-label="Remove item"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>

                          {/* Variant + specs */}
                          {(item.selectedColorName || item.selectedSize) && (
                            <p className="font-barlow text-[11px] text-brand font-bold">
                              {[item.selectedColorName, item.selectedSize].filter(Boolean).join(' · ')}
                            </p>
                          )}
                          <p className="font-barlow text-[11px] text-gray-400 font-medium line-clamp-1">
                            {item.specs}
                          </p>

                          {/* Qty stepper + line price */}
                          <div className="flex justify-between items-center mt-auto pt-1">
                            <div className="flex items-center border-[1.5px] border-gray-200 rounded-sm">
                              <button
                                onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                                className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600"
                                aria-label="Decrease quantity"
                              >
                                <Minus size={11} strokeWidth={2.5} />
                              </button>
                              <span className="w-8 h-8 flex items-center justify-center font-bungee text-xs border-x border-gray-200">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                                className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600"
                                aria-label="Increase quantity"
                              >
                                <Plus size={11} strokeWidth={2.5} />
                              </button>
                            </div>

                            <div className="text-right">
                              <div className="font-bungee text-base text-black">
                                £{(item.unitPrice * item.quantity).toFixed(2)}
                              </div>
                              {item.quantity > 1 && (
                                <div className="font-barlow text-[10px] text-gray-400">
                                  £{item.unitPrice.toFixed(2)} each
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="px-5 sm:px-6 py-5 bg-cream border-t-[2px] border-black">
                  {/* Shipping note */}
                  <div className="flex items-center gap-2 mb-4 px-3 py-2 bg-gray-50 border border-gray-200">
                    <Truck size={14} className="text-gray-400 shrink-0" strokeWidth={2} />
                    <span className="font-barlow text-[11px] font-medium text-gray-500">
                      Shipping calculated at checkout
                    </span>
                  </div>

                  {/* Subtotal */}
                  <div className="flex justify-between items-baseline mb-5">
                    <span className="font-barlow text-sm font-bold text-gray-500 uppercase tracking-widest">
                      Subtotal
                    </span>
                    <span className="font-bungee text-2xl text-black">
                      £{totalPrice().toFixed(2)}
                    </span>
                  </div>

                  {/* CTA */}
                  <Link
                    href="/checkout"
                    onClick={() => toggleCart(false)}
                    className="w-full bg-black text-cream font-bungee text-sm py-4 tracking-widest shadow-retro-md hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-retro-sm transition-all flex items-center justify-center gap-3"
                  >
                    PROCEED TO CHECKOUT <ArrowRight size={17} />
                  </Link>
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
