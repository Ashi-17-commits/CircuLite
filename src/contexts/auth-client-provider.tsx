'use client';

import { ReactNode } from 'react';
import { AuthProvider } from '@/contexts/auth-provider';

export function AuthClientProvider({ children }: { children: ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
