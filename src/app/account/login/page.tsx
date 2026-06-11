"use client";

import React, { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2, Eye, EyeOff, Mail, Lock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { getSupabaseBrowser } from '@/lib/supabase-browser';
import { cn } from '@/lib/utils';

const inputCls =
  'w-full bg-[#F8F8F8] border-none pl-11 pr-4 py-4 font-barlow text-sm outline-none focus:ring-2 focus:ring-brand transition-all';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') ?? '/account/orders';
  const errorParam = searchParams.get('error');

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPw, setShowPw] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(
    errorParam === 'confirmation_failed'
      ? 'Email confirmation failed. Please request a new link.'
      : ''
  );
  const [forgotSent, setForgotSent] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setError('Authentication service unavailable. Check Supabase environment variables.');
      setLoading(false);
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (signInError) {
      if (signInError.message.includes('Invalid login credentials')) {
        setError('Incorrect email or password.');
      } else if (signInError.message.includes('Email not confirmed')) {
        setError('Please verify your email first. Check your inbox.');
      } else {
        setError(signInError.message);
      }
      return;
    }

    router.push(redirectTo);
    router.refresh();
  }

  async function handleForgotPassword() {
    if (!email) {
      setError('Enter your email address above, then click Forgot password.');
      return;
    }
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    setLoading(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/confirm?type=recovery`,
    });
    setLoading(false);
    if (resetError) setError(resetError.message);
    else setForgotSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
        <div className="flex items-center justify-between">
          <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
            Password
          </label>
          <button
            type="button"
            onClick={handleForgotPassword}
            disabled={loading}
            className="font-barlow text-[11px] text-[#1A2B5E] hover:underline font-bold disabled:opacity-50"
          >
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type={showPw ? 'text' : 'password'}
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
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
      </div>

      {forgotSent && (
        <div className="flex items-center gap-3 font-barlow text-sm text-green-700 bg-green-50 px-4 py-3 border border-green-100">
          <CheckCircle2 size={16} className="shrink-0" />
          Password reset email sent — check your inbox.
        </div>
      )}

      {error && (
        <div className="flex items-center gap-3 font-barlow text-sm text-red-600 bg-red-50 px-4 py-3 border border-red-100">
          <AlertCircle size={16} className="shrink-0" />
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#1A2B5E] text-white font-bungee text-sm py-4 tracking-widest hover:bg-[#142040] transition-all disabled:opacity-60 flex items-center justify-center gap-3 shadow-retro-sm mt-2"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" /> SIGNING IN…
          </>
        ) : (
          'SIGN IN →'
        )}
      </button>
    </form>
  );
}

export default function LoginPage() {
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
          <h1 className="font-bungee text-2xl text-[#1A2B5E] uppercase">Sign In</h1>
          <p className="font-barlow text-sm text-gray-500 mt-1">
            Welcome back to The Phone Shop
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
            <LoginForm />
          </Suspense>
        </div>

        <div className="flex flex-col items-center gap-3 mt-6 text-center">
          <p className="font-barlow text-sm text-gray-500">
            Don&apos;t have an account?{' '}
            <Link href="/account/register" className="font-bold text-[#1A2B5E] hover:underline">
              Create one free
            </Link>
          </p>
          <p className="font-barlow text-xs text-gray-400">
            Or{' '}
            <Link href="/checkout" className="font-bold text-[#1A2B5E] hover:underline">
              continue as guest
            </Link>{' '}
            — no account needed.
          </p>
        </div>
      </div>
    </div>
  );
}
