import { createBrowserClient } from '@supabase/ssr';

// @supabase/ssr's createBrowserClient is already a singleton per URL+key,
// so calling this multiple times in the same tab is safe.
export function getSupabaseBrowser() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createBrowserClient(url, key);
}
