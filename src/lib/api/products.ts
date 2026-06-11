import { supabase } from '../supabase';
import { ALL_PRODUCTS } from '../data';
import type { Product, Category, ProductImage, ColorVariant } from '../types';

function getStaticByCategory(category: Category): Product[] {
  return ALL_PRODUCTS.filter(p => p.category === category);
}

function getStaticById(id: number): Product | undefined {
  return ALL_PRODUCTS.find(p => p.id === id);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapImageRow(row: any): ProductImage {
  return {
    id: row.id,
    productId: row.product_id ?? 0,
    url: row.url,
    alt: row.alt ?? '',
    sortOrder: row.sort_order ?? 0,
    priceModifier: row.price_modifier ?? 0,
    isPrimary: row.is_primary ?? false,
  };
}

function mapColorRow(row: {
  id: string; product_id: number; color_hex: string; color_name: string;
  price_modifier: number; in_stock: boolean;
}): ColorVariant {
  return {
    id: row.id,
    productId: row.product_id,
    colorHex: row.color_hex,
    colorName: row.color_name,
    priceModifier: row.price_modifier,
    inStock: row.in_stock,
  };
}

function mapProductRow(row: {
  id: number; category: string; brand: string; model: string; specs: string;
  label: string; price: number; old_price: number | null; colors: string[];
  sizes: string[]; in_stock: boolean; rating: number; reviews: number;
  description: string | null; material: string | null; fit: string | null; collection: string | null;
}): Product {
  return {
    id: row.id,
    category: row.category as Category,
    brand: row.brand,
    model: row.model,
    specs: row.specs,
    label: (row.label ?? 'New In') as Product['label'],
    price: row.price,
    oldPrice: row.old_price,
    colors: row.colors ?? [],
    sizes: row.sizes ?? [],
    inStock: row.in_stock,
    rating: row.rating,
    reviews: row.reviews,
    description: row.description ?? undefined,
    material: row.material ?? undefined,
    fit: row.fit ?? undefined,
    collection: row.collection ?? undefined,
  };
}

export async function fetchAllProducts(): Promise<Product[]> {
  if (!supabase) return ALL_PRODUCTS;
  const { data, error } = await supabase
    .from('products')
    .select('*, product_images(id, product_id, url, alt, sort_order, price_modifier, is_primary)')
    .order('id');
  if (error || !data) return ALL_PRODUCTS;
  return data.map(row => {
    const product = mapProductRow(row);
    if (row.product_images?.length > 0) product.images = row.product_images.map(mapImageRow);
    return product;
  });
}

export async function fetchProductsByCategory(category: Category): Promise<Product[]> {
  if (!supabase) return getStaticByCategory(category);
  const { data, error } = await supabase
    .from('products')
    .select('*, product_images(id, product_id, url, alt, sort_order, price_modifier, is_primary)')
    .eq('category', category)
    .order('id');
  if (error || !data) return getStaticByCategory(category);
  return data.map(row => {
    const product = mapProductRow(row);
    if (row.product_images?.length > 0) product.images = row.product_images.map(mapImageRow);
    return product;
  });
}

export async function fetchProductById(id: number): Promise<Product | undefined> {
  if (!supabase) {
    const product = getStaticById(id);
    return product;
  }

  const { data: productData, error: productError } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (productError || !productData) return getStaticById(id);

  const product = mapProductRow(productData);

  const [{ data: imageData }, { data: colorData }] = await Promise.all([
    supabase
      .from('product_images')
      .select('*')
      .eq('product_id', id)
      .order('sort_order'),
    supabase
      .from('color_variants')
      .select('*')
      .eq('product_id', id),
  ]);

  if (imageData && imageData.length > 0) {
    product.images = imageData.map(mapImageRow);
  }
  if (colorData && colorData.length > 0) {
    product.colorVariants = colorData.map(mapColorRow);
  }

  return product;
}

export async function searchProducts(query: string): Promise<Product[]> {
  if (!supabase) {
    const q = query.toLowerCase();
    return ALL_PRODUCTS.filter(p =>
      p.model.toLowerCase().includes(q) ||
      p.specs.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }
  const { data, error } = await supabase
    .from('products')
    .select('*, product_images(id, product_id, url, alt, sort_order, price_modifier, is_primary)')
    .or(`model.ilike.%${query}%,brand.ilike.%${query}%,specs.ilike.%${query}%`);
  if (error || !data) return [];
  return data.map(row => {
    const product = mapProductRow(row);
    if (row.product_images?.length > 0) product.images = row.product_images.map(mapImageRow);
    return product;
  });
}
