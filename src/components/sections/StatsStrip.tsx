import { RefreshCw, Star, Leaf, Package } from 'lucide-react';

const stats = [
  { Icon: Package, value: '500+', label: 'Happy Customers' },
  { Icon: Star, value: '4.9 / 5', label: 'Verified Rating' },
  { Icon: RefreshCw, value: '30 Days', label: 'Free Returns' },
  { Icon: Leaf, value: '100%', label: 'Ethically Sourced' },
];

export function StatsStrip() {
  return (
    <section className="bg-brand py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map(({ Icon, value, label }, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-2">
              <Icon size={26} className="text-cream/60" strokeWidth={1.5} />
              <div className="font-bungee text-3xl md:text-4xl text-cream">{value}</div>
              <div className="font-barlow text-[11px] font-bold text-cream/60 uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
