/**
 * Supabase client factories.
 *
 * Responsibility:
 * - Create typed Supabase clients for public (publishable key) and
 *   server-only (secret key) access.
 */

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

export type TypedSupabaseClient = SupabaseClient<Database>;

function requireEnv(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function createPublicClient(): TypedSupabaseClient {
  return createClient<Database>(
    requireEnv('PUBLIC_SUPABASE_URL', import.meta.env.PUBLIC_SUPABASE_URL),
    requireEnv('PUBLIC_SUPABASE_PUBLISHABLE_KEY', import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY),
  );
}

export function createServiceClient(): TypedSupabaseClient | null {
  const secretKey = import.meta.env.SUPABASE_SECRET_KEY;
  if (!secretKey) {
    return null;
  }
  return createClient<Database>(
    requireEnv('PUBLIC_SUPABASE_URL', import.meta.env.PUBLIC_SUPABASE_URL),
    secretKey,
    { auth: { persistSession: false } },
  );
}
