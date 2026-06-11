export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      collections: {
        Row: {
          id: number;
          slug: string;
          name: string;
          description: string | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['collections']['Row'], 'id' | 'created_at'> & { id?: number };
        Update: Partial<Database['public']['Tables']['collections']['Insert']>;
      };
      products: {
        Row: {
          id: number;
          category: string;
          brand: string;
          model: string;
          specs: string;
          label: string;
          price: number;
          old_price: number | null;
          colors: string[];
          sizes: string[];
          in_stock: boolean;
          rating: number;
          reviews: number;
          description: string | null;
          material: string | null;
          fit: string | null;
          collection: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['products']['Row'], 'id' | 'created_at'> & { id?: number };
        Update: Partial<Database['public']['Tables']['products']['Insert']>;
      };
      product_images: {
        Row: {
          id: string;
          product_id: number;
          url: string;
          alt: string;
          sort_order: number;
          price_modifier: number;
          is_primary: boolean;
        };
        Insert: Omit<Database['public']['Tables']['product_images']['Row'], 'id'> & { id?: string };
        Update: Partial<Database['public']['Tables']['product_images']['Insert']>;
      };
      color_variants: {
        Row: {
          id: string;
          product_id: number;
          color_hex: string;
          color_name: string;
          price_modifier: number;
          in_stock: boolean;
        };
        Insert: Omit<Database['public']['Tables']['color_variants']['Row'], 'id'> & { id?: string };
        Update: Partial<Database['public']['Tables']['color_variants']['Insert']>;
      };
      size_variants: {
        Row: {
          id: string;
          product_id: number;
          size: string;
          in_stock: boolean;
          stock_qty: number;
        };
        Insert: Omit<Database['public']['Tables']['size_variants']['Row'], 'id'> & { id?: string };
        Update: Partial<Database['public']['Tables']['size_variants']['Insert']>;
      };
      orders: {
        Row: {
          id: string;
          customer_email: string;
          customer_name: string;
          address_line1: string;
          city: string;
          postcode: string;
          subtotal: number;
          shipping: number;
          total: number;
          status: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['orders']['Row'], 'id' | 'created_at'> & { id?: string };
        Update: Partial<Database['public']['Tables']['orders']['Insert']>;
      };
      order_items: {
        Row: {
          id: number;
          order_id: string;
          product_id: number;
          quantity: number;
          price_at_purchase: number;
          selected_color: string | null;
          selected_size: string | null;
          selected_image_id: string | null;
        };
        Insert: Omit<Database['public']['Tables']['order_items']['Row'], 'id'> & { id?: number };
        Update: Partial<Database['public']['Tables']['order_items']['Insert']>;
      };
      product_reviews: {
        Row: {
          id: string;
          product_id: number;
          user_id: string | null;
          author_name: string;
          rating: number;
          body: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['product_reviews']['Row'], 'id' | 'created_at'> & { id?: string };
        Update: Partial<Database['public']['Tables']['product_reviews']['Insert']>;
      };
    };
  };
}
