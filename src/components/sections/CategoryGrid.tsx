import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    label: 'Dresses',
    subtitle: 'Midi, maxi, mini & wrap — the hero category',
    href: '/collections/dresses',
    accent: '#8C5E3C',
    count: '12 styles',
    featured: true,
    emoji: '✦',
  },
  {
    label: 'Bags',
    subtitle: 'Totes, crossbodies & evening clutches',
    href: '/collections/bags',
    accent: '#C9A96E',
    count: '10 styles',
    emoji: '◈',
  },
  {
    label: 'Tops & Knitwear',
    subtitle: 'Blouses, bodysuits, cashmere knits',
    href: '/collections/tops',
    accent: '#C4A882',
    count: '10 styles',
    emoji: '◆',
  },
  {
    label: 'Bottoms',
    subtitle: 'Trousers, skirts, jeans & shorts',
    href: '/collections/bottoms',
    accent: '#5C4338',
    count: '10 styles',
    emoji: '◇',
  },
  {
    label: 'Accessories',
    subtitle: 'Jewellery, scarves, belts & sunglasses',
    href: '/collections/accessories',
    accent: '#E8D5C4',
    count: '10 styles',
    emoji: '◉',
  },
];

function CategoryCard({
  label, subtitle, href, accent, count, featured, emoji,
}: (typeof categories)[0]) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden bg-black border border-gray-800 p-7 flex flex-col gap-3 hover:border-gray-600 transition-all duration-200"
    >
      {/* Accent line */}
      <div className="w-10 h-[3px] transition-all duration-300 group-hover:w-16" style={{ backgroundColor: accent }} />

      <div>
        <span className="font-barlow text-[10px] font-bold uppercase tracking-[0.2em] text-gray-600">{count}</span>
        <h3 className={`font-cormorant text-cream mt-1 transition-colors group-hover:text-white/90 ${featured ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>
          {label}
        </h3>
        <p className="font-barlow text-sm text-gray-500 mt-2 leading-snug">{subtitle}</p>
      </div>

      <div className="flex items-center gap-1.5 font-barlow text-xs font-bold text-gray-600 group-hover:text-cream transition-colors mt-auto">
        Shop now
        <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-200" />
      </div>

      {/* Ghost accent character */}
      <div
        className="absolute right-6 bottom-4 font-cormorant opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-300 pointer-events-none select-none"
        aria-hidden="true"
        style={{ fontSize: featured ? '96px' : '72px', color: accent, lineHeight: 1 }}
      >
        {emoji}
      </div>

      {/* Glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: `radial-gradient(circle at 0% 0%, ${accent}10 0%, transparent 65%)` }}
      />
    </Link>
  );
}

export function CategoryGrid() {
  const [featured, ...rest] = categories;

  return (
    <section className="bg-[#0E0906] py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-8 h-0.5 bg-brand" />
          <span className="font-barlow text-xs font-bold text-brand uppercase tracking-[0.2em]">Browse Categories</span>
        </div>
        <h2 className="font-cormorant font-300 text-5xl md:text-6xl text-cream leading-none mb-12">
          Shop by<br />
          <em className="text-gray-600">category</em>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="lg:row-span-2">
            <CategoryCard {...featured} />
          </div>
          {rest.map(cat => (
            <CategoryCard key={cat.href} {...cat} />
          ))}
        </div>
      </div>
    </section>
  );
}
