/**
 * Browser-side Supabase client singleton.
 *
 * Responsibility:
 * - Provide a single shared Supabase client for the admin island.
 */

import { createClient } from '@supabase/supabase-js';
import type { Database } from '../../../infrastructure/supabase/database.types';
import type { TypedSupabaseClient } from '../../../infrastructure/supabase/client';

let browserClient: TypedSupabaseClient | null = null;

export function getBrowserClient(): TypedSupabaseClient {
  if (!browserClient) {
    browserClient = createClient<Database>(
      import.meta.env.PUBLIC_SUPABASE_URL,
      import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    );
  }
  return browserClient;
}
