import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function POST(request: Request) {
  if (!supabaseAdmin) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 });
  const body = await request.json();

  const { data, error } = await supabaseAdmin
    .from('color_variants')
    .insert({
      product_id: body.productId,
      color_hex: body.colorHex,
      color_name: body.colorName,
      price_modifier: body.priceModifier ?? 0,
      in_stock: body.inStock ?? true,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
