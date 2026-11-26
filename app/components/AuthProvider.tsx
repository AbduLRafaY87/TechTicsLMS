'use client';

import { createContext, useContext, useState, useEffect, useRef, ReactNode, useCallback } from 'react';
import { UserRole } from '../../lib/api';
import { getSupabaseClient } from '../../lib/supabase';
import { cache, TTL } from '../../lib/cache';

const AUTH_CACHE_KEY = (id: string) => `auth:me:${id}`;
const AUTH_USER_CACHE_KEY = 'auth:current_user';
const profileRequests = new Map<string, Promise<AuthUser>>();

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string | null;
  bio?: string | null;
  phone?: string | null;
  createdAt: string;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

function mapProfile(profile: Record<string, unknown>): AuthUser {
  return {
    id: String(profile.id),
    name: String(profile.name ?? ''),
    email: String(profile.email ?? ''),
    role: profile.role as UserRole,
    avatar: typeof profile.avatar === 'string' ? profile.avatar : null,
    bio: typeof profile.bio === 'string' ? profile.bio : null,
    phone: typeof profile.phone === 'string' ? profile.phone : null,
    createdAt: String(profile.created_at ?? new Date().toISOString()),
  };
}

function loadProfile(userId: string): Promise<AuthUser> {
  const pendingRequest = profileRequests.get(userId);
  if (pendingRequest) return pendingRequest;

  const request = (async () => {
    const { data, error } = await getSupabaseClient()
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return mapProfile(data as Record<string, unknown>);
  })();

  profileRequests.set(userId, request);
  const clearPendingRequest = () => {
    if (profileRequests.get(userId) === request) {
      profileRequests.delete(userId);
    }
  };
  void request.then(clearPendingRequest, clearPendingRequest);
  return request;
}

function cacheProfile(user: AuthUser) {
  cache.set(AUTH_USER_CACHE_KEY, user, TTL.PROFILE);
  cache.set(AUTH_CACHE_KEY(user.id), user, TTL.PROFILE);
}

function clearUserCache(userId?: string) {
  cache.invalidate(AUTH_USER_CACHE_KEY);
  if (!userId) return;
  cache.invalidatePrefix(`auth:me:${userId}`);
  cache.invalidatePrefix(`profile:${userId}`);
  cache.invalidatePrefix(`dashboard:${userId}`);
  cache.invalidatePrefix(`progress:${userId}`);
  cache.invalidatePrefix(`attendance:${userId}`);
  cache.invalidatePrefix(`assignments:${userId}`);
  cache.invalidatePrefix(`discussions:${userId}`);
  cache.invalidatePrefix('teacher:');
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const userRef = useRef<AuthUser | null>(null);
  const authRequestId = useRef(0);
  const setCurrentUser = useCallback((nextUser: AuthUser | null) => {
    userRef.current = nextUser;
    setUser(nextUser);
  }, []);

  useEffect(() => {
    let active = true;
    let initialSessionHandled = false;
    let pendingUserId: string | null = null;
    const supabase = getSupabaseClient();

    const hydrate = async (userId: string | null) => {
      if (!userId) {
        authRequestId.current += 1;
        pendingUserId = null;
        if (active) {
          setCurrentUser(null);
          setLoading(false);
        }
        return;
      }

      if (userRef.current?.id === userId) {
        setLoading(false);
        return;
      }
      if (pendingUserId === userId) return;

      pendingUserId = userId;
      const requestId = ++authRequestId.current;
      setCurrentUser(null);
      setLoading(true);

      try {
        const profile = await loadProfile(userId);
        if (active && authRequestId.current === requestId) {
          cacheProfile(profile);
          setCurrentUser(profile);
        }
      } catch (error) {
        console.error('Unable to load the signed-in user profile:', error);
        if (active && authRequestId.current === requestId) {
          setCurrentUser(null);
        }
      } finally {
        if (active && authRequestId.current === requestId) {
          pendingUserId = null;
          setLoading(false);
        }
      }
    };

    const scheduleHydration = (userId: string | null) => {
      const requestId = ++authRequestId.current;
      window.setTimeout(() => {
        if (active && authRequestId.current === requestId) void hydrate(userId);
      }, 0);
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === 'INITIAL_SESSION') {
        if (initialSessionHandled) return;
        initialSessionHandled = true;
        scheduleHydration(session?.user.id ?? null);
      } else if (event === 'SIGNED_OUT') {
        authRequestId.current += 1;
        pendingUserId = null;
        clearUserCache(userRef.current?.id);
        setCurrentUser(null);
        setLoading(false);
      } else if (event === 'SIGNED_IN' && session?.user.id) {
        const signedInUserId = session.user.id;
        if (userRef.current?.id === signedInUserId || pendingUserId === signedInUserId) return;
        scheduleHydration(signedInUserId);
      }
    });

    return () => {
      active = false;
      authRequestId.current += 1;
      subscription.unsubscribe();
    };
  }, [setCurrentUser]);

  const login = useCallback(async (email: string, password: string): Promise<AuthUser> => {
    setCurrentUser(null);
    cache.invalidate(AUTH_USER_CACHE_KEY);
    const { data, error } = await getSupabaseClient().auth.signInWithPassword({ email, password });
    if (error) throw error;
    if (!data.user) throw new Error('Supabase did not return a signed-in user.');

    let profile: AuthUser;
    try {
      profile = await loadProfile(data.user.id);
    } catch (profileError) {
      const { error: signOutError } = await getSupabaseClient().auth.signOut();
      if (signOutError) {
        console.error('Unable to clear the incomplete Supabase session:', signOutError);
      }
      throw profileError;
    }
    cacheProfile(profile);
    setCurrentUser(profile);
    return profile;
  }, [setCurrentUser]);

  const register = useCallback(async (
    name: string,
    email: string,
    password: string,
    role: UserRole,
  ): Promise<void> => {
    if (role !== 'STUDENT') {
      throw new Error('Public registration is limited to student accounts.');
    }

    setCurrentUser(null);
    cache.invalidate(AUTH_USER_CACHE_KEY);
    const { data, error } = await getSupabaseClient().auth.signUp({
      email,
      password,
      options: {
        data: { name },
        emailRedirectTo: `${window.location.origin}/verify-email`,
      },
    });
    if (error) throw error;
    if (!data.user) throw new Error('Supabase did not create an account.');

    if (data.session) {
      const { error: signOutError } = await getSupabaseClient().auth.signOut();
      if (signOutError) throw signOutError;
    }
  }, [setCurrentUser]);

  const logout = async () => {
    const { error } = await getSupabaseClient().auth.signOut();
    if (error) throw error;
    clearUserCache(user?.id);
    setCurrentUser(null);
  };

  const refreshUser = useCallback(async () => {
    const { data, error } = await getSupabaseClient().auth.getUser();
    if (error) throw error;
    if (!data.user) {
      setCurrentUser(null);
      return;
    }

    const profile = await loadProfile(data.user.id);
    cacheProfile(profile);
    setCurrentUser(profile);
  }, [setCurrentUser]);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
