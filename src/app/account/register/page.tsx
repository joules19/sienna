"use client";

import React, { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2, Eye, EyeOff, Mail, Lock, User, AlertCircle, CheckCircle2 } from 'lucide-react';
import { getSupabaseBrowser } from '@/lib/supabase-browser';
import { cn } from '@/lib/utils';

const inputCls =
  'w-full bg-[#F8F8F8] border-none pl-11 pr-4 py-4 font-barlow text-sm outline-none focus:ring-2 focus:ring-brand transition-all';

function strengthScore(pw: string): 0 | 1 | 2 | 3 {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s as 0 | 1 | 2 | 3;
}
const strengthLabel = ['Too short', 'Weak', 'Good', 'Strong'];
const strengthColor = ['bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-green-500'];

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') ?? '/account/orders';

  const [fullName, setFullName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPw, setConfirmPw] = React.useState('');
  const [showPw, setShowPw] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState(false);

  const strength = password ? strengthScore(password) : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (password !== confirmPw) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setError('Authentication service unavailable.');
      return;
    }

    setLoading(true);
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName.trim() },
        emailRedirectTo: `${window.location.origin}/auth/confirm?next=${redirectTo}`,
      },
    });
    setLoading(false);

    if (signUpError) {
      if (signUpError.message.includes('already registered')) {
        setError('An account with this email already exists. Try signing in.');
      } else {
        setError(signUpError.message);
      }
      return;
    }

    setSuccess(true);
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-4 text-center py-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle2 size={32} className="text-green-600" />
        </div>
        <h2 className="font-bungee text-xl text-[#1A2B5E] uppercase">Check Your Email</h2>
        <p className="font-barlow text-sm text-gray-600 max-w-sm">
          We sent a confirmation link to <strong>{email}</strong>. Click it to
          activate your account and then sign in.
        </p>
        <Link
          href="/account/login"
          className="bg-[#1A2B5E] text-white font-bungee text-xs px-8 py-3.5 shadow-retro-sm hover:bg-[#142040] transition-all mt-2"
        >
          GO TO SIGN IN
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
          Full Name
        </label>
        <div className="relative">
          <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Jane Smith"
            className={inputCls}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
          Email Address
        </label>
        <div className="relative">
          <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputCls}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
          Password
        </label>
        <div className="relative">
          <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type={showPw ? 'text' : 'password'}
            required
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            className={cn(inputCls, 'pr-12')}
          />
          <button
            type="button"
            onClick={() => setShowPw((s) => !s)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
          >
            {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {password && strength !== null && (
          <div className="flex items-center gap-2 mt-1">
            <div className="flex gap-1 flex-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={cn(
                    'h-1 flex-1 rounded-full transition-all',
                    i < strength ? strengthColor[strength] : 'bg-gray-200'
                  )}
                />
              ))}
            </div>
            <span className="font-barlow text-[10px] font-bold text-gray-500 uppercase tracking-widest w-12">
              {strengthLabel[strength]}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
          Confirm Password
        </label>
        <div className="relative">
          <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type={showPw ? 'text' : 'password'}
            required
            autoComplete="new-password"
            value={confirmPw}
            onChange={(e) => setConfirmPw(e.target.value)}
            placeholder="Repeat password"
            className={cn(
              inputCls,
              confirmPw && password !== confirmPw && 'ring-2 ring-red-300'
            )}
          />
        </div>
        {confirmPw && password !== confirmPw && (
          <p className="font-barlow text-[11px] text-red-500">Passwords do not match</p>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-3 font-barlow text-sm text-red-600 bg-red-50 px-4 py-3 border border-red-100">
          <AlertCircle size={16} className="shrink-0" />
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-brand text-black font-bungee text-sm py-4 tracking-widest hover:bg-brand-hover transition-all disabled:opacity-60 flex items-center justify-center gap-3 shadow-retro-sm mt-2"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" /> CREATING ACCOUNT…
          </>
        ) : (
          'CREATE ACCOUNT →'
        )}
      </button>

      <p className="font-barlow text-[11px] text-gray-400 text-center leading-relaxed">
        By creating an account you agree to our{' '}
        <Link href="/terms" className="underline">
          Terms
        </Link>{' '}
        and{' '}
        <Link href="/privacy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}

export default function RegisterPage() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 bg-[#F5F5F5]">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          {/* <Link href="/">
            <Image
              src="/assets/logo.png"
              alt="The Phone Shop"
              width={160}
              height={24}
              className="h-6 w-auto mx-auto mb-6"
            />
          </Link> */}
          <h1 className="font-bungee text-2xl text-[#1A2B5E] uppercase">Create Account</h1>
          <p className="font-barlow text-sm text-gray-500 mt-1">
            Free to join — takes 30 seconds.
          </p>
        </div>

        <div className="bg-white border-2 border-gray-100 p-8 shadow-retro-sm">
          <Suspense
            fallback={
              <div className="h-52 flex items-center justify-center">
                <Loader2 size={24} className="animate-spin text-gray-300" />
              </div>
            }
          >
            <RegisterForm />
          </Suspense>
        </div>

        <p className="text-center font-barlow text-sm text-gray-500 mt-6">
          Already have an account?{' '}
          <Link href="/account/login" className="font-bold text-[#1A2B5E] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
