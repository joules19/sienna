import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

// POST: add an image record (after uploading file to Storage separately)
export async function POST(request: Request) {
  if (!supabaseAdmin) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 });
  const body = await request.json();

  const { data, error } = await supabaseAdmin
    .from('product_images')
    .insert({
      product_id: body.productId,
      url: body.url,
      alt: body.alt,
      sort_order: body.sortOrder ?? 0,
      price_modifier: body.priceModifier ?? 0,
      is_primary: body.isPrimary ?? false,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
