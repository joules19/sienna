import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductInteractive } from '@/components/product/ProductInteractive';
import { ReviewSection } from '@/components/product/ReviewSection';
import { fetchProductById, fetchAllProducts } from '@/lib/api/products';
import { supabaseAdmin } from '@/lib/supabase-admin';
import type { Review, ReviewStats } from '@/lib/types';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProductById(parseInt(slug.split('-')[0], 10));
  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.model} | The Phone Shop`,
    description: product.specs,
  };
}

async function getReviews(productId: number): Promise<{ reviews: Review[]; stats: ReviewStats }> {
  const empty: ReviewStats = { average: 0, count: 0, distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };

  if (!supabaseAdmin) return { reviews: [], stats: empty };

  const { data } = await supabaseAdmin
    .from('product_reviews')
    .select('*')
    .eq('product_id', productId)
    .eq('is_approved', true)
    .order('created_at', { ascending: false });

  const list = data ?? [];
  const count = list.length;
  const average =
    count > 0
      ? Math.round((list.reduce((s, r) => s + r.rating, 0) / count) * 10) / 10
      : 0;
  const distribution: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  list.forEach((r) => {
    distribution[r.rating] = (distribution[r.rating] ?? 0) + 1;
  });

  const reviews: Review[] = list.map((r) => ({
    id: r.id,
    productId: r.product_id,
    userId: r.user_id ?? null,
    reviewerName: r.reviewer_name,
    reviewerEmail: r.reviewer_email ?? null,
    rating: r.rating,
    title: r.title ?? null,
    body: r.body,
    isVerifiedPurchase: r.is_verified_purchase,
    isApproved: r.is_approved,
    createdAt: r.created_at,
  }));

  return { reviews, stats: { average, count, distribution } };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const numId = parseInt(slug.split('-')[0], 10);

  const [product, allProducts, { reviews, stats }] = await Promise.all([
    fetchProductById(numId),
    fetchAllProducts(),
    getReviews(numId),
  ]);

  if (!product) notFound();

  const related = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-4">
        <div
          className="max-w-7xl mx-auto flex items-center gap-2 flex-wrap"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="font-barlow text-[11px] font-bold text-gray-400 hover:text-black uppercase tracking-wider"
          >
            Home
          </Link>
          <ChevronRight size={10} className="text-gray-300" />
          <Link
            href={`/collections/${product.category}`}
            className="font-barlow text-[11px] font-bold text-gray-400 hover:text-black uppercase tracking-wider capitalize"
          >
            {product.category}
          </Link>
          <ChevronRight size={10} className="text-gray-300" />
          <span className="font-barlow text-[11px] font-extrabold text-black uppercase tracking-wider truncate max-w-[200px]">
            {product.model}
          </span>
        </div>
      </div>

      {/* Interactive product section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 w-full">
        <ProductInteractive product={product} />
      </div>

      {/* Reviews */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 sm:pb-20 w-full">
        <ReviewSection
          productId={numId}
          initialReviews={reviews}
          initialStats={stats}
        />
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="font-bungee text-xl sm:text-2xl text-black mb-8 sm:mb-12 uppercase">
              Frequently Bought Together
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
