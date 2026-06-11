"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface ProductFormData {
  brand: string;
  model: string;
  specs: string;
  category: string;
  label: string;
  price: string;
  old_price: string;
  in_stock: boolean;
  description: string;
  material: string;
  fit: string;
}

interface ProductFormProps {
  initialData?: Partial<ProductFormData>;
  productId?: number;
  mode: 'new' | 'edit';
}

const CATEGORIES = ['dresses', 'tops', 'bottoms', 'bags', 'accessories'];
const LABELS = ['New In', 'Bestseller', 'Sale', 'Limited'];

export function ProductForm({ initialData, productId, mode }: ProductFormProps) {
  const router = useRouter();
  const [saving, setSaving] = React.useState(false);
  const [form, setForm] = React.useState<ProductFormData>({
    brand: initialData?.brand ?? '',
    model: initialData?.model ?? '',
    specs: initialData?.specs ?? '',
    category: initialData?.category ?? 'dresses',
    label: initialData?.label ?? 'New In',
    price: initialData?.price ?? '',
    old_price: initialData?.old_price ?? '',
    in_stock: initialData?.in_stock ?? true,
    description: initialData?.description ?? '',
    material: initialData?.material ?? '',
    fit: initialData?.fit ?? '',
  });

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const target = e.target;
    const value = target.type === 'checkbox' ? (target as HTMLInputElement).checked : target.value;
    setForm(f => ({ ...f, [target.name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const payload = {
      brand: form.brand,
      model: form.model,
      specs: form.specs,
      category: form.category,
      label: form.label,
      price: parseFloat(form.price),
      old_price: form.old_price ? parseFloat(form.old_price) : null,
      in_stock: form.in_stock,
      description: form.description || null,
      material: form.material || null,
      fit: form.fit || null,
      colors: [],
      sizes: [],
    };

    const url = mode === 'new'
      ? '/api/admin/products'
      : `/api/admin/products/${productId}`;
    const method = mode === 'new' ? 'POST' : 'PUT';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    setSaving(false);

    if (res.ok) {
      const data = await res.json();
      toast.success(mode === 'new' ? 'Product created' : 'Product saved');
      router.push(`/admin/products/${data.id ?? productId}/edit`);
      router.refresh();
    } else {
      const data = await res.json();
      toast.error(`Error: ${data.error}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        <Field label="Brand" required>
          <input
            name="brand"
            value={form.brand}
            onChange={onChange}
            required
            placeholder="e.g. Apple"
            className={inputCls}
          />
        </Field>

        <Field label="Model Name" required>
          <input
            name="model"
            value={form.model}
            onChange={onChange}
            required
            placeholder="e.g. iPhone 14 128GB Midnight"
            className={inputCls}
          />
        </Field>

        <Field label="Specs" className="sm:col-span-2" required>
          <SpecsInput
            value={form.specs}
            onChange={(val) => setForm(f => ({ ...f, specs: val }))}
          />
        </Field>

        <Field label="Category" required>
          <select name="category" value={form.category} onChange={onChange} required className={inputCls}>
            {CATEGORIES.map(c => (
              <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>
        </Field>

        <Field label="Label" required>
          <select name="label" value={form.label} onChange={onChange} required className={inputCls}>
            {LABELS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </Field>

        <Field label="Price (£)" required>
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={onChange}
            required
            placeholder="0.00"
            className={inputCls}
          />
        </Field>

        <Field label="Was / Old Price (£) — optional">
          <input
            name="old_price"
            type="number"
            min="0"
            step="0.01"
            value={form.old_price}
            onChange={onChange}
            placeholder="0.00"
            className={inputCls}
          />
        </Field>

        <Field label="Description — optional" className="sm:col-span-2">
          <textarea
            name="description"
            value={form.description}
            onChange={onChange}
            placeholder="Optional extended description shown on product page"
            rows={3}
            className={cn(inputCls, 'resize-none')}
          />
        </Field>

        <Field label="Material — optional">
          <input
            name="material"
            value={form.material}
            onChange={onChange}
            placeholder="e.g. 100% Silk"
            className={inputCls}
          />
        </Field>

        <Field label="Fit — optional">
          <input
            name="fit"
            value={form.fit}
            onChange={onChange}
            placeholder="e.g. True to size. Model wears a 10."
            className={inputCls}
          />
        </Field>

        <Field label="In Stock" className="sm:col-span-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="in_stock"
              checked={form.in_stock}
              onChange={onChange}
              className="w-5 h-5 accent-brand"
            />
            <span className="font-barlow text-sm font-medium">Product is currently in stock</span>
          </label>
        </Field>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="self-start bg-brand text-black font-bungee text-xs px-8 py-4 shadow-retro-sm hover:bg-brand-hover transition-all disabled:opacity-60 flex items-center gap-3"
      >
        {saving ? <><Loader2 size={16} className="animate-spin" /> SAVING...</> : <><Save size={16} /> SAVE PRODUCT</>}
      </button>
    </form>
  );
}

function Field({
  label, children, required, className,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

// Finds the index where a single space was inserted, comparing old vs new value.
// Returns null if the diff is not exactly one space insertion.
function findSpaceInsertPos(oldVal: string, newVal: string): number | null {
  if (newVal.length !== oldVal.length + 1) return null;
  for (let i = 0; i <= oldVal.length; i++) {
    if (newVal[i] !== oldVal[i]) {
      return newVal[i] === ' ' ? i : null;
    }
  }
  return null;
}

function SpecsInput({ value, onChange }: { value: string; onChange: (val: string) => void }) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const pickerRef = React.useRef<HTMLDivElement>(null);
  const [showPicker, setShowPicker] = React.useState(false);
  const pendingPosRef = React.useRef(0);

  // Always-fresh ref so the dismiss handlers always close over the latest value.
  const insertCharRef = React.useRef((_char: string) => {});
  insertCharRef.current = (char: string) => {
    const pos = pendingPosRef.current;
    const newVal = value.slice(0, pos) + char + value.slice(pos);
    onChange(newVal);
    setShowPicker(false);
    requestAnimationFrame(() => {
      if (inputRef.current) {
        const end = pos + char.length;
        inputRef.current.setSelectionRange(end, end);
        inputRef.current.focus();
      }
    });
  };

  // Dismiss on click/touch outside the picker.
  React.useEffect(() => {
    if (!showPicker) return;
    function onOutside(e: MouseEvent | TouchEvent) {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        insertCharRef.current(' ');
      }
    }
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('touchstart', onOutside);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('touchstart', onOutside);
    };
  }, [showPicker]);

  // Desktop / iOS: keydown fires reliably — intercept space before it's inserted.
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (showPicker) {
      e.preventDefault();
      if (e.key === 'Escape') insertCharRef.current(' ');
      if (e.key === 'Enter') insertCharRef.current(' · ');
      return;
    }
    if (e.key === ' ') {
      e.preventDefault();
      pendingPosRef.current = inputRef.current?.selectionStart ?? value.length;
      setShowPicker(true);
    }
  }

  // Android: keydown sends key:'Unidentified', so space slips through into onChange.
  // Detect it here, strip it back out, then show the picker.
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newVal = e.target.value;
    if (!showPicker) {
      const pos = findSpaceInsertPos(value, newVal);
      if (pos !== null) {
        const withoutSpace = newVal.slice(0, pos) + newVal.slice(pos + 1);
        onChange(withoutSpace);
        pendingPosRef.current = pos;
        setShowPicker(true);
        return;
      }
    }
    onChange(newVal);
  }

  return (
    <div className="relative">
      <input
        ref={inputRef}
        name="specs"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        required
        placeholder="e.g. 128GB · Midnight · Unlocked · Excellent"
        className={inputCls}
      />
      {showPicker && (
        <div
          ref={pickerRef}
          className="absolute top-full left-0 mt-1 z-20 flex items-center gap-1.5 bg-white border-2 border-black shadow-[3px_3px_0_black] px-2 py-1.5"
        >
          <span className="font-barlow text-[10px] text-gray-400 uppercase tracking-wider pr-1">Insert:</span>
          <button
            type="button"
            onClick={() => insertCharRef.current(' · ')}
            className="font-barlow text-sm font-bold px-3 py-1 bg-brand hover:bg-brand-hover text-black border border-black transition-colors"
          >
            ·
          </button>
          <button
            type="button"
            onClick={() => insertCharRef.current(' / ')}
            className="font-barlow text-sm font-bold px-3 py-1 bg-gray-100 hover:bg-gray-200 text-black border border-black transition-colors"
          >
            /
          </button>
          <button
            type="button"
            onClick={() => insertCharRef.current(' ')}
            className="font-barlow text-[10px] font-bold px-2 py-1 text-gray-400 hover:text-gray-700 uppercase tracking-wider"
          >
            space
          </button>
        </div>
      )}
    </div>
  );
}

const inputCls =
  "bg-[#F8F8F8] border-none p-3.5 font-barlow text-sm outline-none focus:ring-2 focus:ring-brand transition-all w-full";
