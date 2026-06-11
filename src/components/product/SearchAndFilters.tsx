"use client";

import React from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Filter, SortAsc, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CategoryMeta } from '@/lib/types';

interface SearchAndFiltersProps {
  meta: CategoryMeta;
}

export function SearchAndFilters({ meta }: SearchAndFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const currentSub = searchParams.get('sub') || meta.subs[0];
  const currentSort = searchParams.get('sort') || 'featured';

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === 'all' || value === meta.subs[0]) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="sticky top-[78px] md:top-[148px] z-40 bg-white border-b border-gray-100 px-4 md:px-6 py-3 md:py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-6">
        {/* Sub-categories */}
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar pb-2 md:pb-0">
          {meta.subs.map((sub) => (
            <button 
              key={sub} 
              onClick={() => updateFilters('sub', sub)}
              className={cn(
                "font-barlow text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all border-b-2 py-1",
                currentSub === sub ? "text-black border-brand" : "text-gray-400 border-transparent hover:text-black"
              )}
            >
              {sub}
            </button>
          ))}
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="relative group">
            <select 
              value={currentSort}
              onChange={(e) => updateFilters('sort', e.target.value)}
              className="appearance-none bg-white border border-gray-200 px-10 py-2.5 font-barlow text-[11px] font-extrabold uppercase tracking-widest hover:border-black transition-all outline-none cursor-pointer pr-12"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Best Rating</option>
            </select>
            <SortAsc size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-black pointer-events-none" />
            <ChevronDown size={12} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          <button className="flex items-center gap-2 font-barlow text-[11px] font-extrabold uppercase tracking-widest border border-gray-200 px-6 py-2.5 hover:border-black transition-all">
            <Filter size={14} />
            Filters
          </button>
        </div>
      </div>

      {/* Active Filters Display */}
      {searchParams.toString() && (
        <div className="max-w-7xl mx-auto mt-4 flex items-center gap-2 flex-wrap">
          {Array.from(searchParams.entries()).map(([key, value]) => (
            <button 
              key={`${key}-${value}`}
              onClick={() => {
                const p = new URLSearchParams(searchParams.toString());
                p.delete(key);
                router.push(`${pathname}?${p.toString()}`);
              }}
              className="bg-gray-100 px-3 py-1.5 flex items-center gap-2 font-barlow text-[10px] font-bold text-gray-600 uppercase hover:bg-gray-200 transition-colors"
            >
              {key}: {value}
              <X size={12} />
            </button>
          ))}
          <button 
            onClick={() => router.push(pathname)}
            className="font-barlow text-[10px] font-bold text-red-500 uppercase hover:underline ml-2"
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  );
}

import { ChevronDown } from 'lucide-react';
