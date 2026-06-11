"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Truck, Wrench, BadgeCheck, Plus, Minus } from 'lucide-react';
import { Stars } from '@/components/ui/Stars';
import { REVIEWS_DATA, FAQS_DATA } from '@/lib/data';
import { cn } from '@/lib/utils';

const trustFeatures = [
  {
    Icon: ShieldCheck,
    title: '12-Month Warranty',
    body: 'Every device sold comes with a full 12-month warranty as standard — no small print.',
    accent: '#FFC107',
  },
  {
    Icon: Truck,
    title: 'Free Next-Day Delivery',
    body: 'Order before 3pm and receive your device the very next working day, free of charge.',
    accent: '#60A5FA',
  },
  {
    Icon: Wrench,
    title: 'No Fix, No Fee Repairs',
    body: 'Screen, battery, charging port — our engineers fix it or you pay nothing.',
    accent: '#A78BFA',
  },
  {
    Icon: BadgeCheck,
    title: 'Certified & Tested',
    body: 'Each device passes a 72-point inspection before it reaches your door.',
    accent: '#34D399',
  },
];

export function TrustSignals() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <section className="bg-[#F8F8F8]">
      {/* Trust feature grid */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-0.5 bg-brand" />
            <span className="font-barlow text-xs font-bold text-brand uppercase tracking-[0.2em]">Why Choose Us</span>
          </div>
          <h2 className="font-bungee text-4xl md:text-5xl text-black uppercase leading-none mb-12">
            BOUGHT WITH<br /><span className="text-gray-200">CONFIDENCE</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustFeatures.map(({ Icon, title, body, accent }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group p-6 border border-gray-100 bg-white hover:border-gray-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-200"
              >
                <div className="w-10 h-10 flex items-center justify-center mb-4 border" style={{ borderColor: `${accent}40`, backgroundColor: `${accent}10` }}>
                  <Icon size={20} style={{ color: accent }} strokeWidth={1.5} />
                </div>
                <h3 className="font-bungee text-base text-black mb-2">{title}</h3>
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
              <h2 className="font-bungee text-3xl text-black uppercase">What Customers Say</h2>
              <div className="flex flex-col pb-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-bungee text-2xl text-brand">4.9</span>
                  <Stars rating={5} />
                </div>
                <span className="font-barlow text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  2,400+ reviews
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
                  className="bg-white p-5 border border-gray-100 hover:border-gray-200 hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)] transition-all duration-200"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 flex items-center justify-center text-white font-bungee text-sm flex-shrink-0"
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
            <h2 className="font-bungee text-3xl text-black mb-10 uppercase">Got Questions?</h2>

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
                      openFaq === i ? 'text-brand-hover' : 'text-black group-hover:text-brand-hover'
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
                        <p className="font-barlow text-sm text-gray-500 leading-relaxed pb-5">
                          {faq.a}
                        </p>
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
              <h3 className="font-bungee text-xl text-black mb-2">Still need help?</h3>
              <p className="font-barlow text-sm text-black/65 mb-6 font-medium">
                Our UK-based support team is here Mon–Sat, 9am–6pm.
              </p>
              <button className="bg-black text-white font-bungee text-xs px-6 py-3 shadow-retro-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
                CONTACT SUPPORT
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
