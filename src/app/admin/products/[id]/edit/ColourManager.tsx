"use client";

import React from 'react';
import { Trash2, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface ColourRow {
  id: string;
  product_id: number;
  color_hex: string;
  color_name: string;
  price_modifier: number;
  in_stock: boolean;
}

interface ColourManagerProps {
  productId: number;
  initialColors: ColourRow[];
  disabled?: boolean;
}

export function ColourManager({ productId, initialColors, disabled }: ColourManagerProps) {
  const router = useRouter();
  const [colors, setColors] = React.useState<ColourRow[]>(initialColors);
  const [form, setForm] = React.useState({
    color_hex: '#1A1A1A', color_name: '', price_modifier: '0', in_stock: true,
  });

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const t = e.target;
    const val = t.type === 'checkbox' ? t.checked : t.value;
    setForm(f => ({ ...f, [t.name]: val }));
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/colors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId,
        colorHex: form.color_hex,
        colorName: form.color_name,
        priceModifier: parseFloat(form.price_modifier) || 0,
        inStock: form.in_stock,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setColors(prev => [...prev, data]);
      setForm({ color_hex: '#1A1A1A', color_name: '', price_modifier: '0', in_stock: true });
      toast.success('Colour variant added');
      router.refresh();
    } else {
      toast.error('Failed to add colour');
    }
  }

  function handleDelete(id: string) {
    toast('Remove this colour variant?', {
      action: {
        label: 'Remove',
        onClick: async () => {
          const res = await fetch(`/api/admin/colors/${id}`, { method: 'DELETE' });
          if (res.ok) setColors(prev => prev.filter(c => c.id !== id));
          else toast.error('Failed to remove colour');
        },
      },
      cancel: { label: 'Cancel', onClick: () => {} },
      duration: 8000,
    });
  }

  const inputCls = "bg-[#F8F8F8] border-none p-3 font-barlow text-sm outline-none focus:ring-2 focus:ring-brand transition-all w-full";

  return (
    <div className="flex flex-col gap-6">
      {/* Existing colours */}
      {colors.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {colors.map(cv => (
            <div
              key={cv.id}
              className="flex items-center gap-3 bg-[#F8F8F8] border border-gray-100 px-4 py-3 min-w-[160px]"
            >
              <div
                className="w-8 h-8 rounded-full border-2 border-white shadow-sm shrink-0"
                style={{ backgroundColor: cv.color_hex }}
              />
              <div className="flex-1 min-w-0">
                <p className="font-barlow text-sm font-bold text-black truncate">{cv.color_name}</p>
                <p className={cn(
                  "font-bungee text-[10px]",
                  cv.price_modifier === 0 ? "text-gray-400" : cv.price_modifier < 0 ? "text-green-600" : "text-[#1A2B5E]"
                )}>
                  {cv.price_modifier === 0 ? 'No price change' : `${cv.price_modifier > 0 ? '+' : ''}£${cv.price_modifier.toFixed(2)}`}
                </p>
              </div>
              {!disabled && (
                <button
                  onClick={() => handleDelete(cv.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {colors.length === 0 && (
        <p className="font-barlow text-sm text-gray-400 italic">No colour variants yet.</p>
      )}

      {!disabled && (
        <form onSubmit={handleAdd} className="border-2 border-dashed border-gray-200 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <h3 className="font-bungee text-sm text-[#1A2B5E] uppercase sm:col-span-2">Add Colour Variant</h3>

          <div className="flex flex-col gap-1.5">
            <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
              Colour Swatch
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                name="color_hex"
                value={form.color_hex}
                onChange={onChange}
                className="w-12 h-12 cursor-pointer border-none bg-transparent p-0"
              />
              <input
                type="text"
                name="color_hex"
                value={form.color_hex}
                onChange={onChange}
                placeholder="#1A1A1A"
                className={cn(inputCls, 'flex-1 font-mono')}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
              Colour Name *
            </label>
            <input
              required
              type="text"
              name="color_name"
              value={form.color_name}
              onChange={onChange}
              placeholder="e.g. Midnight Black"
              className={inputCls}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
              Price Modifier (£) <span className="normal-case font-normal text-gray-300">0 = no change</span>
            </label>
            <input
              type="number"
              step="0.01"
              name="price_modifier"
              value={form.price_modifier}
              onChange={onChange}
              placeholder="e.g. 50 or -5"
              className={inputCls}
            />
          </div>

          <div className="flex items-center gap-3 self-end pb-1">
            <input
              type="checkbox"
              id="col-stock"
              name="in_stock"
              checked={form.in_stock}
              onChange={onChange}
              className="w-4 h-4 accent-brand"
            />
            <label htmlFor="col-stock" className="font-barlow text-sm font-medium cursor-pointer">
              In stock
            </label>
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="bg-[#1A2B5E] text-white font-bungee text-xs px-6 py-3 shadow-retro-sm hover:bg-[#142040] transition-all flex items-center gap-2"
            >
              <Plus size={14} /> ADD COLOUR
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
