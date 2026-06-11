"use client";

import React from 'react';
import { Loader2, Save, CheckCircle2 } from 'lucide-react';
import { getSupabaseBrowser } from '@/lib/supabase-browser';
import Link from 'next/link';

const inputCls =
  'bg-[#F8F8F8] border-none p-3.5 font-barlow text-sm outline-none focus:ring-2 focus:ring-brand transition-all w-full';

interface Props {
  userId: string;
  email: string;
  initialData: {
    fullName: string;
    phone: string;
    addressLine1: string;
    city: string;
    postcode: string;
  };
}

export function ProfileForm({ userId, email, initialData }: Props) {
  const [form, setForm] = React.useState(initialData);
  const [saving, setSaving] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [error, setError] = React.useState('');

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setSaved(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');

    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setError('Service unavailable');
      setSaving(false);
      return;
    }

    const { error: upsertErr } = await supabase.from('profiles').upsert({
      id: userId,
      full_name: form.fullName.trim() || null,
      phone: form.phone.trim() || null,
      address_line1: form.addressLine1.trim() || null,
      city: form.city.trim() || null,
      postcode: form.postcode.trim().toUpperCase() || null,
      updated_at: new Date().toISOString(),
    });

    setSaving(false);
    if (upsertErr) setError(upsertErr.message);
    else setSaved(true);
  }

  const fields: { name: keyof typeof form; label: string; placeholder: string; type?: string }[] = [
    { name: 'fullName', label: 'Full Name', placeholder: 'Jane Smith' },
    { name: 'phone', label: 'Phone', placeholder: '+44 7700 900000', type: 'tel' },
    { name: 'addressLine1', label: 'Default Address', placeholder: '123 High Street' },
    { name: 'city', label: 'City', placeholder: 'London' },
    { name: 'postcode', label: 'Postcode', placeholder: 'SW1A 1AA' },
  ];

  return (
    <form onSubmit={handleSubmit} className="bg-white border-2 border-gray-100 p-6 sm:p-8 flex flex-col gap-6 shadow-retro-sm">
      <div className="flex flex-col gap-1.5">
        <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Email Address</label>
        <input type="email" value={email} disabled className={`${inputCls} opacity-50 cursor-not-allowed`} />
        <p className="font-barlow text-[10px] text-gray-400">Email cannot be changed here.</p>
      </div>

      {fields.map((f) => (
        <div key={f.name} className="flex flex-col gap-1.5">
          <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">{f.label}</label>
          <input
            type={f.type ?? 'text'}
            name={f.name}
            value={form[f.name]}
            onChange={onChange}
            placeholder={f.placeholder}
            className={inputCls}
          />
        </div>
      ))}

      {error && (
        <p className="font-barlow text-sm text-red-600 bg-red-50 px-4 py-3 border border-red-100">{error}</p>
      )}

      {saved && (
        <div className="flex items-center gap-2 font-barlow text-sm text-green-700 bg-green-50 px-4 py-3 border border-green-100">
          <CheckCircle2 size={16} /> Profile saved.
        </div>
      )}

      <div className="flex items-center gap-4 pt-2 border-t border-gray-100">
        <button
          type="submit"
          disabled={saving}
          className="bg-[#8C5E3C] text-white font-bungee text-xs px-8 py-4 shadow-retro-sm hover:bg-[#7A4F30] transition-all disabled:opacity-60 flex items-center gap-2"
        >
          {saving ? <><Loader2 size={14} className="animate-spin" /> SAVING…</> : <><Save size={14} /> SAVE PROFILE</>}
        </button>
        <Link href="/account/orders" className="font-barlow text-xs font-bold text-[#8C5E3C] hover:underline uppercase tracking-widest">
          ← My Orders
        </Link>
      </div>
    </form>
  );
}
