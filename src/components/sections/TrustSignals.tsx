"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Truck, Leaf, ShieldCheck, Plus, Minus } from 'lucide-react';
import { Stars } from '@/components/ui/Stars';
import { REVIEWS_DATA, FAQS_DATA } from '@/lib/data';
import { cn } from '@/lib/utils';

const trustFeatures = [
  {
    Icon: RefreshCw,
    title: 'Free 30-Day Returns',
    body: 'Change your mind? Return anything unworn within 30 days — completely free. No questions asked.',
    accent: '#8C5E3C',
  },
  {
    Icon: Truck,
    title: 'Free UK Delivery',
    body: 'Free standard delivery on all orders over £60. Next-day available for £4.99.',
    accent: '#C9A96E',
  },
  {
    Icon: Leaf,
    title: 'Sustainably Sourced',
    body: 'We partner with brands who share our commitment to ethical production and sustainable materials.',
    accent: '#7A6055',
  },
  {
    Icon: ShieldCheck,
    title: 'Authentic Guarantee',
    body: 'Every leather piece and premium fabric is authenticated before it reaches your wardrobe.',
    accent: '#C4A882',
  },
];

export function TrustSignals() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <section className="bg-gray-100">
      {/* Trust grid */}
      <div className="border-b border-gray-200 bg-cream">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-0.5 bg-brand" />
            <span className="font-barlow text-xs font-bold text-brand uppercase tracking-[0.2em]">Why SIENNA</span>
          </div>
          <h2 className="font-cormorant font-300 text-5xl md:text-6xl text-black leading-none mb-12">
            Dressed with<br />
            <em className="text-gray-300">confidence</em>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trustFeatures.map(({ Icon, title, body, accent }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group p-6 border border-gray-200 bg-cream hover:border-brand/30 hover:shadow-retro-sm transition-all duration-200"
              >
                <div className="w-10 h-10 flex items-center justify-center mb-4 border" style={{ borderColor: `${accent}50`, backgroundColor: `${accent}12` }}>
                  <Icon size={20} style={{ color: accent }} strokeWidth={1.5} />
                </div>
                <h3 className="font-bungee text-sm text-black mb-2">{title}</h3>
                <p className="font-barlow text-sm text-gray-500 leading-relaxed">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews + FAQ */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          {/* Reviews */}
          <div>
            <div className="flex items-end gap-5 mb-10">
              <h2 className="font-cormorant font-300 text-4xl text-black">What they say</h2>
              <div className="flex flex-col pb-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-bungee text-2xl text-brand">4.9</span>
                  <Stars rating={5} />
                </div>
                <span className="font-barlow text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  1,200+ verified reviews
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {REVIEWS_DATA.map((review, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-cream p-5 border border-gray-200 hover:border-brand/30 hover:shadow-retro-sm transition-all duration-200"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 flex items-center justify-center text-cream font-bungee text-sm flex-shrink-0"
                        style={{ backgroundColor: review.color }}
                      >
                        {review.initial}
                      </div>
                      <div>
                        <div className="font-barlow font-bold text-sm leading-none mb-0.5">{review.name}</div>
                        <div className="font-barlow text-[10px] text-gray-400 font-medium uppercase tracking-wider">{review.date}</div>
                      </div>
                    </div>
                    <Stars rating={review.rating} />
                  </div>
                  <p className="font-barlow text-[13px] text-gray-600 leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="font-cormorant font-300 text-4xl text-black mb-10">Got questions?</h2>

            <div className="flex flex-col border-t border-gray-200">
              {FAQS_DATA.map((faq, i) => (
                <div key={i} className="border-b border-gray-200">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                    aria-expanded={openFaq === i}
                  >
                    <span className={cn(
                      'font-barlow text-sm font-bold transition-colors',
                      openFaq === i ? 'text-brand' : 'text-black group-hover:text-brand'
                    )}>
                      {faq.q}
                    </span>
                    {openFaq === i
                      ? <Minus size={16} className="text-brand shrink-0" />
                      : <Plus size={16} className="text-gray-300 group-hover:text-brand shrink-0" />
                    }
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="font-barlow text-sm text-gray-500 leading-relaxed pb-5">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-10 bg-brand p-8 border-2 border-black shadow-retro-md"
            >
              <h3 className="font-bungee text-xl text-cream mb-2">Still need help?</h3>
              <p className="font-barlow text-sm text-cream/75 mb-6 font-medium">
                Our team is here Mon–Sat, 9am–6pm. We love hearing from you.
              </p>
              <button className="bg-black text-cream font-bungee text-xs px-6 py-3 shadow-retro-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
                GET IN TOUCH
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
