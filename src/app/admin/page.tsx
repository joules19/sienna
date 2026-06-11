import Link from 'next/link';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { ALL_PRODUCTS } from '@/lib/data';
import { Package, ShoppingCart, Wrench, DollarSign, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';

async function getStats() {
  if (!supabaseAdmin) {
    return {
      products: ALL_PRODUCTS.length,
      orders: 0,
      orderRevenue: 0,
      pendingOrders: 0,
      repairs: 0,
      pendingRepairs: 0,
      sells: 0,
      pendingSells: 0,
      noDb: true,
    };
  }
  const [
    { count: products },
    { data: orders },
    { count: pendingOrders },
    { count: repairs },
    { count: pendingRepairs },
    { count: sells },
    { count: pendingSells },
  ] = await Promise.all([
    supabaseAdmin.from('products').select('*', { count: 'exact', head: true }),
    supabaseAdmin.from('orders').select('total'),
    supabaseAdmin.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabaseAdmin.from('repair_bookings').select('*', { count: 'exact', head: true }),
    supabaseAdmin.from('repair_bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabaseAdmin.from('sell_inquiries').select('*', { count: 'exact', head: true }),
    supabaseAdmin.from('sell_inquiries').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
  ]);
  const orderRevenue = orders?.reduce((sum, o) => sum + (o.total ?? 0), 0) ?? 0;
  return {
    products: products ?? 0,
    orders: (orders?.length ?? 0),
    orderRevenue,
    pendingOrders: pendingOrders ?? 0,
    repairs: repairs ?? 0,
    pendingRepairs: pendingRepairs ?? 0,
    sells: sells ?? 0,
    pendingSells: pendingSells ?? 0,
    noDb: false,
  };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const cards = [
    {
      title: 'Products',
      value: stats.products,
      sub: 'in catalogue',
      icon: Package,
      href: '/admin/products',
      color: 'bg-[#1A2B5E]',
    },
    {
      title: 'Total Orders',
      value: stats.orders,
      sub: `£${stats.orderRevenue.toFixed(2)} revenue`,
      icon: ShoppingCart,
      href: '/admin/orders',
      color: 'bg-[#1A2B5E]',
      badge: stats.pendingOrders ? `${stats.pendingOrders} pending` : null,
    },
    {
      title: 'Repair Bookings',
      value: stats.repairs,
      sub: 'total bookings',
      icon: Wrench,
      href: '/admin/repairs',
      color: 'bg-[#1A2B5E]',
      badge: stats.pendingRepairs ? `${stats.pendingRepairs} pending` : null,
    },
    {
      title: 'Sell Inquiries',
      value: stats.sells,
      sub: 'total inquiries',
      icon: DollarSign,
      href: '/admin/sell',
      color: 'bg-[#1A2B5E]',
      badge: stats.pendingSells ? `${stats.pendingSells} pending` : null,
    },
  ];

  return (
    <div className="p-5 sm:p-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="font-bungee text-2xl sm:text-3xl text-[#1A2B5E] uppercase">Dashboard</h1>
        <p className="font-barlow text-sm text-gray-500">Welcome back. Here&apos;s what&apos;s happening in your shop.</p>
      </div>

      {/* Supabase not configured banner */}
      {stats.noDb && (
        <div className="bg-amber-50 border-2 border-amber-200 p-4 flex items-start gap-3">
          <AlertCircle size={20} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-barlow text-sm font-bold text-amber-800">Supabase not connected</p>
            <p className="font-barlow text-xs text-amber-700 mt-1">
              Add <code className="bg-amber-100 px-1">NEXT_PUBLIC_SUPABASE_URL</code>,{' '}
              <code className="bg-amber-100 px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{' '}
              <code className="bg-amber-100 px-1">SUPABASE_SERVICE_ROLE_KEY</code> to your .env.local to enable database features.
              Products shown are from static data.
            </p>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="bg-white border-2 border-gray-100 p-6 flex flex-col gap-4 hover:border-[#1A2B5E] hover:shadow-retro-sm transition-all group"
          >
            <div className="flex items-center justify-between">
              <div className={`w-12 h-12 ${card.color} flex items-center justify-center`}>
                <card.icon size={22} className="text-brand" strokeWidth={2} />
              </div>
              {card.badge && (
                <span className="bg-brand text-black font-bungee text-[9px] px-2 py-1 tracking-wider">
                  {card.badge.toUpperCase()}
                </span>
              )}
            </div>
            <div>
              <div className="font-bungee text-3xl text-[#1A2B5E]">{card.value}</div>
              <div className="font-barlow text-xs text-gray-400 font-medium mt-1">{card.sub}</div>
            </div>
            <div className="flex items-center gap-1 text-gray-400 group-hover:text-[#1A2B5E] transition-colors">
              <span className="font-barlow text-[11px] font-bold uppercase tracking-widest">{card.title}</span>
              <ArrowRight size={12} />
            </div>
          </Link>
        ))}
      </div>

      {/* Revenue highlight */}
      {!stats.noDb && (
        <div className="bg-[#1A2B5E] p-6 sm:p-8 border-2 border-black shadow-retro-md flex items-center gap-6 flex-wrap">
          <div className="w-14 h-14 bg-brand flex items-center justify-center shrink-0">
            <TrendingUp size={28} strokeWidth={2.5} />
          </div>
          <div>
            <p className="font-barlow text-xs font-bold text-white/50 uppercase tracking-widest mb-1">
              Total Revenue
            </p>
            <p className="font-bungee text-4xl text-brand">£{stats.orderRevenue.toFixed(2)}</p>
          </div>
        </div>
      )}

      {/* Quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/admin/products/new"
          className="bg-brand text-black font-bungee text-sm px-8 py-5 shadow-retro-sm hover:bg-brand-hover transition-all flex items-center justify-center gap-3"
        >
          <Package size={20} /> ADD NEW PRODUCT
        </Link>
        <Link
          href="/admin/orders"
          className="bg-white border-2 border-[#1A2B5E] text-[#1A2B5E] font-bungee text-sm px-8 py-5 shadow-retro-sm hover:bg-[#1A2B5E] hover:text-white transition-all flex items-center justify-center gap-3"
        >
          <ShoppingCart size={20} /> VIEW ALL ORDERS
        </Link>
      </div>
    </div>
  );
}
