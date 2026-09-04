'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { User } from '@supabase/supabase-js';

const LOCAL_ADMIN_KEY = 'minis_kitchen_admin_session';

export function useAdminAuth(requireAuth = true) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;

    async function checkAuth() {
      if (isSupabaseConfigured) {
        try {
          const { data } = await supabase.auth.getSession();
          if (data.session?.user) {
            if (isMounted) {
              setUser(data.session.user);
              setIsAuthenticated(true);
              setIsLoading(false);
            }
            return;
          }
        } catch (e) {
          console.error('Session check failed', e);
        }
      }

      // Check local dev fallback session
      if (typeof window !== 'undefined') {
        const localSession = localStorage.getItem(LOCAL_ADMIN_KEY);
        if (localSession) {
          if (isMounted) {
            setIsAuthenticated(true);
            setIsLoading(false);
          }
          return;
        }
      }

      if (isMounted) {
        setIsAuthenticated(false);
        setIsLoading(false);
        if (requireAuth) {
          router.replace('/admin/login');
        }
      }
    }

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, [requireAuth, router]);

  const logout = async () => {
    setIsLoading(true);
    if (isSupabaseConfigured) {
      try {
        await supabase.auth.signOut();
      } catch (e) {
        console.error('Logout error', e);
      }
    }
    if (typeof window !== 'undefined') {
      localStorage.removeItem(LOCAL_ADMIN_KEY);
    }
    setIsAuthenticated(false);
    setIsLoading(false);
    router.replace('/admin/login');
  };

  return { user, isLoading, isAuthenticated, logout };
}
