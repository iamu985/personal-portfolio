/**
 * Supabase auth hook for the admin island.
 *
 * Responsibility:
 * - Track the signed-in user and whether they are the site owner.
 */

import { useEffect, useState, useCallback } from 'react';
import type { User } from '@supabase/supabase-js';
import { getBrowserClient } from './supabase-browser-client';

export interface AdminAuthState {
  readonly user: User | null;
  readonly isOwner: boolean;
  readonly isLoading: boolean;
  readonly signInWithGitHub: () => Promise<void>;
  readonly signOut: () => Promise<void>;
}

async function checkOwnership(userId: string): Promise<boolean> {
  const { data } = await getBrowserClient()
    .from('admin_users')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle();
  return data !== null;
}

// TODO: add unit tests for this logic
export function useSupabaseAuth(): AdminAuthState {
  const [user, setUser] = useState<User | null>(null);
  const [isOwner, setIsOwner] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const client = getBrowserClient();

    const applyUser = async (nextUser: User | null): Promise<void> => {
      setUser(nextUser);
      setIsOwner(nextUser ? await checkOwnership(nextUser.id) : false);
      setIsLoading(false);
    };

    client.auth.getUser().then(({ data }) => void applyUser(data.user));

    const { data: subscription } = client.auth.onAuthStateChange((_event, session) => {
      void applyUser(session?.user ?? null);
    });

    return () => subscription.subscription.unsubscribe();
  }, []);

  const signInWithGitHub = useCallback(async (): Promise<void> => {
    await getBrowserClient().auth.signInWithOAuth({
      provider: 'github',
      options: { redirectTo: window.location.href },
    });
  }, []);

  const signOut = useCallback(async (): Promise<void> => {
    await getBrowserClient().auth.signOut();
  }, []);

  return { user, isOwner, isLoading, signInWithGitHub, signOut };
}
