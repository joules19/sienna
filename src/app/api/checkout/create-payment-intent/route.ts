import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { getServerUser } from '@/lib/supabase-server';

function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return new Stripe(key);
}

interface CartItemPayload {
  id: number;
  quantity: number;
  unitPrice: number;
  selectedColorHex?: string;
  selectedImageId?: string;
}

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: 'Payment processing is not configured on this server.' },
      { status: 503 }
    );
  }

  const body = await request.json();
  const { items, customerEmail, customerName, addressLine1, city, postcode } =
    body as {
      items: CartItemPayload[];
      customerEmail: string;
      customerName: string;
      addressLine1: string;
      city: string;
      postcode: string;
    };

  // ── Input validation ──────────────────────────────────────────────
  if (!items?.length || !customerEmail || !customerName || !addressLine1 || !city || !postcode) {
    return NextResponse.json({ error: 'Missing required checkout fields' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
    return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
  }
  if (items.some((i) => i.quantity < 1 || i.unitPrice < 0)) {
    return NextResponse.json({ error: 'Invalid cart items' }, { status: 400 });
  }

  const subtotal =
    Math.round(
      items.reduce((s, i) => s + i.unitPrice * i.quantity, 0) * 100
    ) / 100;
  const shipping = 0;
  const total = subtotal + shipping;

  if (total * 100 < 30) {
    // Stripe minimum is 30p
    return NextResponse.json({ error: 'Order total is below the minimum (£0.30)' }, { status: 400 });
  }

  const user = await getServerUser();
  const email = customerEmail.toLowerCase().trim();

  // ── Create order record (status=pending, payment=pending) ─────────
  let orderId: string | null = null;

  if (supabaseAdmin) {
    const { data: order, error: orderErr } = await supabaseAdmin
      .from('orders')
      .insert({
        customer_email: email,
        customer_name: customerName.trim(),
        address_line1: addressLine1.trim(),
        city: city.trim(),
        postcode: postcode.toUpperCase().trim(),
        subtotal,
        shipping,
        total,
        status: 'pending',
        payment_status: 'pending',
        user_id: user?.id ?? null,
      })
      .select()
      .single();

    if (orderErr) {
      console.error('Order insert error:', orderErr);
      return NextResponse.json({ error: 'Failed to create order record' }, { status: 500 });
    }

    orderId = order.id;

    await supabaseAdmin.from('order_items').insert(
      items.map((item) => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price_at_purchase: item.unitPrice,
        selected_color: item.selectedColorHex ?? null,
        selected_image_id: item.selectedImageId ?? null,
      }))
    );
  }

  // ── Create Stripe PaymentIntent ────────────────────────────────────
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(total * 100), // integer pence
    currency: 'gbp',
    automatic_payment_methods: { enabled: true },
    receipt_email: email,
    metadata: {
      orderId: orderId ?? 'no-db',
      customerEmail: email,
    },
    // Idempotency is handled by Stripe's own deduplication on the PI object.
  });

  // Attach the Stripe PI ID to the order so the webhook can find it
  if (orderId && supabaseAdmin) {
    await supabaseAdmin
      .from('orders')
      .update({ stripe_payment_intent_id: paymentIntent.id })
      .eq('id', orderId);
  }

  return NextResponse.json({
    clientSecret: paymentIntent.client_secret,
    orderId,
  });
}
