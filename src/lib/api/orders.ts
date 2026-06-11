import { supabase } from '../supabase';
import type { Order, CartItem } from '../types';

export async function createOrder(
  order: Omit<Order, 'id' | 'createdAt' | 'status' | 'items'>,
  cartItems: CartItem[]
): Promise<{ success: boolean; orderId?: string; error?: string }> {
  if (!supabase) {
    // Supabase not configured — order accepted client-side only
    return { success: true, orderId: `offline-${Date.now()}` };
  }

  const { data: orderData, error: orderError } = await supabase
    .from('orders')
    .insert({
      customer_email: order.customerEmail,
      customer_name: order.customerName,
      address_line1: order.addressLine1,
      city: order.city,
      postcode: order.postcode,
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      status: 'pending',
    })
    .select('id')
    .single();

  if (orderError || !orderData) {
    return { success: false, error: orderError?.message ?? 'Failed to create order' };
  }

  const orderId = orderData.id;

  const itemRows = cartItems.map(item => ({
    order_id: orderId,
    product_id: item.id,
    quantity: item.quantity,
    price_at_purchase: item.unitPrice,
    selected_color: item.selectedColorHex ?? null,
    selected_image_id: item.selectedImageId ?? null,
  }));

  const { error: itemsError } = await supabase.from('order_items').insert(itemRows);

  if (itemsError) {
    return { success: false, error: itemsError.message };
  }

  return { success: true, orderId };
}
