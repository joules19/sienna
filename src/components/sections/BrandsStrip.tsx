import { BRANDS_DATA } from '@/lib/data';

export function BrandsStrip() {
  const doubled = [...BRANDS_DATA, ...BRANDS_DATA];

  return (
    <section className="bg-cream border-y border-gray-200 py-7 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-4 flex items-center gap-3">
        <div className="w-6 h-0.5 bg-brand" />
        <span className="font-barlow text-[10px] font-bold text-gray-400 uppercase tracking-[0.25em]">
          Our Brands
        </span>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none" />

        <div className="flex items-center gap-14 animate-marquee w-max">
          {doubled.map((brand, i) => (
            <span
              key={i}
              className="font-cormorant text-xl font-600 text-gray-300 hover:text-brand transition-colors duration-300 flex-shrink-0 cursor-default tracking-wide"
            >
              {brand.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
