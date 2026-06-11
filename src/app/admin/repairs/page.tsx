import { supabaseAdmin } from '@/lib/supabase-admin';
import { Wrench } from 'lucide-react';
import { StatusSelect } from '../StatusSelect';

const REPAIR_STATUSES = ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'];
const REPAIR_COLORS: Record<string, string> = {
  pending:     'bg-yellow-100 text-yellow-700',
  confirmed:   'bg-blue-100 text-blue-700',
  in_progress: 'bg-purple-100 text-purple-700',
  completed:   'bg-green-100 text-green-700',
  cancelled:   'bg-red-100 text-red-500',
};

async function getRepairs() {
  if (!supabaseAdmin) return { repairs: [], noDb: true };
  const { data, error } = await supabaseAdmin
    .from('repair_bookings')
    .select('*')
    .order('created_at', { ascending: false });
  if (error || !data) return { repairs: [], noDb: false };
  return { repairs: data, noDb: false };
}

export default async function AdminRepairsPage() {
  const { repairs, noDb } = await getRepairs();

  return (
    <div className="p-5 sm:p-8 flex flex-col gap-6">
      <div>
        <h1 className="font-bungee text-2xl sm:text-3xl text-[#1A2B5E] uppercase">Repair Bookings</h1>
        <p className="font-barlow text-sm text-gray-500 mt-1">{repairs.length} bookings total</p>
      </div>

      {noDb && (
        <div className="bg-amber-50 border border-amber-200 p-3 font-barlow text-xs text-amber-700 font-medium">
          Connect Supabase to view and manage repair bookings.
        </div>
      )}

      <div className="bg-white border-2 border-gray-100 overflow-x-auto">
        <table className="w-full min-w-[850px]">
          <thead>
            <tr className="border-b-2 border-gray-100 bg-[#F8F8F8]">
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Service</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Customer</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Device</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Preferred Date</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Booked</th>
              <th className="text-left px-5 py-3.5 font-barlow text-[11px] font-bold uppercase tracking-widest text-gray-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {repairs.map((r) => (
              <tr key={r.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4">
                  <div className="font-barlow text-sm font-bold text-[#1A2B5E]">{r.service_name}</div>
                </td>
                <td className="px-5 py-4">
                  <div className="font-barlow text-sm font-medium text-gray-800">{r.customer_name}</div>
                  <div className="font-barlow text-xs text-gray-400">{r.customer_email}</div>
                  <div className="font-barlow text-xs text-gray-400">{r.customer_phone}</div>
                </td>
                <td className="px-5 py-4 font-barlow text-xs text-gray-600 max-w-[200px]">
                  <span className="line-clamp-2">{r.device_description}</span>
                </td>
                <td className="px-5 py-4 font-barlow text-xs text-gray-600">
                  {r.preferred_date ? new Date(r.preferred_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}
                </td>
                <td className="px-5 py-4 font-barlow text-xs text-gray-400">
                  {r.created_at ? new Date(r.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : '—'}
                </td>
                <td className="px-5 py-4">
                  <StatusSelect
                    id={r.id}
                    endpoint="/api/admin/repairs"
                    current={r.status ?? 'pending'}
                    options={REPAIR_STATUSES}
                    colorMap={REPAIR_COLORS}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {repairs.length === 0 && (
          <div className="py-20 flex flex-col items-center gap-4 text-center">
            <Wrench size={40} className="text-gray-200" />
            <p className="font-bungee text-lg text-gray-300 uppercase">No repair bookings yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
