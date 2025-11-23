"use client";

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import { Skeleton } from '@/components/ui/skeleton';
import { SidebarProvider } from '@/components/ui/sidebar';


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace('/login');
    } else if (user.role === 'admin' && !pathname.startsWith('/dashboard/admin')) {
      router.replace('/dashboard/admin');
    } else if (user.role === 'business' && pathname.startsWith('/dashboard/admin')) {
      router.replace('/dashboard');
    }
  }, [user, loading, router, pathname]);

  if (loading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex items-center space-x-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
            </div>
        </div>
      </div>
    );
  }

  // Render a loading state during redirection to prevent flashing of incorrect layout
  if ((user.role === 'admin' && !pathname.startsWith('/dashboard/admin')) ||
      (user.role === 'business' && pathname.startsWith('/dashboard/admin'))) {
      return (
          <div className="flex h-screen w-full items-center justify-center bg-background">
            <p>Redirecting...</p>
          </div>
      );
  }


  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <AppSidebar />
        <main className="flex flex-1 flex-col">
          <Header />
          <div className="flex-1 overflow-auto bg-background p-4 md:p-8">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
