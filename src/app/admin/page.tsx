import Link from 'next/link';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { ALL_PRODUCTS } from '@/lib/data';
import { Package, ShoppingCart, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';

async function getStats() {
  if (!supabaseAdmin) {
    return {
      products: ALL_PRODUCTS.length,
      orders: 0,
      orderRevenue: 0,
      pendingOrders: 0,
      noDb: true,
    };
  }
  const [
    { count: products },
    { data: orders },
    { count: pendingOrders },
  ] = await Promise.all([
    supabaseAdmin.from('products').select('*', { count: 'exact', head: true }),
    supabaseAdmin.from('orders').select('total'),
    supabaseAdmin.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
  ]);
  const orderRevenue = orders?.reduce((sum, o) => sum + (o.total ?? 0), 0) ?? 0;
  return {
    products: products ?? 0,
    orders: orders?.length ?? 0,
    orderRevenue,
    pendingOrders: pendingOrders ?? 0,
    noDb: false,
  };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const cards = [
    {
      title: 'Products',
      value: stats.products,
      sub: 'items in catalogue',
      icon: Package,
      href: '/admin/products',
      badge: null,
    },
    {
      title: 'Total Orders',
      value: stats.orders,
      sub: `£${stats.orderRevenue.toFixed(2)} revenue`,
      icon: ShoppingCart,
      href: '/admin/orders',
      badge: stats.pendingOrders ? `${stats.pendingOrders} pending` : null,
    },
  ];

  return (
    <div className="p-5 sm:p-8 flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-bungee text-2xl sm:text-3xl text-brand uppercase">Dashboard</h1>
        <p className="font-barlow text-sm text-gray-500">Welcome back. Here&apos;s what&apos;s happening at SIENNA.</p>
      </div>

      {stats.noDb && (
        <div className="bg-amber-50 border-2 border-amber-200 p-4 flex items-start gap-3">
          <AlertCircle size={20} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-barlow text-sm font-bold text-amber-800">Supabase not connected</p>
            <p className="font-barlow text-xs text-amber-700 mt-1">
              Add <code className="bg-amber-100 px-1">NEXT_PUBLIC_SUPABASE_URL</code>,{' '}
              <code className="bg-amber-100 px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{' '}
              <code className="bg-amber-100 px-1">SUPABASE_SERVICE_ROLE_KEY</code> to your .env.local.
              Products shown are from static data.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="bg-cream border-2 border-gray-200 p-6 flex flex-col gap-4 hover:border-brand hover:shadow-retro-sm transition-all group"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 bg-black flex items-center justify-center">
                <card.icon size={22} className="text-brand" strokeWidth={2} />
              </div>
              {card.badge && (
                <span className="bg-brand text-cream font-bungee text-[9px] px-2 py-1 tracking-wider">
                  {card.badge.toUpperCase()}
                </span>
              )}
            </div>
            <div>
              <div className="font-bungee text-3xl text-black">{card.value}</div>
              <div className="font-barlow text-xs text-gray-400 font-medium mt-1">{card.sub}</div>
            </div>
            <div className="flex items-center gap-1 text-gray-400 group-hover:text-brand transition-colors">
              <span className="font-barlow text-[11px] font-bold uppercase tracking-widest">{card.title}</span>
              <ArrowRight size={12} />
            </div>
          </Link>
        ))}
      </div>

      {!stats.noDb && (
        <div className="bg-black p-6 sm:p-8 border-2 border-black shadow-retro-md flex items-center gap-6 flex-wrap">
          <div className="w-14 h-14 bg-brand flex items-center justify-center shrink-0">
            <TrendingUp size={28} strokeWidth={2.5} className="text-cream" />
          </div>
          <div>
            <p className="font-barlow text-xs font-bold text-white/50 uppercase tracking-widest mb-1">Total Revenue</p>
            <p className="font-bungee text-4xl text-brand">£{stats.orderRevenue.toFixed(2)}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/admin/products/new"
          className="bg-brand text-cream font-bungee text-sm px-8 py-5 shadow-retro-sm hover:bg-brand-hover transition-all flex items-center justify-center gap-3"
        >
          <Package size={20} /> ADD NEW PRODUCT
        </Link>
        <Link
          href="/admin/orders"
          className="bg-cream border-2 border-black text-black font-bungee text-sm px-8 py-5 shadow-retro-sm hover:bg-black hover:text-cream transition-all flex items-center justify-center gap-3"
        >
          <ShoppingCart size={20} /> VIEW ALL ORDERS
        </Link>
      </div>
    </div>
  );
}
