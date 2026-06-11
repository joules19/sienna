import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { ProductForm } from '../../ProductForm';
import { ImageManager } from './ImageManager';
import { ColourManager } from './ColourManager';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { getProductById } from '@/lib/data';
import { generateProductSlug } from '@/lib/utils';

interface EditPageProps {
  params: Promise<{ id: string }>;
}

async function loadProduct(id: number) {
  if (supabaseAdmin) {
    const [{ data: p }, { data: imgs }, { data: cols }] = await Promise.all([
      supabaseAdmin.from('products').select('*').eq('id', id).single(),
      supabaseAdmin.from('product_images').select('*').eq('product_id', id).order('sort_order'),
      supabaseAdmin.from('color_variants').select('*').eq('product_id', id),
    ]);
    if (!p) return null;
    return { product: p, images: imgs ?? [], colors: cols ?? [] };
  }
  const product = getProductById(id);
  if (!product) return null;
  return {
    product: {
      id: product.id, brand: product.brand, model: product.model,
      specs: product.specs, category: product.category, label: product.label,
      price: product.price, old_price: product.oldPrice, in_stock: product.inStock,
      description: product.description ?? null,
      material: product.material ?? null,
      fit: product.fit ?? null,
    },
    images: product.images?.map(img => ({
      id: img.id, product_id: img.productId, url: img.url, alt: img.alt,
      sort_order: img.sortOrder, price_modifier: img.priceModifier, is_primary: img.isPrimary,
    })) ?? [],
    colors: product.colorVariants?.map(cv => ({
      id: cv.id, product_id: cv.productId, color_hex: cv.colorHex, color_name: cv.colorName,
      price_modifier: cv.priceModifier, in_stock: cv.inStock,
    })) ?? [],
  };
}

export default async function EditProductPage({ params }: EditPageProps) {
  const { id } = await params;
  const numId = parseInt(id);
  const data = await loadProduct(numId);
  if (!data) notFound();

  const { product, images, colors } = data;
  const noDb = !supabaseAdmin;

  return (
    <div className="p-5 sm:p-8 flex flex-col gap-8">
      {/* Header */}
      <div>
        <nav className="flex items-center gap-2 mb-4 text-xs font-barlow font-bold text-gray-400 uppercase tracking-widest flex-wrap">
          <Link href="/admin/products" className="hover:text-brand">Products</Link>
          <ChevronRight size={12} />
          <span className="text-brand truncate max-w-[200px]">{product.model}</span>
        </nav>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="font-bungee text-2xl sm:text-3xl text-black uppercase">Edit Product</h1>
            <p className="font-barlow text-sm text-gray-500 mt-1">{product.brand} · ID #{product.id}</p>
          </div>
          <Link
            href={`/product/${generateProductSlug(product.id, product.brand, product.model)}`}
            target="_blank"
            className="flex items-center gap-2 font-barlow text-xs font-bold text-brand hover:underline uppercase tracking-wider"
          >
            <ExternalLink size={14} /> View on Shop
          </Link>
        </div>
      </div>

      {noDb && (
        <div className="bg-amber-50 border border-amber-200 p-3 font-barlow text-xs text-amber-700 font-medium">
          Viewing static data — connect Supabase to enable saving changes.
        </div>
      )}

      {/* Basic Info */}
      <section className="bg-white border-2 border-gray-100 p-6 sm:p-8">
        <h2 className="font-bungee text-base text-brand uppercase mb-6 pb-4 border-b border-gray-100">
          Product Details
        </h2>
        <ProductForm
          mode="edit"
          productId={numId}
          initialData={{
            brand: product.brand,
            model: product.model,
            specs: product.specs,
            category: product.category,
            label: product.label ?? 'New In',
            price: String(product.price),
            old_price: product.old_price ? String(product.old_price) : '',
            in_stock: product.in_stock,
            description: product.description ?? '',
            material: product.material ?? '',
            fit: product.fit ?? '',
          }}
        />
      </section>

      {/* Image Manager */}
      <section className="bg-white border-2 border-gray-100 p-6 sm:p-8">
        <h2 className="font-bungee text-base text-brand uppercase mb-2 pb-4 border-b border-gray-100">
          Product Images
          <span className="ml-3 font-barlow text-[10px] normal-case text-gray-400">
            — price changes per image are optional
          </span>
        </h2>
        <p className="font-barlow text-xs text-gray-500 mb-6">
          Upload images to Supabase Storage first, then paste the public URL below.
          Set a <strong>price modifier</strong> to make the price change when this image is selected.
        </p>
        <ImageManager productId={numId} initialImages={images} disabled={noDb} />
      </section>

      {/* Colour Variants */}
      <section className="bg-white border-2 border-gray-100 p-6 sm:p-8">
        <h2 className="font-bungee text-base text-brand uppercase mb-2 pb-4 border-b border-gray-100">
          Colour Variants
          <span className="ml-3 font-barlow text-[10px] normal-case text-gray-400">
            — price modifier is optional
          </span>
        </h2>
        <p className="font-barlow text-xs text-gray-500 mb-6">
          Add colour swatches. Use a <strong>price modifier</strong> if a specific colour
          costs more or less (e.g. Cognac Cashmere = +£10).
        </p>
        <ColourManager productId={numId} initialColors={colors} disabled={noDb} />
      </section>
    </div>
  );
}
