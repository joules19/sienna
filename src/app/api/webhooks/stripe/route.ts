import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { supabaseAdmin } from '@/lib/supabase-admin';

// Must run in Node.js runtime to read the raw request body for signature verification.
export const runtime = 'nodejs';

export async function POST(request: Request) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripeKey || !webhookSecret) {
    return NextResponse.json({ error: 'Stripe not configured' }, { status: 503 });
  }

  const stripe = new Stripe(stripeKey);
  const rawBody = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    // constructEvent verifies the HMAC signature — rejects tampered payloads.
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  if (!supabaseAdmin) {
    // No DB — acknowledge receipt so Stripe doesn't retry.
    return NextResponse.json({ received: true, note: 'no-db' });
  }

  try {
    switch (event.type) {
      case 'payment_intent.succeeded': {
        const pi = event.data.object as Stripe.PaymentIntent;
        await supabaseAdmin
          .from('orders')
          .update({ payment_status: 'paid', status: 'confirmed' })
          .eq('stripe_payment_intent_id', pi.id);
        break;
      }

      case 'payment_intent.processing': {
        const pi = event.data.object as Stripe.PaymentIntent;
        await supabaseAdmin
          .from('orders')
          .update({ payment_status: 'processing' })
          .eq('stripe_payment_intent_id', pi.id);
        break;
      }

      case 'payment_intent.payment_failed': {
        const pi = event.data.object as Stripe.PaymentIntent;
        await supabaseAdmin
          .from('orders')
          .update({ payment_status: 'failed' })
          .eq('stripe_payment_intent_id', pi.id);
        break;
      }

      case 'charge.refunded': {
        const charge = event.data.object as Stripe.Charge;
        if (charge.payment_intent) {
          await supabaseAdmin
            .from('orders')
            .update({ payment_status: 'refunded', status: 'cancelled' })
            .eq('stripe_payment_intent_id', charge.payment_intent as string);
        }
        break;
      }

      // Future: handle dispute.created, etc.
    }
  } catch (err) {
    console.error('Webhook DB update error:', err);
    // Return 200 so Stripe doesn't retry — log for manual investigation.
  }

  return NextResponse.json({ received: true });
}
