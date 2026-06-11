"use client";

import React from 'react';
import { Star, CheckCircle2, Loader2, AlertCircle, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/components/auth/AuthProvider';
import type { Review, ReviewStats } from '@/lib/types';

// ── Star display helpers ──────────────────────────────────────

function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= Math.round(rating) ? 'fill-brand text-brand' : 'fill-gray-200 text-gray-200'
          }
        />
      ))}
    </div>
  );
}

function ClickableStars({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hover, setHover] = React.useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i)}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
          className="focus:outline-none"
          aria-label={`Rate ${i} star${i !== 1 ? 's' : ''}`}
        >
          <Star
            size={28}
            className={cn(
              'transition-colors',
              (hover || value) >= i
                ? 'fill-brand text-brand'
                : 'fill-gray-200 text-gray-200 hover:fill-brand/40 hover:text-brand/40'
            )}
          />
        </button>
      ))}
    </div>
  );
}

// ── Review card ───────────────────────────────────────────────

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="border-b border-gray-100 py-6 last:border-none flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#8C5E3C] rounded-full flex items-center justify-center text-white font-bungee text-sm">
            {review.reviewerName.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-barlow text-sm font-bold text-black">
                {review.reviewerName}
              </span>
              {review.isVerifiedPurchase && (
                <span className="flex items-center gap-1 font-barlow text-[10px] font-bold text-green-700 bg-green-50 px-2 py-0.5 uppercase tracking-wide">
                  <CheckCircle2 size={10} /> Verified Purchase
                </span>
              )}
            </div>
            <span className="font-barlow text-xs text-gray-400">
              {new Date(review.createdAt).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </div>
        </div>
        <Stars rating={review.rating} size={14} />
      </div>

      {review.title && (
        <p className="font-barlow text-sm font-bold text-black">{review.title}</p>
      )}
      <p className="font-barlow text-sm text-gray-600 leading-relaxed">{review.body}</p>
    </div>
  );
}

// ── Aggregate stats bar ───────────────────────────────────────

function RatingBar({ stars, count, total }: { stars: number; count: number; total: number }) {
  const pct = total > 0 ? (count / total) * 100 : 0;
  return (
    <div className="flex items-center gap-3">
      <span className="font-barlow text-xs font-bold text-gray-500 w-4 text-right">{stars}</span>
      <Star size={11} className="fill-brand text-brand shrink-0" />
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-brand rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="font-barlow text-xs text-gray-400 w-6 text-right">{count}</span>
    </div>
  );
}

// ── Review submission form ────────────────────────────────────

interface FormState {
  rating: number;
  title: string;
  body: string;
  reviewerName: string;
  reviewerEmail: string;
}

function ReviewForm({
  productId,
  onSubmitted,
}: {
  productId: number;
  onSubmitted: (r: Review) => void;
}) {
  const { user } = useAuth();
  const [form, setForm] = React.useState<FormState>({
    rating: 0,
    title: '',
    body: '',
    reviewerName: user?.user_metadata?.full_name ?? '',
    reviewerEmail: user?.email ?? '',
  });
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState('');

  // Pre-fill name/email when user logs in after opening the form
  React.useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        reviewerName: f.reviewerName || user.user_metadata?.full_name || '',
        reviewerEmail: f.reviewerEmail || user.email || '',
      }));
    }
  }, [user]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (form.rating === 0) {
      setError('Please select a star rating.');
      return;
    }

    setSubmitting(true);

    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId,
        rating: form.rating,
        title: form.title || null,
        body: form.body,
        reviewerName: form.reviewerName,
        reviewerEmail: form.reviewerEmail || null,
      }),
    });

    setSubmitting(false);

    if (res.status === 409) {
      setError('You have already reviewed this product.');
      return;
    }
    if (!res.ok) {
      const d = await res.json();
      setError(d.error ?? 'Failed to submit review.');
      return;
    }

    const data = await res.json();
    onSubmitted({
      id: data.id,
      productId: data.product_id,
      userId: data.user_id,
      reviewerName: data.reviewer_name,
      reviewerEmail: data.reviewer_email,
      rating: data.rating,
      title: data.title,
      body: data.body,
      isVerifiedPurchase: data.is_verified_purchase,
      isApproved: data.is_approved,
      createdAt: data.created_at,
    });

    setForm({ rating: 0, title: '', body: '', reviewerName: user?.user_metadata?.full_name ?? '', reviewerEmail: user?.email ?? '' });
  }

  const inputCls =
    'bg-[#F8F8F8] border-none p-3.5 font-barlow text-sm outline-none focus:ring-2 focus:ring-brand transition-all w-full';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
          Your Rating *
        </label>
        <ClickableStars
          value={form.rating}
          onChange={(v) => setForm((f) => ({ ...f, rating: v }))}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
            Your Name *
          </label>
          <input
            required
            type="text"
            value={form.reviewerName}
            onChange={(e) => setForm((f) => ({ ...f, reviewerName: e.target.value }))}
            placeholder="Jane Smith"
            className={inputCls}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
            Email <span className="normal-case font-normal text-gray-300">(optional)</span>
          </label>
          <input
            type="email"
            value={form.reviewerEmail}
            onChange={(e) => setForm((f) => ({ ...f, reviewerEmail: e.target.value }))}
            placeholder="for verification only"
            className={inputCls}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
          Review Title
        </label>
        <input
          type="text"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          placeholder="Summarise your experience (optional)"
          maxLength={120}
          className={inputCls}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
          Review *
        </label>
        <textarea
          required
          rows={4}
          value={form.body}
          onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
          placeholder="Tell us about the product. Minimum 10 characters."
          minLength={10}
          maxLength={2000}
          className={cn(inputCls, 'resize-none')}
        />
        <p className="font-barlow text-[10px] text-gray-400 self-end">
          {form.body.length}/2000
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 font-barlow text-sm text-red-600 bg-red-50 px-4 py-3 border border-red-100">
          <AlertCircle size={14} className="shrink-0" />
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="self-start bg-[#8C5E3C] text-white font-bungee text-xs px-8 py-4 shadow-retro-sm hover:bg-[#7A4F30] transition-all disabled:opacity-60 flex items-center gap-2"
      >
        {submitting ? (
          <>
            <Loader2 size={14} className="animate-spin" /> SUBMITTING…
          </>
        ) : (
          'SUBMIT REVIEW'
        )}
      </button>
    </form>
  );
}

