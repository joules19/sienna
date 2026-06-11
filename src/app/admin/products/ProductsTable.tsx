"use client";

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Edit, CheckCircle, XCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TableLoader } from '@/components/ui/TableLoader';
import { DeleteProductButton } from './DeleteProductButton';

type ProductRow = {
  id: number;
  brand: string;
  model: string;
  category: string;
  label: string;
  price: number;
  in_stock?: boolean;
  inStock?: boolean;
};

const PER_PAGE_OPTIONS = [10, 20, 50] as const;

const LABEL_STYLES: Record<string, string> = {
  'New In':     'bg-black text-cream',
  'Bestseller': 'bg-brand text-black',
  'Sale':       'bg-red-500 text-white',
  'Limited':    'bg-gray-700 text-white',
};

function pageNumbers(current: number, total: number): (number | '…')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | '…')[] = [1];
  if (current > 3) pages.push('…');
  const lo = Math.max(2, current - 1);
  const hi = Math.min(total - 1, current + 1);
  for (let i = lo; i <= hi; i++) pages.push(i);
  if (current < total - 2) pages.push('…');
  pages.push(total);
  return pages;
}

export function ProductsTable({ products, noDb }: { products: ProductRow[]; noDb: boolean }) {
  const router = useRouter();
  const [refreshing, startTransition] = React.useTransition();
  const [perPage, setPerPage] = React.useState<typeof PER_PAGE_OPTIONS[number]>(20);
  const [page, setPage] = React.useState(1);

  function refresh() {
    startTransition(() => router.refresh());
  }

  const totalPages = Math.max(1, Math.ceil(products.length / perPage));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * perPage;
  const slice = products.slice(start, start + perPage);

  function changePerPage(n: typeof PER_PAGE_OPTIONS[number]) {
    setPerPage(n);
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <span className="font-barlow text-xs text-gray-400">
          Showing <strong className="text-gray-700">{start + 1}–{Math.min(start + perPage, products.length)}</strong> of <strong className="text-gray-700">{products.length}</strong> products
        </span>
        <div className="flex items-center gap-2">
          <span className="font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Show</span>
          {PER_PAGE_OPTIONS.map(n => (
            <button
              key={n}
              onClick={() => changePerPage(n)}
              className={cn(
                'font-barlow text-xs font-bold px-3 py-1.5 border transition-colors',
                perPage === n
                  ? 'border-brand bg-brand text-black'
                  : 'border-gray-200 text-gray-500 hover:border-brand hover:text-brand'
              )}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border-2 border-gray-100 overflow-x-auto relative">
        {refreshing && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px] z-10">
            <TableLoader label="Updating..." />
          </div>
        )}
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b-2 border-gray-100 bg-[#F8F8F8]">
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">ID</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Product</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Category</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Label</th>
              <th className="text-right px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Price</th>
              <th className="text-center px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Stock</th>
              <th className="text-right px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((p) => (
              <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4 font-barlow text-xs text-gray-400 font-mono">{p.id}</td>
                <td className="px-5 py-4">
                  <div className="font-barlow text-sm font-bold text-black leading-snug">{p.model}</div>
                  <div className="font-barlow text-xs text-brand">{p.brand}</div>
                </td>
                <td className="px-5 py-4">
                  <span className="font-barlow text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1 capitalize">
                    {p.category}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span className={cn('font-bungee text-[9px] px-2 py-1 tracking-wider uppercase', LABEL_STYLES[p.label] ?? 'bg-gray-100 text-gray-600')}>
                    {p.label}
                  </span>
                </td>
                <td className="px-5 py-4 text-right font-bungee text-sm text-black">
                  £{Number(p.price).toFixed(2)}
                </td>
                <td className="px-5 py-4 text-center">
                  {p.in_stock ?? p.inStock ? (
                    <CheckCircle size={18} className="text-green-500 mx-auto" />
                  ) : (
                    <XCircle size={18} className="text-red-400 mx-auto" />
                  )}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2 justify-end">
                    <Link
                      href={`/admin/products/${p.id}/edit`}
                      className="p-2 text-gray-400 hover:text-brand hover:bg-brand/10 transition-colors"
                      title="Edit"
                    >
                      <Edit size={16} />
                    </Link>
                    {!noDb && <DeleteProductButton id={p.id} onSuccess={refresh} />}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <div className="py-20 flex flex-col items-center gap-4 text-center">
            <p className="font-cormorant italic text-2xl text-gray-300">No products yet</p>
            <Link href="/admin/products/new" className="bg-brand text-black font-bungee text-xs px-6 py-3.5 shadow-retro-sm">
              ADD FIRST PRODUCT
            </Link>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-1.5">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={safePage === 1}
            className="p-2 border border-gray-200 text-gray-500 hover:border-brand hover:text-brand disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft size={14} />
          </button>

          {pageNumbers(safePage, totalPages).map((n, i) =>
            n === '…' ? (
              <span key={`ellipsis-${i}`} className="font-barlow text-xs text-gray-400 px-1">…</span>
            ) : (
              <button
                key={n}
                onClick={() => setPage(n)}
                className={cn(
                  'min-w-[32px] h-8 font-barlow text-xs font-bold border transition-colors',
                  n === safePage
                    ? 'border-brand bg-brand text-black'
                    : 'border-gray-200 text-gray-600 hover:border-brand hover:text-brand'
                )}
              >
                {n}
              </button>
            )
          )}

          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
            className="p-2 border border-gray-200 text-gray-500 hover:border-brand hover:text-brand disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
