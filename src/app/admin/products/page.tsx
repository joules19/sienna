import Link from 'next/link';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { ALL_PRODUCTS } from '@/lib/data';
import { Plus, Package } from 'lucide-react';
import { ProductsTable } from './ProductsTable';

async function getProducts() {
  if (!supabaseAdmin) return { products: ALL_PRODUCTS, noDb: true };
  const { data, error } = await supabaseAdmin.from('products').select('*').order('category').order('id');
  if (error || !data) return { products: ALL_PRODUCTS, noDb: true };
  return { products: data, noDb: false };
}

export default async function AdminProductsPage() {
  const { products, noDb } = await getProducts();

  return (
    <div className="p-5 sm:p-8 flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-bungee text-2xl sm:text-3xl text-[#1A2B5E] uppercase">Products</h1>
          <p className="font-barlow text-sm text-gray-500 mt-1">{products.length} products in catalogue</p>
        </div>
        <Link
          href="/admin/products/new"
          className="bg-brand text-black font-bungee text-xs px-6 py-3.5 shadow-retro-sm hover:bg-brand-hover transition-all flex items-center gap-2"
        >
          <Plus size={16} /> ADD PRODUCT
        </Link>
      </div>

      {noDb && (
        <div className="bg-amber-50 border border-amber-200 p-3 font-barlow text-xs text-amber-700 font-medium">
          Showing static data — connect Supabase to enable create/edit/delete.
        </div>
      )}

      <ProductsTable products={products} noDb={noDb} />
    </div>
  );
}
