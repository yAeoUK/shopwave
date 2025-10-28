
'use client';

import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import type { User } from '@/lib/types';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { useLanguage } from './language-context';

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
  const router = useNavigate();
  const params = useParams();
  const pathname = useLocation().pathname;
  const { locale } = useLanguage();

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
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept-Language': locale,
      },
      body: JSON.stringify({ email, password, storeName }),
    });

    if (res.ok) {
      const userData = await res.json();
      setUser(userData);
      setIsAuthenticated(true);
      router(`/${storeName}/admin`);
      return { success: true };
    } else {
      const errorData = await res.json().catch(() => ({ message: 'An unknown error occurred' }));
      setUser(null);
      setIsAuthenticated(false);
      throw new Error(errorData.message || 'Invalid credentials');
    }
  };

  const logout = async () => {
    const storeName = params.store_name as string;
    try {
      await fetch('/api/auth/logout', { 
          method: 'POST',
          headers: {
            'Accept-Language': locale,
          }
      });
    } catch (error) {
      console.error('Logout failed', error);
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      if (storeName) {
        router(`/${storeName}/admin/login`);
      } else {
        router('/');
      }
    }
  };

  useEffect(() => {
    if (isLoading) return; 
    
    const storeName = params.store_name as string;
    if (!storeName) return;

    const loginPath = `/${storeName}/admin/login`;
    const isLoginPage = pathname === loginPath;

    if (!isAuthenticated && !isLoginPage && pathname.includes(`/${storeName}/admin`)) {
      router(loginPath, { replace: true });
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
