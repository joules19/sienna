import { supabase } from '../supabase';
import type { SellInquiry } from '../types';

export async function createSellInquiry(
  inquiry: SellInquiry
): Promise<{ success: boolean; id?: string; error?: string }> {
  if (!supabase) {
    return { success: true, id: `offline-${Date.now()}` };
  }

  const { data, error } = await supabase
    .from('sell_inquiries')
    .insert({
      brand: inquiry.brand,
      model: inquiry.model,
      condition: inquiry.condition,
      quoted_price: inquiry.quotedPrice,
      customer_name: inquiry.customerName ?? null,
      customer_email: inquiry.customerEmail ?? null,
      customer_phone: inquiry.customerPhone ?? null,
      status: 'pending',
    })
    .select('id')
    .single();

  if (error || !data) {
    return { success: false, error: error?.message ?? 'Failed to submit inquiry' };
  }

  return { success: true, id: data.id };
}
