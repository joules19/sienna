import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { getServerUser } from '@/lib/supabase-server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const productId = parseInt(searchParams.get('productId') ?? '');

  if (!productId) {
    return NextResponse.json({ error: 'productId is required' }, { status: 400 });
  }

  if (!supabaseAdmin) {
    return NextResponse.json({
      reviews: [],
      stats: { average: 0, count: 0, distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } },
    });
  }

  const { data: reviews, error } = await supabaseAdmin
    .from('product_reviews')
    .select('*')
    .eq('product_id', productId)
    .eq('is_approved', true)
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const list = reviews ?? [];
  const count = list.length;
  const average =
    count > 0
      ? Math.round((list.reduce((s, r) => s + r.rating, 0) / count) * 10) / 10
      : 0;
  const distribution: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  list.forEach((r) => {
    distribution[r.rating] = (distribution[r.rating] ?? 0) + 1;
  });

  return NextResponse.json({ reviews: list, stats: { average, count, distribution } });
}

export async function POST(request: Request) {
  const body = await request.json();
  const {
    productId,
    rating,
    title,
    body: reviewBody,
    reviewerName,
    reviewerEmail,
  } = body;

  // Input validation
  if (!productId || !rating || !reviewBody || !reviewerName) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }
  if (typeof rating !== 'number' || rating < 1 || rating > 5) {
    return NextResponse.json({ error: 'Rating must be 1–5' }, { status: 400 });
  }
  if (typeof reviewBody !== 'string' || reviewBody.trim().length < 10) {
    return NextResponse.json({ error: 'Review must be at least 10 characters' }, { status: 400 });
  }
  if (typeof reviewerName !== 'string' || reviewerName.trim().length < 2) {
    return NextResponse.json({ error: 'Name is too short' }, { status: 400 });
  }
  if (reviewerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reviewerEmail)) {
    return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
  }

  if (!supabaseAdmin) {
    return NextResponse.json({ id: 'static-mode', message: 'Review submitted (static mode)' }, { status: 201 });
  }

  const user = await getServerUser();

  // Prevent duplicate reviews from authenticated users
  if (user) {
    const { data: existing } = await supabaseAdmin
      .from('product_reviews')
      .select('id')
      .eq('product_id', productId)
      .eq('user_id', user.id)
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        { error: 'You have already reviewed this product' },
        { status: 409 }
      );
    }
  }

  // Check verified purchase (only for authenticated users)
  let isVerifiedPurchase = false;
  if (user) {
    const { data: orderItem } = await supabaseAdmin
      .from('order_items')
      .select('id, orders!inner(customer_email, payment_status)')
      .eq('product_id', productId)
      .eq('orders.customer_email', user.email!)
      .eq('orders.payment_status', 'paid')
      .maybeSingle();
    isVerifiedPurchase = !!orderItem;
  }

  const { data, error } = await supabaseAdmin
    .from('product_reviews')
    .insert({
      product_id: productId,
      user_id: user?.id ?? null,
      reviewer_name: reviewerName.trim(),
      reviewer_email: reviewerEmail?.trim() ?? null,
      rating,
      title: title?.trim() || null,
      body: reviewBody.trim(),
      is_verified_purchase: isVerifiedPurchase,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json(data, { status: 201 });
}
