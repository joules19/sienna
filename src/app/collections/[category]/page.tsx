import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Category, Product } from '@/lib/types';
import { CATEGORY_META } from '@/lib/data';
import { fetchProductsByCategory } from '@/lib/api/products';
import { ProductCard } from '@/components/product/ProductCard';
import { SearchAndFilters } from '@/components/product/SearchAndFilters';
import { ChevronRight } from 'lucide-react';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const meta = CATEGORY_META[category as Category];

  if (!meta) return { title: 'Category Not Found' };

  return {
    title: `${meta.label} | SIENNA`,
    description: meta.subtitle,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { category } = await params;
  const resolvedSearchParams = await searchParams;
  const meta = CATEGORY_META[category as Category];

  if (!meta) notFound();

  let products = await fetchProductsByCategory(category as Category);

  // Apply Sub-category filter
  const sub = resolvedSearchParams.sub as string;
  if (sub && sub !== meta.subs[0]) {
    // Basic logic: if sub-category name is found in product model or specs
    products = products.filter(p =>
      p.model.toLowerCase().includes(sub.toLowerCase()) ||
      p.brand.toLowerCase().includes(sub.toLowerCase()) ||
      p.specs.toLowerCase().includes(sub.toLowerCase())
    );
  }

  // Apply Search filter
  const query = resolvedSearchParams.q as string;
  if (query) {
    products = products.filter(p =>
      p.model.toLowerCase().includes(query.toLowerCase()) ||
      p.specs.toLowerCase().includes(query.toLowerCase()) ||
      p.brand.toLowerCase().includes(query.toLowerCase())
    );
  }

  // Apply Sorting
  const sort = resolvedSearchParams.sort as string;
  if (sort === 'price-low') {
    products = [...products].sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    products = [...products].sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    products = [...products].sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Category Header */}
      <div className="relative bg-black py-12 sm:py-16 border-b-[3px] border-brand px-4 sm:px-6 overflow-hidden">
        {/* Warm ambient glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[300px] rounded-full bg-brand/10 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[200px] rounded-full bg-brand/5 blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="font-barlow text-[11px] font-bold text-white/40 hover:text-white uppercase tracking-wider transition-colors">
              Home
            </Link>
            <ChevronRight size={10} className="text-brand/50" />
            <span className="font-barlow text-[11px] font-extrabold text-brand uppercase tracking-wider">
              {meta.label}
            </span>
          </nav>

          {/* Heading row */}
          <div className="flex items-end justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-cormorant italic text-base text-white/40">
                {meta.subtitle}
              </span>
              <h1 className="font-bungee-inline text-4xl sm:text-5xl md:text-[72px] leading-none text-cream">
                {meta.label.toUpperCase()}
              </h1>
            </div>

            {/* Product count */}
            <div className="hidden sm:flex flex-col items-end shrink-0 pb-1">
              <span className="font-bungee text-4xl md:text-5xl text-brand leading-none">
                {products.length}
              </span>
              <span className="font-barlow text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mt-1">
                Pieces
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar & Filters */}
      <SearchAndFilters meta={meta} />

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex-grow w-full">
        <div className="flex justify-between items-center mb-6 sm:mb-10 flex-wrap gap-2">
          <p className="font-barlow text-xs font-bold text-gray-400 uppercase tracking-widest">
            Showing {products.length} {products.length === 1 ? 'product' : 'products'}
          </p>
          {query && (
            <p className="font-barlow text-xs font-bold text-black uppercase tracking-widest">
              Results for: &ldquo;{query}&rdquo;
            </p>
          )}
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-x-6 sm:gap-y-10">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-32 flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-gray-50 flex items-center justify-center text-gray-200 rounded-full mb-6">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
            </div>
            <h2 className="font-cormorant text-3xl text-gray-300 italic mb-4">Nothing here yet</h2>
            <p className="font-barlow text-gray-400 max-w-sm">
              We couldn't find anything matching your current selection. Try broadening your filters or clearing them all.
            </p>
            <Link
              href={`/collections/${category}`}
              className="mt-8 bg-black text-white font-bungee text-xs px-8 py-4 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none shadow-retro-sm transition-all"
            >
              CLEAR ALL FILTERS
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
