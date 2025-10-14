
'use client';

import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import type { User } from '@/lib/types';
import { useRouter, useParams, usePathname } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  isAuthenticated: boolean | undefined;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const params = useParams();
  const pathname = usePathname();

  const fetchUser = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/user');
      if (res.ok) {
        const userData = await res.json();
        setUser(userData);
        setIsAuthenticated(true);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    } catch (error) {
      setUser(null);
      setIsAuthenticated(false);
      console.error('Failed to fetch user', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const login = async (email: string, password?: string) => {
    const storeName = params.store_name as string;
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, storeName }),
      });

      if (res.ok) {
        const userData = await res.json();
        setUser(userData);
        setIsAuthenticated(true);
        router.push(`/${storeName}/admin`);
        return { success: true };
      } else {
        const errorData = await res.json();
        setUser(null);
        setIsAuthenticated(false);
        return { success: false, message: errorData.message || 'Invalid credentials' };
      }
    } catch (error: any) {
      console.error('Login failed', error);
      return { success: false, message: error.message || 'A network error occurred.' };
    }
  };

  const logout = async () => {
    const storeName = params.store_name as string;
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout failed', error);
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      if (storeName) {
        router.push(`/${storeName}/admin/login`);
      } else {
        router.push('/');
      }
    }
  };

  useEffect(() => {
    if (isLoading) return; // Don't redirect while checking auth state
    
    const storeName = params.store_name as string;
    if (!storeName) return;

    const loginPath = `/${storeName}/admin/login`;
    const isLoginPage = pathname === loginPath;

    if (!isAuthenticated && !isLoginPage && pathname.includes(`/${storeName}/admin`)) {
      router.replace(loginPath);
    }

  }, [isAuthenticated, isLoading, router, pathname, params.store_name]);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
