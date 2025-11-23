"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import type { User } from '@/lib/types';
import { mockBusinessUser, mockAdminUser } from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (role: 'business' | 'admin') => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user in localStorage
    try {
      const storedUser = localStorage.getItem('circulite-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Could not parse user from localStorage", error);
      localStorage.removeItem('circulite-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (role: 'business' | 'admin') => {
    setLoading(true);
    const userToLogin = role === 'admin' ? mockAdminUser : mockBusinessUser;
    localStorage.setItem('circulite-user', JSON.stringify(userToLogin));
    setUser(userToLogin);
    setLoading(false);
  };

  const logout = () => {
    localStorage.removeItem('circulite-user');
    setUser(null);
  };

  const value = { user, loading, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