// ── Main exported component ───────────────────────────────────

interface Props {
  productId: number;
  initialReviews: Review[];
  initialStats: ReviewStats;
}

export function ReviewSection({ productId, initialReviews, initialStats }: Props) {
  const [reviews, setReviews] = React.useState<Review[]>(initialReviews);
  const [stats, setStats] = React.useState<ReviewStats>(initialStats);
  const [showForm, setShowForm] = React.useState(false);
  const [showAll, setShowAll] = React.useState(false);

  const visible = showAll ? reviews : reviews.slice(0, 4);

  function handleNewReview(r: Review) {
    setReviews((prev) => [r, ...prev]);
    setStats((s) => {
      const newCount = s.count + 1;
      const newAvg = Math.round(((s.average * s.count + r.rating) / newCount) * 10) / 10;
      return {
        count: newCount,
        average: newAvg,
        distribution: {
          ...s.distribution,
          [r.rating]: (s.distribution[r.rating] ?? 0) + 1,
        },
      };
    });
    setShowForm(false);
  }

  return (
    <section className="w-full">
      <div className="border-t-2 border-gray-100 pt-12">
        <div className="flex items-start justify-between gap-4 flex-wrap mb-8">
          <div>
            <h2 className="font-bungee text-2xl sm:text-3xl text-black uppercase">
              Reviews
            </h2>
            {stats.count > 0 && (
              <div className="flex items-center gap-3 mt-2">
                <Stars rating={stats.average} />
                <span className="font-bungee text-xl text-[#8C5E3C]">
                  {stats.average.toFixed(1)}
                </span>
                <span className="font-barlow text-sm text-gray-400 font-medium">
                  ({stats.count} review{stats.count !== 1 ? 's' : ''})
                </span>
              </div>
            )}
          </div>
          <button
            onClick={() => setShowForm((v) => !v)}
            className="bg-brand text-black font-bungee text-xs px-6 py-3 shadow-retro-sm hover:bg-brand-hover transition-all shrink-0"
          >
            {showForm ? 'CANCEL' : 'WRITE A REVIEW'}
          </button>
        </div>

        {/* Aggregate distribution */}
        {stats.count > 0 && (
          <div className="bg-[#F8F8F8] p-5 sm:p-6 mb-8 flex flex-col sm:flex-row gap-6 sm:items-center">
            <div className="text-center shrink-0">
              <p className="font-bungee text-5xl text-[#8C5E3C]">{stats.average.toFixed(1)}</p>
              <Stars rating={stats.average} size={14} />
              <p className="font-barlow text-xs text-gray-400 mt-1">{stats.count} reviews</p>
            </div>
            <div className="flex-1 flex flex-col gap-2">
              {[5, 4, 3, 2, 1].map((s) => (
                <RatingBar
                  key={s}
                  stars={s}
                  count={stats.distribution[s] ?? 0}
                  total={stats.count}
                />
              ))}
            </div>
          </div>
        )}

        {/* Review form */}
        {showForm && (
          <div className="bg-white border-2 border-gray-100 p-6 sm:p-8 mb-8">
            <h3 className="font-bungee text-sm text-[#8C5E3C] uppercase mb-6">
              Write a Review
            </h3>
            <ReviewForm productId={productId} onSubmitted={handleNewReview} />
          </div>
        )}

        {/* Review list */}
        {reviews.length === 0 && !showForm ? (
          <div className="text-center py-12">
            <p className="font-barlow text-sm text-gray-400 mb-4">
              No reviews yet — be the first!
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="font-barlow text-sm font-bold text-[#8C5E3C] hover:underline"
            >
              Write a review →
            </button>
          </div>
        ) : (
          <div className="flex flex-col">
            {visible.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        )}

        {reviews.length > 4 && !showAll && (
          <button
            onClick={() => setShowAll(true)}
            className="mt-4 flex items-center gap-2 font-barlow text-sm font-bold text-[#8C5E3C] hover:underline"
          >
            Show all {reviews.length} reviews <ChevronDown size={16} />
          </button>
        )}
      </div>
    </section>
  );
}
