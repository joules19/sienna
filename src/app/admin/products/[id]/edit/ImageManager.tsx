"use client";

import React from 'react';
import Image from 'next/image';
import { Trash2, Plus, Star, Upload, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface ImgRow {
  id: string;
  product_id: number;
  url: string;
  alt: string;
  sort_order: number;
  price_modifier: number;
  is_primary: boolean;
}

interface ImageManagerProps {
  productId: number;
  initialImages: ImgRow[];
  disabled?: boolean;
}

export function ImageManager({ productId, initialImages, disabled }: ImageManagerProps) {
  const router = useRouter();
  const [images, setImages] = React.useState<ImgRow[]>(initialImages);
  const [uploading, setUploading] = React.useState(false);
  const [addingUrl, setAddingUrl] = React.useState(false);

  // Form for adding by URL (no file upload needed when URL is already known)
  const [newImg, setNewImg] = React.useState({
    url: '', alt: '', price_modifier: '0', is_primary: false,
  });

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    fd.append('productId', String(productId));
    const uploadRes = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    if (!uploadRes.ok) {
      toast.error('Upload failed');
      setUploading(false);
      return;
    }
    const { url } = await uploadRes.json();
    setNewImg(n => ({ ...n, url }));
    setAddingUrl(true);
    setUploading(false);
    // Reset file input
    e.target.value = '';
  }

  async function handleAddImage(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/images', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId,
        url: newImg.url,
        alt: newImg.alt,
        priceModifier: parseFloat(newImg.price_modifier) || 0,
        isPrimary: newImg.is_primary,
        sortOrder: images.length,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setImages(prev => [...prev, data]);
      setNewImg({ url: '', alt: '', price_modifier: '0', is_primary: false });
      setAddingUrl(false);
      toast.success('Image added');
      router.refresh();
    } else {
      toast.error('Failed to add image');
    }
  }

  function handleDelete(id: string) {
    toast('Remove this image?', {
      action: {
        label: 'Remove',
        onClick: async () => {
          const res = await fetch(`/api/admin/images/${id}`, { method: 'DELETE' });
          if (res.ok) setImages(prev => prev.filter(img => img.id !== id));
          else toast.error('Failed to remove image');
        },
      },
      cancel: { label: 'Cancel', onClick: () => {} },
      duration: 8000,
    });
  }

  async function handleSetPrimary(id: string) {
    const res = await fetch(`/api/admin/images/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isPrimary: true, alt: images.find(i => i.id === id)?.alt, priceModifier: images.find(i => i.id === id)?.price_modifier }),
    });
    if (res.ok) {
      setImages(prev => prev.map(img => ({ ...img, is_primary: img.id === id })));
    }
  }

  const inputCls = "bg-[#F8F8F8] border-none p-3 font-barlow text-sm outline-none focus:ring-2 focus:ring-brand transition-all w-full";

  return (
    <div className="flex flex-col gap-6">
      {/* Existing images */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map(img => (
            <div key={img.id} className={cn(
              "border-2 flex flex-col overflow-hidden group",
              img.is_primary ? "border-brand" : "border-gray-100"
            )}>
              <div className="aspect-square bg-[#F8F8F8] flex items-center justify-center relative overflow-hidden">
                {img.url ? (
                  <Image src={img.url} alt={img.alt} fill className="object-contain p-2" />
                ) : (
                  <div className="text-gray-300 text-xs font-barlow text-center p-4">No image</div>
                )}
                {img.is_primary && (
                  <div className="absolute top-2 left-2 bg-brand font-bungee text-[8px] px-1.5 py-0.5 text-black tracking-widest">
                    PRIMARY
                  </div>
                )}
              </div>
              <div className="p-3 flex flex-col gap-2">
                <p className="font-barlow text-xs font-medium text-gray-700 truncate">{img.alt || 'Untitled'}</p>
                {img.price_modifier !== 0 && (
                  <p className={cn(
                    "font-bungee text-xs",
                    img.price_modifier < 0 ? "text-green-600" : "text-[#1A2B5E]"
                  )}>
                    {img.price_modifier > 0 ? '+' : ''}£{img.price_modifier.toFixed(2)}
                  </p>
                )}
                {!disabled && (
                  <div className="flex gap-2 mt-1">
                    {!img.is_primary && (
                      <button
                        onClick={() => handleSetPrimary(img.id)}
                        title="Set as primary"
                        className="text-gray-400 hover:text-brand transition-colors"
                      >
                        <Star size={14} />
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(img.id)}
                      title="Delete"
                      className="text-gray-400 hover:text-red-500 transition-colors ml-auto"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {!disabled && (
        <div className="border-2 border-dashed border-gray-200 p-6 flex flex-col gap-5">
          <h3 className="font-bungee text-sm text-[#1A2B5E] uppercase">Add Image</h3>

          {/* File upload */}
          <div>
            <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400 block mb-2">
              Upload file to Supabase Storage
            </label>
            <label className={cn(
              "cursor-pointer flex items-center gap-3 px-5 py-3 border-2 border-dashed border-gray-200 hover:border-brand transition-colors font-barlow text-sm text-gray-500 hover:text-[#1A2B5E] w-fit",
              uploading && "opacity-60 pointer-events-none"
            )}>
              {uploading ? <><Loader2 size={16} className="animate-spin" /> Uploading...</> : <><Upload size={16} /> Choose image file</>}
              <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} disabled={uploading} />
            </label>
          </div>

          {/* Manual URL entry */}
          <button
            type="button"
            onClick={() => setAddingUrl(v => !v)}
            className="font-barlow text-xs text-[#1A2B5E] hover:underline font-bold uppercase tracking-widest w-fit"
          >
            {addingUrl ? '− Cancel' : '+ Add by URL'}
          </button>

          {addingUrl && (
            <form onSubmit={handleAddImage} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Image URL *</label>
                <input
                  required
                  value={newImg.url}
                  onChange={e => setNewImg(n => ({ ...n, url: e.target.value }))}
                  placeholder="https://...supabase.co/storage/v1/object/public/products/..."
                  className={inputCls}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Alt / Label *</label>
                <input
                  required
                  value={newImg.alt}
                  onChange={e => setNewImg(n => ({ ...n, alt: e.target.value }))}
                  placeholder="e.g. Charger Head Only"
                  className={inputCls}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">
                  Price Modifier (£)
                  <span className="ml-1 normal-case font-normal text-gray-300">0 = no change</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={newImg.price_modifier}
                  onChange={e => setNewImg(n => ({ ...n, price_modifier: e.target.value }))}
                  placeholder="e.g. -5 or 10"
                  className={inputCls}
                />
              </div>
              <div className="flex items-center gap-3 sm:col-span-2">
                <input
                  type="checkbox"
                  id="img-primary"
                  checked={newImg.is_primary}
                  onChange={e => setNewImg(n => ({ ...n, is_primary: e.target.checked }))}
                  className="w-4 h-4 accent-brand"
                />
                <label htmlFor="img-primary" className="font-barlow text-sm font-medium cursor-pointer">
                  Set as primary image
                </label>
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="bg-[#1A2B5E] text-white font-bungee text-xs px-6 py-3 shadow-retro-sm hover:bg-[#142040] transition-all flex items-center gap-2"
                >
                  <Plus size={14} /> ADD IMAGE
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
