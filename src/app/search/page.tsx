import { Metadata } from 'next';
import { searchProducts } from '@/lib/api/products';
import { Product } from '@/lib/types';
import { ProductCard } from '@/components/product/ProductCard';
import Link from 'next/link';

interface SearchPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams.q as string;
  return {
    title: query ? `Search results for "${query}" | The Phone Shop` : 'Search | The Phone Shop',
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams.q as string;
  
  let products: Product[] = [];
  if (query) {
    products = await searchProducts(query);
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="relative bg-[#1A2B5E] py-12 sm:py-14 border-b-[3px] border-brand px-4 sm:px-6 overflow-hidden">
        {/* Grid overlay — matches collections hero */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,193,7,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,193,7,0.04)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[300px] rounded-full bg-brand/5 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <div className="flex flex-col gap-2">
            <span className="font-bungee text-xs text-brand tracking-widest uppercase">
              Search Results
            </span>
            <h1 className="font-bungee-inline text-3xl sm:text-5xl md:text-7xl text-white break-words">
              {query ? `"${query.toUpperCase()}"` : 'NO QUERY'}
            </h1>
            <p className="font-barlow text-sm md:text-base text-gray-500 mt-4 max-w-lg font-medium">
              {products.length > 0
                ? `We found ${products.length} matches for your search.`
                : "Try searching for specific brands like Apple or Samsung, or categories like MacBooks."}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 flex-grow w-full">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-x-6 sm:gap-y-10">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-24 flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-gray-50 flex items-center justify-center text-gray-200 rounded-full mb-6">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </div>
            <h2 className="font-bungee text-2xl text-gray-300 uppercase mb-4">No results found</h2>
            <p className="font-barlow text-gray-400 max-w-sm">
              We couldn't find anything matching your search. Try different keywords or browse our categories.
            </p>
            <div className="mt-10 flex gap-4">
              <Link href="/collections/phones" className="bg-brand text-black font-bungee text-xs px-8 py-4 shadow-retro-sm transition-all hover:bg-brand-hover">PHONES</Link>
              <Link href="/collections/macbooks" className="bg-white border-2 border-black text-black font-bungee text-xs px-8 py-3.5 transition-all hover:bg-gray-50">MACBOOKS</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
