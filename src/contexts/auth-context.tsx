'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  register: (name: string, email: string) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const adminUser: User = {
  id: '1',
  name: 'Admin User',
  email: 'admin@shopwave.com',
  isAdmin: true,
};

const regularUser: User = {
  id: '2',
  name: 'Test User',
  email: 'user@shopwave.com',
  isAdmin: false,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const login = (email: string) => {
    // Mock login logic
    if (email.toLowerCase() === adminUser.email) {
      setUser(adminUser);
    } else {
      setUser({ ...regularUser, email, name: email.split('@')[0] });
    }
    router.push('/shopwave');
  };

  const logout = () => {
    setUser(null);
    router.push('/shopwave');
  };

  const register = (name: string, email: string) => {
    // Mock registration logic
     setUser({
      id: Math.random().toString(36).substring(7),
      name,
      email,
      isAdmin: false,
    });
    router.push('/shopwave');
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, logout, register, isAuthenticated }}>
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
