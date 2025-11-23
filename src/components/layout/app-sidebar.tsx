'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  CircuitBoard,
  LayoutDashboard,
  Package,
  FileText,
  Settings,
  BrainCircuit,
  Shield,
} from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { useAuth } from '@/hooks/use-auth';

const AppSidebar = () => {
  const pathname = usePathname();
  const { user } = useAuth();

  const isAdminPage = pathname.startsWith('/dashboard/admin');

  const menuItems =
    user?.role === 'admin'
      ? [{ href: '/dashboard/admin', label: 'Admin Overview', icon: Shield }]
      : [
          { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { href: '/dashboard/batches', label: 'Batches', icon: Package },
          { href: '/dashboard/reports', label: 'Reports', icon: FileText },
          {
            href: '/dashboard/forecaster',
            label: 'Forecaster',
            icon: BrainCircuit,
          },
        ];

  if (isAdminPage && user?.role !== 'admin') {
    // Don't render sidebar content if a non-admin stumbles upon an admin page
    // The layout will redirect them away anyway.
    return (
       <Sidebar className="border-r">
          <SidebarHeader className="p-4">
            <Link href="/dashboard" className="flex items-center gap-2">
              <CircuitBoard className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold text-foreground">CircuLite</h1>
            </Link>
          </SidebarHeader>
        </Sidebar>
    );
  }


  return (
    <Sidebar className="border-r">
      <SidebarHeader className="p-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <CircuitBoard className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold text-foreground">CircuLite</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-4">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  className="w-full"
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
         <SidebarMenu>
            <SidebarMenuItem>
                <Link href="/dashboard/settings" passHref>
                    <SidebarMenuButton isActive={pathname === '/dashboard/settings'} className="w-full">
                        <Settings className="h-5 w-5" />
                        <span>Settings</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
