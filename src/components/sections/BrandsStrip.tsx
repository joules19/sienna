import { BRANDS_DATA } from '@/lib/data';

export function BrandsStrip() {
  const doubled = [...BRANDS_DATA, ...BRANDS_DATA];

  return (
    <section className="bg-white border-y border-gray-100 py-7 overflow-hidden">
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex items-center gap-16 animate-marquee w-max">
          {doubled.map((brand, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={brand.icon}
              alt={brand.name}
              width={110}
              height={36}
              className="h-9 w-auto object-contain grayscale opacity-30 hover:opacity-70 hover:grayscale-0 transition-all duration-300 flex-shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
