'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  register: (name: string, email: string) => void;
  isAuthenticated: boolean | undefined;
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
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>(undefined);
  const router = useRouter();

  useEffect(() => {
    // This simulates checking a token from local storage on mount
    const timer = setTimeout(() => {
        // For demo, we just assume they are not logged in initially
        // In a real app, you'd verify a token here.
        setIsAuthenticated(!!user);
    }, 200);
    return () => clearTimeout(timer);
  }, [user]);

  const login = (email: string) => {
    if (email.toLowerCase() === adminUser.email) {
      setUser(adminUser);
      setIsAuthenticated(true);
      router.push('/admin');
    } else {
      setUser({ ...regularUser, email, name: email.split('@')[0] });
      setIsAuthenticated(true);
      router.push('/shopwave');
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    router.push('/shopwave');
  };

  const register = (name: string, email: string) => {
     setUser({
      id: Math.random().toString(36).substring(7),
      name,
      email,
      isAdmin: false,
    });
    setIsAuthenticated(true);
    router.push('/shopwave');
  };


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
