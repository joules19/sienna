import { supabaseAdmin } from '@/lib/supabase-admin';
import { ShoppingBag } from 'lucide-react';
import { StatusSelect } from '../StatusSelect';

const ORDER_STATUSES = ['pending', 'confirmed', 'dispatched', 'delivered', 'cancelled'];
const ORDER_COLORS: Record<string, string> = {
  pending:    'bg-yellow-100 text-yellow-700',
  confirmed:  'bg-blue-100 text-blue-700',
  dispatched: 'bg-purple-100 text-purple-700',
  delivered:  'bg-green-100 text-green-700',
  cancelled:  'bg-red-100 text-red-500',
};

async function getOrders() {
  if (!supabaseAdmin) return { orders: [], noDb: true };
  const { data, error } = await supabaseAdmin
    .from('orders')
    .select('*, order_items(count)')
    .order('created_at', { ascending: false });
  if (error || !data) return { orders: [], noDb: false };
  return { orders: data, noDb: false };
}

export default async function AdminOrdersPage() {
  const { orders, noDb } = await getOrders();

  return (
    <div className="p-5 sm:p-8 flex flex-col gap-6">
      <div>
        <h1 className="font-bungee text-2xl sm:text-3xl text-[#8C5E3C] uppercase">Orders</h1>
        <p className="font-barlow text-sm text-gray-500 mt-1">{orders.length} orders total</p>
      </div>

      {noDb && (
        <div className="bg-amber-50 border border-amber-200 p-3 font-barlow text-xs text-amber-700 font-medium">
          Connect Supabase to view and manage orders.
        </div>
      )}

      <div className="bg-white border-2 border-gray-100 overflow-x-auto">
        <table className="w-full min-w-[750px]">
          <thead>
            <tr className="border-b-2 border-gray-100 bg-[#F8F8F8]">
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Order</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Customer</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Date</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Delivery</th>
              <th className="text-right px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Total</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4 font-mono text-xs text-gray-400">{String(o.id).slice(0, 8)}…</td>
                <td className="px-5 py-4">
                  <div className="font-barlow text-sm font-bold text-[#8C5E3C]">{o.customer_name}</div>
                  <div className="font-barlow text-xs text-gray-400">{o.customer_email}</div>
                </td>
                <td className="px-5 py-4 font-barlow text-xs text-gray-500">
                  {o.created_at ? new Date(o.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}
                </td>
                <td className="px-5 py-4 font-barlow text-xs text-gray-500 max-w-[180px]">
                  <div className="truncate">{o.address_line1}</div>
                  <div className="text-gray-400">{o.city}, {o.postcode}</div>
                </td>
                <td className="px-5 py-4 text-right font-bungee text-sm text-[#8C5E3C]">
                  £{Number(o.total).toFixed(2)}
                </td>
                <td className="px-5 py-4">
                  <StatusSelect
                    id={o.id}
                    endpoint="/api/admin/orders"
                    current={o.status ?? 'pending'}
                    options={ORDER_STATUSES}
                    colorMap={ORDER_COLORS}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <div className="py-20 flex flex-col items-center gap-4 text-center">
            <ShoppingBag size={40} className="text-gray-200" />
            <p className="font-bungee text-lg text-gray-300 uppercase">No orders yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
