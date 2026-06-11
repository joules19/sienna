"use client";

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowRight, Wallet, CheckCircle2, Package, ArrowLeft, Loader2, User, Mail, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { createSellInquiry } from '@/lib/api/sell';

const PRICE_MAP: Record<string, number> = { Excellent: 220, Good: 160, Fair: 90 };

export default function SellPage() {
  const [step, setStep] = React.useState(1);
  const [brand, setBrand] = React.useState('');
  const [model, setModel] = React.useState('');
  const [condition, setCondition] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const [contact, setContact] = React.useState({
    name: '', email: '', phone: '',
  });

  const quote = brand && model && condition ? PRICE_MAP[condition] : null;

  function onContactChange(e: React.ChangeEvent<HTMLInputElement>) {
    setContact(c => ({ ...c, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!quote) return;
    setSubmitting(true);
    const result = await createSellInquiry({
      brand,
      model,
      condition,
      quotedPrice: quote,
      customerName: contact.name,
      customerEmail: contact.email,
      customerPhone: contact.phone,
    });
    setSubmitting(false);
    if (result.success) {
      setSubmitted(true);
    } else {
      toast.error(`Submission failed: ${result.error}`);
    }
  }

  return (
    <div className="flex flex-col min-h-screen">

      {/* Header */}
      <div className="bg-brand py-10 sm:py-16 border-b-[3px] border-black px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="font-barlow text-[11px] font-bold text-black/50 hover:text-black uppercase tracking-wider">Home</Link>
            <ChevronRight size={10} className="text-black/30" />
            <span className="font-barlow text-[11px] font-extrabold text-black uppercase tracking-wider">Sell Your Phone</span>
          </nav>
          <div className="flex flex-col gap-2">
            <span className="font-bungee text-[10px] sm:text-xs text-black/50 tracking-widest uppercase">
              INSTANT CASH QUOTE · FREE SHIPPING
            </span>
            <h1 className="font-bungee-inline text-4xl sm:text-6xl text-black">SELL YOUR PHONE</h1>
            <p className="font-barlow text-sm sm:text-base text-black/60 mt-4 max-w-lg font-medium">
              Turn your old tech into cash in minutes. Highest prices paid, guaranteed.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 sm:gap-12 lg:gap-16 items-start">

        {/* Form Column */}
        <div className="bg-white border-2 border-black p-6 sm:p-10 shadow-retro-md relative min-h-[480px]">

          {/* Step indicator */}
          <div className="flex items-center gap-4 mb-10">
            {[1, 2, 3, 4].map(s => (
              <React.Fragment key={s}>
                <div className={cn(
                  "w-9 h-9 flex items-center justify-center font-bungee text-sm transition-all shrink-0",
                  step >= s ? "bg-black text-brand" : "bg-gray-100 text-gray-400"
                )}>
                  {s}
                </div>
                {s < 4 && <div className={cn("flex-grow h-0.5 max-w-[32px]", step > s ? "bg-black" : "bg-gray-100")} />}
              </React.Fragment>
            ))}
          </div>

          <AnimatePresence mode="wait">

            {/* Step 1: Choose brand */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }} className="flex flex-col gap-8">
                <h2 className="font-bungee text-xl sm:text-2xl text-black uppercase">What device are you selling?</h2>
                <div className="grid grid-cols-2 gap-4">
                  {['Apple', 'Samsung', 'Google', 'Other'].map(b => (
                    <button
                      key={b}
                      onClick={() => { setBrand(b); setStep(2); }}
                      className={cn(
                        "py-5 px-6 border-2 font-barlow text-sm font-bold uppercase tracking-wider text-left transition-all active:translate-x-1 active:translate-y-1 active:shadow-none",
                        brand === b ? "border-black bg-brand shadow-retro-sm" : "border-gray-100 hover:border-black hover:shadow-retro-sm"
                      )}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Choose model */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }} className="flex flex-col gap-8">
                <div className="flex items-center gap-2">
                  <button onClick={() => setStep(1)} className="font-barlow text-xs font-bold text-gray-400 hover:text-black uppercase tracking-widest flex items-center gap-1">
                    <ArrowLeft size={10} /> Back
                  </button>
                  <ChevronRight size={12} className="text-gray-300" />
                  <span className="font-barlow text-xs font-bold text-black uppercase tracking-widest">{brand}</span>
                </div>
                <h2 className="font-bungee text-xl sm:text-2xl text-black uppercase">Select your model</h2>
                <div className="grid grid-cols-1 gap-4">
                  {['iPhone 14 Pro', 'iPhone 14', 'iPhone 13 Pro', 'iPhone 13'].map(m => (
                    <button
                      key={m}
                      onClick={() => { setModel(m); setStep(3); }}
                      className={cn(
                        "py-5 px-6 border-2 font-barlow text-sm font-bold uppercase tracking-wider text-left transition-all active:translate-x-1 active:translate-y-1 active:shadow-none",
                        model === m ? "border-black bg-brand shadow-retro-sm" : "border-gray-100 hover:border-black hover:shadow-retro-sm"
                      )}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3: Condition + quote */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }} className="flex flex-col gap-8">
                <div className="flex items-center gap-2">
                  <button onClick={() => setStep(2)} className="font-barlow text-xs font-bold text-gray-400 hover:text-black uppercase tracking-widest flex items-center gap-1">
                    <ArrowLeft size={10} /> Back
                  </button>
                  <ChevronRight size={12} className="text-gray-300" />
                  <span className="font-barlow text-xs font-bold text-black uppercase tracking-widest">{model}</span>
                </div>
                <h2 className="font-bungee text-xl sm:text-2xl text-black uppercase">Device Condition</h2>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { l:'Excellent', d:'Fully functional, no scratches or marks.'     },
                    { l:'Good',      d:'Fully functional, light signs of use.'         },
                    { l:'Fair',      d:'Functional, may have deep scratches or dents.' },
                  ].map(c => (
                    <button
                      key={c.l}
                      onClick={() => setCondition(c.l)}
                      className={cn(
                        "py-5 sm:py-6 px-6 sm:px-8 border-2 text-left transition-all flex justify-between items-center group active:translate-x-1 active:translate-y-1 active:shadow-none",
                        condition === c.l ? "border-black bg-brand shadow-retro-sm" : "border-gray-100 hover:border-black hover:shadow-retro-sm"
                      )}
                    >
                      <div>
                        <div className="font-barlow text-sm font-bold uppercase tracking-wider mb-1">{c.l}</div>
                        <div className="font-barlow text-xs text-black/50 font-medium">{c.d}</div>
                      </div>
                      {condition === c.l && <CheckCircle2 size={24} className="text-black shrink-0" />}
                    </button>
                  ))}
                </div>

                <AnimatePresence>
                  {quote && (
                    <motion.div
                      initial={{ scale:0.9, opacity:0 }}
                      animate={{ scale:1, opacity:1 }}
                      className="mt-4 bg-black p-6 sm:p-8 flex flex-col items-center text-center shadow-retro-lg border-[3px] border-brand"
                    >
                      <span className="font-barlow text-[10px] font-bold text-brand uppercase tracking-widest mb-2">
                        Your Instant Quote
                      </span>
                      <div className="font-bungee text-5xl sm:text-6xl text-white mb-6">£{quote}</div>
                      <button
                        onClick={() => setStep(4)}
                        className="w-full bg-brand text-black font-bungee text-sm py-5 hover:bg-brand-hover transition-all flex items-center justify-center gap-3 active:translate-x-1 active:translate-y-1"
                      >
                        ACCEPT QUOTE <ArrowRight size={18} />
                      </button>
                      <p className="font-barlow text-[10px] text-gray-500 mt-4 uppercase tracking-wider">
                        Quote valid for 14 days · Free tracked shipping
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Step 4: Contact info */}
            {step === 4 && !submitted && (
              <motion.div key="step4" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }} className="flex flex-col gap-8">
                <div className="flex items-center gap-2">
                  <button onClick={() => setStep(3)} className="font-barlow text-xs font-bold text-gray-400 hover:text-black uppercase tracking-widest flex items-center gap-1">
                    <ArrowLeft size={10} /> Back
                  </button>
                </div>
                <div>
                  <h2 className="font-bungee text-xl sm:text-2xl text-black uppercase mb-1">Your Details</h2>
                  <p className="font-barlow text-sm text-gray-500 font-medium">
                    We&apos;ll contact you to arrange collection and payment.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {[
                    { icon: User,  name:'name',  label:'Full Name',    type:'text',  placeholder:'John Doe'          },
                    { icon: Mail,  name:'email', label:'Email',        type:'email', placeholder:'email@example.com' },
                    { icon: Phone, name:'phone', label:'Phone Number', type:'tel',   placeholder:'+44 7700 000000'   },
                  ].map(field => (
                    <div key={field.name} className="flex flex-col gap-1.5">
                      <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
                        {field.label}
                      </label>
                      <div className="relative">
                        <field.icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          required
                          type={field.type}
                          name={field.name}
                          value={contact[field.name as keyof typeof contact]}
                          onChange={onContactChange}
                          placeholder={field.placeholder}
                          className="w-full bg-[#F8F8F8] border-none p-4 pl-11 font-barlow text-sm outline-none focus:ring-2 focus:ring-brand transition-all"
                        />
                      </div>
                    </div>
                  ))}

                  <div className="bg-[#F8F8F8] p-4 flex justify-between items-center">
                    <span className="font-barlow text-sm font-bold uppercase tracking-wider">{brand} {model} · {condition}</span>
                    <span className="font-bungee text-lg">£{quote}</span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-brand text-black font-bungee text-sm py-5 hover:bg-brand-hover transition-all flex items-center justify-center gap-3 shadow-retro-md active:translate-x-1 active:translate-y-1 disabled:opacity-60"
                  >
                    {submitting ? <><Loader2 size={18} className="animate-spin" /> SUBMITTING...</> : <>SUBMIT QUOTE <ArrowRight size={18} /></>}
                  </button>
                </form>
              </motion.div>
            )}

            {/* Success state */}
            {submitted && (
              <motion.div key="success" initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} className="flex flex-col items-center text-center gap-6 py-10">
                <div className="w-16 h-16 bg-brand rounded-full flex items-center justify-center shadow-retro-md">
                  <CheckCircle2 size={32} strokeWidth={2.5} />
                </div>
                <h2 className="font-bungee text-xl sm:text-2xl">Quote Submitted!</h2>
                <p className="font-barlow text-sm text-gray-500 max-w-xs">
                  We&apos;ve received your sell request for your <strong>{brand} {model}</strong>.
                  We&apos;ll reach out to <strong>{contact.email}</strong> within 24 hours.
                </p>
                <Link href="/" className="bg-brand text-black font-bungee text-sm px-8 py-4 shadow-retro-sm mt-4">
                  BACK TO SHOP
                </Link>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Process Column */}
        <div className="flex flex-col gap-10 sm:gap-12">
          <div className="flex flex-col gap-8">
            <h3 className="font-bungee text-xl text-black uppercase">How it works</h3>
            <div className="flex flex-col gap-8 sm:gap-10">
              {[
                { icon: Wallet,       title: "Get a Quote",  desc: "Select your device and condition for an instant cash offer." },
                { icon: Package,      title: "Send it Free", desc: "We'll send you a free, tracked shipping label or kit."       },
                { icon: CheckCircle2, title: "Get Paid",     desc: "Once verified, we pay you the same day via bank transfer."   },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity:0, x:20 }}
                  whileInView={{ opacity:1, x:0 }}
                  viewport={{ once:true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-5 sm:gap-6"
                >
                  <div className="w-12 h-12 bg-white border border-gray-100 flex items-center justify-center text-brand shrink-0 shadow-retro-sm">
                    <item.icon size={24} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h4 className="font-barlow text-sm font-bold uppercase tracking-wider mb-1">{item.title}</h4>
                    <p className="font-barlow text-[13px] text-gray-500 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-[#1A2B5E] p-6 sm:p-8 text-white border-l-[6px] border-brand shadow-retro-md">
            <h4 className="font-bungee text-sm text-brand mb-4 uppercase tracking-wider">Price Promise</h4>
            <p className="font-barlow text-xs text-white/70 leading-relaxed font-medium italic">
              &ldquo;We guarantee to pay the quoted price or we&apos;ll send your device back for free. No hidden fees, no surprises.&rdquo;
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
