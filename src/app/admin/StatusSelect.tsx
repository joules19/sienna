"use client";

import React from 'react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface StatusSelectProps {
  id: string;
  endpoint: string;
  current: string;
  options: string[];
  colorMap: Record<string, string>;
}

export function StatusSelect({ id, endpoint, current, options, colorMap }: StatusSelectProps) {
  const [status, setStatus] = React.useState(current);
  const [saving, setSaving] = React.useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value;
    setSaving(true);
    const res = await fetch(`${endpoint}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: next }),
    });
    setSaving(false);
    if (res.ok) { setStatus(next); toast.success('Status updated'); }
    else toast.error('Failed to update status');
  }

  return (
    <select
      value={status}
      onChange={handleChange}
      disabled={saving}
      className={cn(
        "font-barlow text-xs font-bold px-2.5 py-1.5 border-none outline-none cursor-pointer disabled:opacity-60 capitalize",
        colorMap[status] ?? 'bg-gray-100 text-gray-600'
      )}
    >
      {options.map(opt => (
        <option key={opt} value={opt} className="bg-white text-gray-800 capitalize">{opt.replace('_', ' ')}</option>
      ))}
    </select>
  );
}
