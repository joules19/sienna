import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getServerUser, getSupabaseServer } from '@/lib/supabase-server';
import { ChevronRight, Package, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

const STATUS_COLORS: Record<string, string> = {
  pending:    'bg-yellow-100 text-yellow-700',
  confirmed:  'bg-blue-100 text-blue-700',
  dispatched: 'bg-purple-100 text-purple-700',
  delivered:  'bg-green-100 text-green-700',
  cancelled:  'bg-red-100 text-red-500',
};

export default async function OrdersPage() {
  const user = await getServerUser();
  if (!user) redirect('/account/login?redirect=/account/orders');

  const supabase = await getSupabaseServer();
  const orders = supabase
    ? (
        await supabase
          .from('orders')
          .select('*, order_items(count)')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
      ).data ?? []
    : [];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-8">
      {/* Header */}
      <div>
        <nav className="flex items-center gap-2 mb-4 text-xs font-barlow font-bold text-gray-400 uppercase tracking-widest flex-wrap">
          <Link href="/" className="hover:text-[#1A2B5E]">Home</Link>
          <ChevronRight size={12} />
          <span className="text-[#1A2B5E]">My Orders</span>
        </nav>
        <h1 className="font-bungee text-2xl sm:text-3xl text-[#1A2B5E] uppercase">My Orders</h1>
        <p className="font-barlow text-sm text-gray-500 mt-1">
          Signed in as {user.email}
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white border-2 border-gray-100 py-20 flex flex-col items-center gap-5 text-center">
          <ShoppingBag size={48} className="text-gray-200" />
          <p className="font-bungee text-xl text-gray-300 uppercase">No orders yet</p>
          <Link
            href="/"
            className="bg-brand text-black font-bungee text-xs px-8 py-3.5 shadow-retro-sm hover:bg-brand-hover"
          >
            START SHOPPING
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white border-2 border-gray-100 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
            >
              <div className="w-12 h-12 bg-[#F8F8F8] flex items-center justify-center shrink-0">
                <Package size={24} className="text-gray-400" />
              </div>

              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-barlow text-xs font-bold text-gray-400 font-mono">
                    #{String(order.id).slice(0, 8).toUpperCase()}
                  </span>
                  <span
                    className={cn(
                      'font-barlow text-[10px] font-bold px-2 py-0.5 uppercase tracking-widest capitalize',
                      STATUS_COLORS[order.status] ?? 'bg-gray-100 text-gray-600'
                    )}
                  >
                    {order.status}
                  </span>
                </div>
                <p className="font-barlow text-sm font-bold text-[#1A2B5E]">
                  {order.address_line1}, {order.city}
                </p>
                <p className="font-barlow text-xs text-gray-400">
                  {order.created_at
                    ? new Date(order.created_at).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric',
                      })
                    : '—'}
                </p>
              </div>

              <div className="text-right shrink-0">
                <p className="font-bungee text-lg text-[#1A2B5E]">
                  £{Number(order.total).toFixed(2)}
                </p>
                <p className="font-barlow text-xs text-gray-400">
                  {/* count comes from the aggregation above */}
                  {Array.isArray(order.order_items) ? order.order_items[0]?.count : 0}{' '}
                  item{(Array.isArray(order.order_items) ? order.order_items[0]?.count : 0) !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-4">
        <Link
          href="/account/profile"
          className="font-barlow text-xs font-bold text-[#1A2B5E] hover:underline uppercase tracking-widest"
        >
          Edit Profile →
        </Link>
      </div>
    </div>
  );
}
