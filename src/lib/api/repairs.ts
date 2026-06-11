import { supabase } from '../supabase';
import type { RepairBooking } from '../types';

export async function createRepairBooking(
  booking: RepairBooking
): Promise<{ success: boolean; id?: string; error?: string }> {
  if (!supabase) {
    return { success: true, id: `offline-${Date.now()}` };
  }

  const { data, error } = await supabase
    .from('repair_bookings')
    .insert({
      service_name: booking.serviceName,
      customer_name: booking.customerName,
      customer_email: booking.customerEmail,
      customer_phone: booking.customerPhone,
      device_description: booking.deviceDescription,
      preferred_date: booking.preferredDate,
      status: 'pending',
    })
    .select('id')
    .single();

  if (error || !data) {
    return { success: false, error: error?.message ?? 'Failed to create booking' };
  }

  return { success: true, id: data.id };
}
