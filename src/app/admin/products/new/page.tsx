import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ProductForm } from '../ProductForm';

export default function NewProductPage() {
  return (
    <div className="p-5 sm:p-8 flex flex-col gap-6">
      <div>
        <nav className="flex items-center gap-2 mb-4 text-xs font-barlow font-bold text-gray-400 uppercase tracking-widest">
          <Link href="/admin/products" className="hover:text-[#1A2B5E]">Products</Link>
          <ChevronRight size={12} />
          <span className="text-[#1A2B5E]">New Product</span>
        </nav>
        <h1 className="font-bungee text-2xl sm:text-3xl text-[#1A2B5E] uppercase">Add New Product</h1>
        <p className="font-barlow text-sm text-gray-500 mt-1">Fill in the product details. You can add images and colour variants after saving.</p>
      </div>

      <div className="bg-white border-2 border-gray-100 p-6 sm:p-8">
        <ProductForm mode="new" />
      </div>
    </div>
  );
}
