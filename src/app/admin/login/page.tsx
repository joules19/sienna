"use client";

import React, { Suspense } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock, Loader2, Eye, EyeOff } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get('from') ?? '/admin';

  const [password, setPassword] = React.useState('');
  const [show, setShow] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });

    setLoading(false);

    if (res.ok) {
      router.push(from);
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error ?? 'Incorrect password');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
          Password
        </label>
        <div className="relative">
          <input
            type={show ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            placeholder="Enter admin password"
            className="w-full bg-[#F8F8F8] border-none p-4 pr-12 font-barlow text-sm outline-none focus:ring-2 focus:ring-brand transition-all"
          />
          <button
            type="button"
            onClick={() => setShow(s => !s)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {error && (
        <p className="font-barlow text-sm text-red-600 font-medium bg-red-50 px-4 py-3 border border-red-100">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-brand text-black font-bungee text-sm py-4 tracking-widest shadow-retro-md hover:bg-brand-hover transition-all disabled:opacity-60 flex items-center justify-center gap-3 active:translate-x-[2px] active:translate-y-[2px] active:shadow-retro-sm"
      >
        {loading ? <><Loader2 size={18} className="animate-spin" /> SIGNING IN...</> : 'SIGN IN →'}
      </button>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-[#1A2B5E] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <Image
            src="/assets/logo.png"
            alt="The Phone Shop"
            width={180}
            height={26}
            className="h-7 w-auto brightness-0 invert mb-4"
          />
          <p className="font-bungee text-[10px] text-brand/60 tracking-widest uppercase">
            Admin Access
          </p>
        </div>

        {/* Card */}
        <div className="bg-white border-2 border-brand shadow-[8px_8px_0px_#FFC107]">
          <div className="p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-brand flex items-center justify-center">
                <Lock size={20} strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="font-bungee text-lg text-black uppercase">Sign In</h1>
                <p className="font-barlow text-xs text-gray-500 font-medium">Admin panel access only</p>
              </div>
            </div>

            <Suspense fallback={<div className="h-32 flex items-center justify-center"><Loader2 size={24} className="animate-spin text-gray-300" /></div>}>
              <LoginForm />
            </Suspense>
          </div>
        </div>

        <p className="mt-6 text-center font-barlow text-xs text-white/30">
          Set ADMIN_PASSWORD and ADMIN_SECRET in your .env.local
        </p>
      </div>
    </div>
  );
}
