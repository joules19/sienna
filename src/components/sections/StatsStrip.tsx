import { ShieldCheck, Truck, Star, Smartphone } from 'lucide-react';

const stats = [
  { Icon: Smartphone, value: '50,000+', label: 'Devices Sold' },
  { Icon: ShieldCheck, value: '12-Month', label: 'Warranty on Every Device' },
  { Icon: Star,       value: '4.9 / 5', label: 'Customer Rating' },
  { Icon: Truck,      value: 'Free',    label: 'Next-Day UK Delivery' },
];

export function StatsStrip() {
  return (
    <section className="bg-brand py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map(({ Icon, value, label }, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-2">
              <Icon size={28} className="text-black/50" strokeWidth={1.5} />
              <div className="font-bungee text-3xl md:text-4xl text-black">{value}</div>
              <div className="font-barlow text-[11px] font-bold text-black/55 uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
