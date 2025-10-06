
'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { User } from '@/lib/types';
import { useRouter, useParams } from 'next/navigation';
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
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>(undefined);
  const router = useRouter();
  const params = useParams();
  const { settings } = useSettings();

  useEffect(() => {
    // In a real app, you'd verify a session/token here.
    // For this demo, we assume the user is logged out on refresh.
    setIsAuthenticated(!!user && user.isAdmin);
  }, [user]);

  const login = (email: string) => {
    const storeName = params.store_name as string;
    // This simulates a backend API call for authentication
    if (email.toLowerCase() === adminUser.email) {
      setUser(adminUser);
      setIsAuthenticated(true);
      router.push(`/${storeName}/admin`);
    } else {
      alert('Invalid credentials');
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  const logout = () => {
    const storeName = slugify(settings.storeName);
    // This simulates logging out from the backend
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
