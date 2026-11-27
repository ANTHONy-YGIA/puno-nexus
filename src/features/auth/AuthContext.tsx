import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../../lib/supabase';
import { translateAuthError } from './authErrors';

export interface Profile {
  id: string;
  display_name: string;
  role: 'user' | 'admin';
  created_at: string;
}

interface AuthCtx {
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  available: boolean;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName: string) => Promise<'session' | 'confirm'>;
  signOut: () => Promise<void>;
  resendConfirmation: (email: string) => Promise<void>;
  requestPasswordReset: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
  reloadProfile: () => Promise<void>;
}

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async (s: Session | null) => {
    if (!supabase || !s) {
      setProfile(null);
      return;
    }
    const { data } = await supabase.from('profiles').select('id,display_name,role,created_at').eq('id', s.user.id).maybeSingle();
    setProfile((data as Profile | null) ?? null);
  }, []);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    supabase.auth.getSession().then(async ({ data }) => {
      setSession(data.session);
      await loadProfile(data.session);
      setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      // diferido para no bloquear el callback de auth
      setTimeout(() => void loadProfile(s), 0);
    });
    return () => data.subscription.unsubscribe();
  }, [loadProfile]);

  const value = useMemo<AuthCtx>(
    () => ({
      session,
      profile,
      loading,
      available: !!supabase,
      isAdmin: profile?.role === 'admin',
      signIn: async (email, password) => {
        if (!supabase) throw new Error('Autenticación no disponible en modo respaldo');
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw new Error(translateAuthError(error.message, error.status));
      },
      resendConfirmation: async (email) => {
        if (!supabase) throw new Error('Autenticación no disponible en modo respaldo');
        const { error } = await supabase.auth.resend({ type: 'signup', email, options: { emailRedirectTo: window.location.origin } });
        if (error) throw new Error(translateAuthError(error.message, error.status));
      },
      requestPasswordReset: async (email) => {
        if (!supabase) throw new Error('Autenticación no disponible en modo respaldo');
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/restablecer` });
        if (error) throw new Error(translateAuthError(error.message, error.status));
      },
      updatePassword: async (password) => {
        if (!supabase) throw new Error('Autenticación no disponible en modo respaldo');
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw new Error(translateAuthError(error.message, error.status));
      },
      signUp: async (email, password, displayName) => {
        if (!supabase) throw new Error('Autenticación no disponible en modo respaldo');
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { display_name: displayName }, emailRedirectTo: window.location.origin },
        });
        if (error) throw new Error(translateAuthError(error.message, error.status));
        return data.session ? 'session' : 'confirm';
      },
      signOut: async () => {
        await supabase?.auth.signOut();
      },
      reloadProfile: () => loadProfile(session),
    }),
    [session, profile, loading, loadProfile],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAuth fuera de AuthProvider');
  return c;
}
