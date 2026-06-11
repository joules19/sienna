import { Hero } from '@/components/sections/Hero';
import { BrandsStrip } from '@/components/sections/BrandsStrip';
import { StatsStrip } from '@/components/sections/StatsStrip';
import { FeaturedProducts } from '@/components/sections/FeaturedProducts';
import { CategoryGrid } from '@/components/sections/CategoryGrid';
import { TrustSignals } from '@/components/sections/TrustSignals';
import { fetchAllProducts } from '@/lib/api/products';

export default async function Home() {
  const products = await fetchAllProducts();

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <BrandsStrip />
      <StatsStrip />
      <FeaturedProducts products={products} />
      <CategoryGrid />
      <TrustSignals />
    </div>
  );
}
