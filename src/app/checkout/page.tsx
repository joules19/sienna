"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/store';
import { useAuth } from '@/components/auth/AuthProvider';
import {
  ChevronRight, ArrowLeft, ArrowRight, ShieldCheck,
  CreditCard, Truck, Clock, RotateCcw, CheckCircle2, Loader2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Stripe publishable key — safe to expose in client code.
const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

// ── Stripe payment form (inner — needs Elements context) ─────

interface StripeFormProps {
  orderId: string | null;
  total: number;
  onSuccess: () => void;
}

function StripePaymentForm({ orderId, total, onSuccess }: StripeFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = React.useState(false);
  const [error, setError] = React.useState('');

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setError('');
    setProcessing(true);

    const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success${orderId ? `?order_id=${orderId}` : ''}`,
      },
      redirect: 'if_required', // Only redirect for 3-D Secure / bank redirects
    });

    setProcessing(false);

    if (confirmError) {
      setError(confirmError.message ?? 'Payment failed. Please try again.');
    } else if (paymentIntent?.status === 'succeeded') {
      onSuccess();
    }
  }

  return (
    <form onSubmit={handlePay} className="flex flex-col gap-6">
      <PaymentElement
        options={{
          layout: 'tabs',
          wallets: { applePay: 'auto', googlePay: 'auto' },
        }}
      />

      {error && (
        <p className="font-barlow text-sm text-red-600 bg-red-50 px-4 py-3 border border-red-100">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!stripe || processing}
        className="w-full bg-brand text-black font-bungee text-sm py-5 tracking-widest hover:bg-brand-hover transition-all flex items-center justify-center gap-3 shadow-retro-md disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {processing ? (
          <>
            <Loader2 size={18} className="animate-spin" /> PROCESSING…
          </>
        ) : (
          `PAY £${total.toFixed(2)}`
        )}
      </button>

      <div className="flex flex-wrap gap-4 justify-center">
        <div className="flex items-center gap-1.5 text-gray-400">
          <ShieldCheck size={14} />
          <span className="font-barlow text-[10px] font-bold uppercase tracking-widest">
            256-bit TLS
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-gray-400">
          <CreditCard size={14} />
          <span className="font-barlow text-[10px] font-bold uppercase tracking-widest">
            PCI-DSS via Stripe
          </span>
        </div>
      </div>
    </form>
  );
}

// ── Main checkout page ────────────────────────────────────────

export default function CheckoutPage() {
  const [step, setStep] = React.useState(1);
  const [orderComplete, setOrderComplete] = React.useState(false);
  const [orderId, setOrderId] = React.useState<string | null>(null);

  // Payment intent loading state
  const [clientSecret, setClientSecret] = React.useState<string | null>(null);
  const [piLoading, setPiLoading] = React.useState(false);
  const [piError, setPiError] = React.useState('');

  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();

  const [form, setForm] = React.useState({
    email: user?.email ?? '',
    name: user?.user_metadata?.full_name ?? '',
    address: '',
    city: '',
    postcode: '',
  });

  // Pre-fill form when user logs in
  React.useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        email: f.email || user.email || '',
        name: f.name || user.user_metadata?.full_name || '',
      }));
    }
  }, [user]);

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function proceedToPayment() {
    setPiError('');
    setPiLoading(true);

    try {
      const res = await fetch('/api/checkout/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          customerEmail: form.email,
          customerName: form.name,
          addressLine1: form.address,
          city: form.city,
          postcode: form.postcode,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setPiError(data.error ?? 'Failed to initialise payment. Please try again.');
        setPiLoading(false);
        return;
      }

      setClientSecret(data.clientSecret);
      setOrderId(data.orderId);
      setStep(3);
    } catch {
      setPiError('Network error. Please check your connection and try again.');
    }

    setPiLoading(false);
  }

  const subtotal = totalPrice();
  const shipping = 0;
  const total = subtotal + shipping;

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
        <h2 className="font-bungee text-2xl sm:text-3xl mb-4">Your Cart is Empty</h2>
        <p className="font-barlow text-gray-500 mb-8 max-w-sm text-sm">
          Add some tech to your cart before checking out.
        </p>
        <Link href="/" className="bg-brand text-black font-bungee text-sm px-8 py-4 shadow-retro-sm">
          BACK TO SHOP
        </Link>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 gap-6">
        <div className="w-20 h-20 bg-brand rounded-full flex items-center justify-center shadow-retro-md">
          <CheckCircle2 size={40} strokeWidth={2.5} />
        </div>
        <h2 className="font-bungee text-2xl sm:text-3xl">Order Confirmed!</h2>
        <p className="font-barlow text-gray-500 max-w-sm text-sm">
          Thanks for your order. A receipt has been sent to{' '}
          <strong>{form.email}</strong>. Your device will arrive next working day.
        </p>
        {orderId && (
          <p className="font-barlow text-xs text-gray-400 font-mono">
            Order ref: {String(orderId).slice(0, 8).toUpperCase()}
          </p>
        )}
        {!user && (
          <p className="font-barlow text-sm text-gray-500 max-w-xs">
            Want to track this order?{' '}
            <Link href="/account/register" className="text-brand font-bold hover:underline">
              Create a free account
            </Link>{' '}
            with the same email.
          </p>
        )}
        <Link
          href="/"
          className="bg-brand text-black font-bungee text-sm px-8 py-4 shadow-retro-sm mt-2"
        >
          CONTINUE SHOPPING
        </Link>
      </div>
    );
  }

  const stepLabels = ['Information', 'Shipping', 'Payment'];

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 lg:gap-20">

        {/* Left — form steps */}
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2">
            <Link href="/" className="text-gray-400 hover:text-black font-barlow text-xs font-bold uppercase tracking-widest">
              Store
            </Link>
            <ChevronRight size={12} className="text-gray-300" />
            <span className="text-black font-barlow text-xs font-extrabold uppercase tracking-widest">
              Checkout
            </span>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-4">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div
                  className={cn(
                    'w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center font-bungee text-sm transition-all shrink-0',
                    step >= s
                      ? 'bg-black text-brand'
                      : 'bg-white text-gray-300 border border-gray-100'
                  )}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={cn(
                      'flex-grow h-0.5 max-w-[40px]',
                      step > s ? 'bg-black' : 'bg-gray-200'
                    )}
                  />
                )}
              </React.Fragment>
            ))}
            <h1 className="ml-4 font-bungee text-xl sm:text-2xl uppercase">
              {stepLabels[step - 1]}
            </h1>
          </div>

          {/* Guest / sign-in nudge */}
          {step === 1 && !user && (
            <div className="bg-[#8C5E3C]/5 border border-[#8C5E3C]/20 px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
              <p className="font-barlow text-sm text-brand font-medium">
                Have an account? Sign in to pre-fill your details.
              </p>
              <Link
                href={`/account/login?redirect=/checkout`}
                className="font-bungee text-[10px] px-5 py-2.5 bg-[#8C5E3C] text-white shadow-retro-sm hover:bg-[#7A4F30] transition-all shrink-0"
              >
                SIGN IN
              </Link>
            </div>
          )}

          <div className="bg-white border-2 border-black p-6 sm:p-10 shadow-retro-md">
            <AnimatePresence mode="wait">
              {/* ── Step 1: Information ── */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'email@example.com', col: 2 },
                      { name: 'name',  label: 'Full Name',     type: 'text',  placeholder: 'Jane Smith', col: 2 },
                      { name: 'address', label: 'Address Line 1', type: 'text', placeholder: '123 High Street', col: 2 },
                      { name: 'city',  label: 'City', type: 'text', placeholder: 'London', col: 1 },
                      { name: 'postcode', label: 'Postcode', type: 'text', placeholder: 'SW1A 1AA', col: 1 },
                    ].map((f) => (
                      <div
                        key={f.name}
                        className={cn('flex flex-col gap-2', f.col === 2 && 'sm:col-span-2')}
                      >
                        <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
                          {f.label}
                        </label>
                        <input
                          type={f.type}
                          name={f.name}
                          value={form[f.name as keyof typeof form]}
                          onChange={onChange}
                          required
                          placeholder={f.placeholder}
                          className="bg-[#F8F8F8] border-none p-4 font-barlow text-sm outline-none focus:ring-2 focus:ring-brand transition-all"
                        />
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!form.email || !form.name || !form.address || !form.city || !form.postcode}
                    className="w-full bg-black text-white font-bungee text-sm py-5 tracking-widest hover:bg-gray-900 transition-all flex items-center justify-center gap-3 disabled:opacity-40"
                  >
                    CONTINUE TO SHIPPING <ArrowRight size={18} />
                  </button>
                </motion.div>
              )}

              {/* ── Step 2: Shipping ── */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col gap-8"
                >
                  <div className="flex flex-col gap-4">
                    <div className="p-5 sm:p-6 border-2 border-brand bg-brand/5 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white flex items-center justify-center text-brand shrink-0">
                          <Truck size={24} strokeWidth={2.5} />
                        </div>
                        <div>
                          <div className="font-barlow text-sm font-bold uppercase tracking-wider">
                            Free Next-Day Delivery
                          </div>
                          <div className="font-barlow text-xs text-gray-500 font-medium">
                            DPD Tracked &amp; Insured
                          </div>
                        </div>
                      </div>
                      <span className="font-bungee text-sm shrink-0">FREE</span>
                    </div>
                    <div className="p-5 sm:p-6 border-2 border-gray-100 flex items-center justify-between opacity-50 cursor-not-allowed">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white flex items-center justify-center text-gray-300 shrink-0">
                          <Clock size={24} strokeWidth={2.5} />
                        </div>
                        <div>
                          <div className="font-barlow text-sm font-bold uppercase tracking-wider text-gray-400">
                            In-Store Pickup
                          </div>
                          <div className="font-barlow text-xs text-gray-300 font-medium">
                            Ready in 2 hours
                          </div>
                        </div>
                      </div>
                      <span className="font-bungee text-sm text-gray-300 shrink-0">FREE</span>
                    </div>
                  </div>

                  {piError && (
                    <p className="font-barlow text-sm text-red-600 bg-red-50 px-4 py-3 border border-red-100">
                      {piError}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => setStep(1)}
                      className="flex-grow sm:flex-none px-8 py-5 border-2 border-black font-bungee text-sm tracking-widest hover:bg-gray-50 transition-all flex items-center justify-center gap-3"
                    >
                      <ArrowLeft size={18} /> BACK
                    </button>
                    <button
                      onClick={proceedToPayment}
                      disabled={piLoading}
                      className="flex-grow bg-black text-white font-bungee text-sm py-5 tracking-widest hover:bg-gray-900 transition-all flex items-center justify-center gap-3 disabled:opacity-60"
                    >
                      {piLoading ? (
                        <>
                          <Loader2 size={18} className="animate-spin" /> PREPARING…
                        </>
                      ) : (
                        <>
                          CONTINUE TO PAYMENT <ArrowRight size={18} />
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ── Step 3: Payment ── */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col gap-6"
                >
                  {clientSecret && stripePromise ? (
                    <Elements
                      stripe={stripePromise}
                      options={{
                        clientSecret,
                        appearance: {
                          theme: 'flat',
                          variables: {
                            colorPrimary: '#8C5E3C',
                            colorBackground: '#F8F8F8',
                            fontFamily: 'var(--font-barlow), sans-serif',
                            borderRadius: '0px',
                          },
                        },
                      }}
                    >
                      <StripePaymentForm
                        orderId={orderId}
                        total={total}
                        onSuccess={() => {
                          clearCart();
                          setOrderComplete(true);
                        }}
                      />
                    </Elements>
                  ) : (
                    // Stripe not configured — dev/demo mode
                    <div className="flex flex-col gap-4">
                      <div className="bg-amber-50 border border-amber-200 p-4 font-barlow text-sm text-amber-700">
                        Payment processing requires Stripe configuration. Set{' '}
                        <code className="font-mono text-xs">STRIPE_SECRET_KEY</code> and{' '}
                        <code className="font-mono text-xs">NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> in{' '}
                        <code className="font-mono text-xs">.env.local</code>.
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => setStep(2)}
                    className="flex items-center gap-2 font-barlow text-xs font-bold text-gray-500 hover:text-black transition-colors"
                  >
                    <ArrowLeft size={16} /> Back to shipping
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8 py-6 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-green-600" />
              <span className="font-barlow text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Secure Checkout
              </span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw size={18} className="text-gray-300" />
              <span className="font-barlow text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                30-Day Returns
              </span>
            </div>
          </div>
        </div>

        {/* Right — order summary */}
        <div className="lg:sticky lg:top-32 h-fit flex flex-col gap-8">
          <div className="bg-white border-2 border-black p-6 sm:p-8 shadow-retro-sm">
            <h2 className="font-bungee text-xl mb-6 sm:mb-8 uppercase border-b border-gray-100 pb-4">
              Order Summary
            </h2>

            <div className="flex flex-col gap-5 mb-8 max-h-[300px] overflow-y-auto no-scrollbar pr-2">
              {items.map((item) => (
                <div key={item.cartId} className="flex gap-4 items-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#F8F8F8] border border-gray-100 relative shrink-0 overflow-hidden">
                    {item.selectedImageUrl ? (
                      <Image
                        src={item.selectedImageUrl}
                        alt={item.model}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center font-cormorant italic text-3xl text-gray-200">
                        {item.brand.charAt(0)}
                      </span>
                    )}
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-black text-brand font-bungee text-[10px] flex items-center justify-center rounded-full border border-brand z-10">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-grow flex flex-col min-w-0">
                    <div className="font-barlow text-[13px] font-bold text-black truncate">
                      {item.model}
                    </div>
                    {item.selectedColorName && (
                      <div className="font-barlow text-[11px] text-brand font-bold">
                        {item.selectedColorName}
                      </div>
                    )}
                    <div className="font-barlow text-[11px] text-gray-400 font-medium truncate">
                      {item.specs}
                    </div>
                  </div>
                  <span className="font-bungee text-sm shrink-0">
                    £{(item.unitPrice * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 pt-6 border-t border-gray-100">
              <div className="flex justify-between items-center text-gray-500 font-barlow text-sm font-medium uppercase tracking-widest">
                <span>Subtotal</span>
                <span>£{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-500 font-barlow text-sm font-medium uppercase tracking-widest">
                <span>Shipping</span>
                <span className="text-green-600 font-bold">FREE</span>
              </div>
              <div className="flex justify-between items-center text-black font-bungee text-xl pt-4 border-t border-black mt-2">
                <span>Total</span>
                <span>£{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-brand p-6 sm:p-8 border-2 border-black shadow-retro-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-black flex items-center justify-center text-brand shrink-0">
                <ShieldCheck size={20} strokeWidth={2.5} />
              </div>
              <h3 className="font-bungee text-sm uppercase leading-tight">
                Price Promise Guarantee
              </h3>
            </div>
            <p className="font-barlow text-xs text-black/70 leading-relaxed font-medium italic">
              &ldquo;We&apos;ve thoroughly tested this device to ensure it performs like new.
              Includes a 12-month warranty for total peace of mind.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
