'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { User } from '@/lib/types';
import { useRouter, useParams } from 'next/navigation';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { slugify } from '@/lib/utils';
import { useSettings } from './settings-context';

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  isAuthenticated: boolean | undefined;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const adminUser: User = {
  id: '1',
  name: 'Admin User',
  email: 'admin@shopwave.com',
  isAdmin: true,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useLocalStorage<User | null>('admin-user', null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>(undefined);
  const router = useRouter();
  const params = useParams();
  const { settings } = useSettings();

  useEffect(() => {
    // This simulates checking a token from local storage on mount
    const timer = setTimeout(() => {
        // In a real app, you'd verify a token here.
        setIsAuthenticated(!!user && user.isAdmin);
    }, 200);
    return () => clearTimeout(timer);
  }, [user]);

  const login = (email: string) => {
    const storeName = params.store_name as string;
    if (email.toLowerCase() === adminUser.email) {
      setUser(adminUser);
      setIsAuthenticated(true);
      router.push(`/${storeName}/admin`);
    } else {
      // In a real app, you'd show an error message.
      // For this demo, we'll just deny login.
      alert('Invalid credentials');
    }
  };

  const logout = () => {
    const storeName = slugify(settings.storeName);
    setUser(null);
    setIsAuthenticated(false);
    router.push(`/${storeName}/admin/login`);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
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
