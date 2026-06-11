import { supabaseAdmin } from '@/lib/supabase-admin';
import { Tag } from 'lucide-react';
import { StatusSelect } from '../StatusSelect';

const SELL_STATUSES = ['pending', 'accepted', 'rejected', 'completed'];
const SELL_COLORS: Record<string, string> = {
  pending:   'bg-yellow-100 text-yellow-700',
  accepted:  'bg-blue-100 text-blue-700',
  rejected:  'bg-red-100 text-red-500',
  completed: 'bg-green-100 text-green-700',
};

async function getSellInquiries() {
  if (!supabaseAdmin) return { inquiries: [], noDb: true };
  const { data, error } = await supabaseAdmin
    .from('sell_inquiries')
    .select('*')
    .order('created_at', { ascending: false });
  if (error || !data) return { inquiries: [], noDb: false };
  return { inquiries: data, noDb: false };
}

export default async function AdminSellPage() {
  const { inquiries, noDb } = await getSellInquiries();

  return (
    <div className="p-5 sm:p-8 flex flex-col gap-6">
      <div>
        <h1 className="font-bungee text-2xl sm:text-3xl text-[#1A2B5E] uppercase">Sell Inquiries</h1>
        <p className="font-barlow text-sm text-gray-500 mt-1">{inquiries.length} inquiries total</p>
      </div>

      {noDb && (
        <div className="bg-amber-50 border border-amber-200 p-3 font-barlow text-xs text-amber-700 font-medium">
          Connect Supabase to view and manage sell inquiries.
        </div>
      )}

      <div className="bg-white border-2 border-gray-100 overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="border-b-2 border-gray-100 bg-[#F8F8F8]">
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Device</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Condition</th>
              <th className="text-right px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Quoted</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Customer</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Date</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {inquiries.map((s) => (
              <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4">
                  <div className="font-barlow text-sm font-bold text-[#1A2B5E]">{s.brand} {s.model}</div>
                </td>
                <td className="px-5 py-4">
                  <span className="font-barlow text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1">
                    {s.condition}
                  </span>
                </td>
                <td className="px-5 py-4 text-right font-bungee text-sm text-[#1A2B5E]">
                  £{Number(s.quoted_price).toFixed(2)}
                </td>
                <td className="px-5 py-4">
                  {s.customer_name ? (
                    <>
                      <div className="font-barlow text-sm font-medium text-gray-800">{s.customer_name}</div>
                      <div className="font-barlow text-xs text-gray-400">{s.customer_email}</div>
                      {s.customer_phone && <div className="font-barlow text-xs text-gray-400">{s.customer_phone}</div>}
                    </>
                  ) : (
                    <span className="font-barlow text-xs text-gray-300 italic">No contact info</span>
                  )}
                </td>
                <td className="px-5 py-4 font-barlow text-xs text-gray-400">
                  {s.created_at ? new Date(s.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}
                </td>
                <td className="px-5 py-4">
                  <StatusSelect
                    id={s.id}
                    endpoint="/api/admin/sell"
                    current={s.status ?? 'pending'}
                    options={SELL_STATUSES}
                    colorMap={SELL_COLORS}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {inquiries.length === 0 && (
          <div className="py-20 flex flex-col items-center gap-4 text-center">
            <Tag size={40} className="text-gray-200" />
            <p className="font-bungee text-lg text-gray-300 uppercase">No sell inquiries yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
