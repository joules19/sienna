"use client";

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Clock, ShieldCheck, BadgeCheck, X, CheckCircle2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { createRepairBooking } from '@/lib/api/repairs';

const REPAIRS = [
  { name:'Screen Replacement',  from:49,   time:'30 mins' },
  { name:'Battery Replacement', from:29,   time:'30 mins' },
  { name:'Charging Port Repair',from:35,   time:'1 hour'  },
  { name:'Back Glass Repair',   from:45,   time:'1 hour'  },
  { name:'Water Damage Repair', from:null, time:'Same day' },
  { name:'Camera Repair',       from:55,   time:'1 hour'  },
  { name:'Speaker / Mic Fix',   from:39,   time:'1 hour'  },
  { name:'Software & Unlocking',from:19,   time:'30 mins' },
  { name:'Full Diagnostic',     from:0,    time:'15 mins' },
];

interface BookingForm {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deviceDescription: string;
  preferredDate: string;
}

export default function RepairsPage() {
  const [selectedService, setSelectedService] = React.useState<string | null>(null);
  const [form, setForm] = React.useState<BookingForm>({
    customerName: '', customerEmail: '', customerPhone: '',
    deviceDescription: '', preferredDate: '',
  });
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleBook(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedService) return;
    setSubmitting(true);
    const result = await createRepairBooking({
      serviceName: selectedService,
      ...form,
    });
    setSubmitting(false);
    if (result.success) {
      setSubmitted(true);
    } else {
      toast.error(`Booking failed: ${result.error}`);
    }
  }

  function closeModal() {
    setSelectedService(null);
    setSubmitted(false);
    setForm({ customerName:'', customerEmail:'', customerPhone:'', deviceDescription:'', preferredDate:'' });
  }

  return (
    <div className="flex flex-col min-h-screen">

      {/* Header */}
      <div className="bg-brand py-10 sm:py-16 border-b-[3px] border-black px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="font-barlow text-[11px] font-bold text-black/50 hover:text-black uppercase tracking-wider">Home</Link>
            <ChevronRight size={10} className="text-black/30" />
            <span className="font-barlow text-[11px] font-extrabold text-black uppercase tracking-wider">Repairs</span>
          </nav>
          <div className="flex flex-col gap-2">
            <span className="font-bungee text-[10px] sm:text-xs text-black/50 tracking-widest uppercase">
              EXPRESS SERVICE · NO FIX, NO FEE
            </span>
            <h1 className="font-bungee-inline text-4xl sm:text-6xl text-black">PHONE REPAIRS</h1>
            <p className="font-barlow text-sm sm:text-base text-black/60 mt-4 max-w-lg font-medium">
              Most repairs done while you wait. Walk-ins welcome Mon–Sat 9–6. All repairs include a 12-month warranty.
            </p>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {REPAIRS.map((r, i) => (
            <div
              key={i}
              className="bg-white border border-gray-100 p-6 sm:p-8 flex flex-col hover:border-black hover:shadow-retro-md transition-all group"
            >
              <h3 className="font-bungee text-base sm:text-lg text-black mb-6 group-hover:text-brand-hover transition-colors">
                {r.name}
              </h3>
              <div className="flex justify-between items-end mt-auto">
                <div className="flex flex-col">
                  <span className="font-barlow text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Starting from</span>
                  <span className="font-bungee text-xl sm:text-2xl">
                    {r.from !== null && r.from > 0 ? `£${r.from}` : r.from === 0 ? 'FREE' : 'QUOTE'}
                  </span>
                </div>
                <div className="bg-gray-100 px-3 py-1.5 flex items-center gap-2">
                  <Clock size={12} className="text-gray-400" />
                  <span className="font-barlow text-[10px] font-bold text-gray-600 uppercase tracking-wider">{r.time}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedService(r.name)}
                className="mt-6 sm:mt-8 w-full bg-brand text-black font-bungee text-xs py-3.5 hover:bg-brand-hover transition-colors"
              >
                BOOK THIS REPAIR
              </button>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 border-t border-gray-100 pt-12 sm:pt-16">
          {[
            { icon: ShieldCheck, title: "12-Month Warranty", desc: "On all parts and labor. If the same fault recurs, we fix it for free." },
            { icon: Clock,       title: "Express Service",   desc: "80% of repairs are completed in under 60 minutes while you wait." },
            { icon: BadgeCheck,  title: "Certified Parts",   desc: "We use only the highest quality, certified replacement parts for all devices." },
          ].map((feature, i) => (
            <div key={i} className="flex flex-col gap-4 text-center items-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-brand/10 flex items-center justify-center text-brand mb-2">
                <feature.icon size={28} strokeWidth={2.5} />
              </div>
              <h4 className="font-bungee text-sm text-black uppercase tracking-wider">{feature.title}</h4>
              <p className="font-barlow text-sm text-gray-500 leading-relaxed max-w-xs">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedService && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-lg bg-white border-2 border-black shadow-retro-lg z-50 overflow-y-auto max-h-[calc(100vh-2rem)]"
            >
              {submitted ? (
                <div className="p-8 flex flex-col items-center text-center gap-6">
                  <div className="w-16 h-16 bg-brand rounded-full flex items-center justify-center shadow-retro-md">
                    <CheckCircle2 size={32} strokeWidth={2.5} />
                  </div>
                  <h2 className="font-bungee text-2xl">Booking Confirmed!</h2>
                  <p className="font-barlow text-sm text-gray-500 max-w-xs">
                    We&apos;ve received your request for <strong>{selectedService}</strong>. We&apos;ll be in touch shortly to confirm your appointment.
                  </p>
                  <button
                    onClick={closeModal}
                    className="bg-brand text-black font-bungee text-sm px-8 py-4 shadow-retro-sm w-full"
                  >
                    CLOSE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBook} className="p-6 sm:p-8 flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-bungee text-xl">Book Repair</h2>
                      <p className="font-barlow text-sm text-gray-500 font-medium">{selectedService}</p>
                    </div>
                    <button type="button" onClick={closeModal} className="text-gray-400 hover:text-black">
                      <X size={24} />
                    </button>
                  </div>

                  <div className="flex flex-col gap-4">
                    {[
                      { name:'customerName',  label:'Full Name',    type:'text',  placeholder:'John Doe'           },
                      { name:'customerEmail', label:'Email',        type:'email', placeholder:'email@example.com'  },
                      { name:'customerPhone', label:'Phone Number', type:'tel',   placeholder:'+44 7700 000000'    },
                      { name:'preferredDate', label:'Preferred Date', type:'date', placeholder:''                  },
                    ].map(field => (
                      <div key={field.name} className="flex flex-col gap-1.5">
                        <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
                          {field.label}
                        </label>
                        <input
                          required
                          type={field.type}
                          name={field.name}
                          value={form[field.name as keyof BookingForm]}
                          onChange={onChange}
                          placeholder={field.placeholder}
                          className="bg-[#F8F8F8] border-none p-4 font-barlow text-sm outline-none focus:ring-2 focus:ring-brand transition-all"
                        />
                      </div>
                    ))}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
                        Device Description
                      </label>
                      <textarea
                        required
                        name="deviceDescription"
                        value={form.deviceDescription}
                        onChange={onChange}
                        placeholder="e.g. iPhone 13 Pro, cracked screen, fully functional otherwise"
                        rows={3}
                        className="bg-[#F8F8F8] border-none p-4 font-barlow text-sm outline-none focus:ring-2 focus:ring-brand transition-all resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-brand text-black font-bungee text-sm py-5 shadow-retro-md hover:bg-brand-hover transition-all disabled:opacity-60 flex items-center justify-center gap-3"
                  >
                    {submitting ? <><Loader2 size={18} className="animate-spin" /> BOOKING...</> : 'CONFIRM BOOKING'}
                  </button>
                </form>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
