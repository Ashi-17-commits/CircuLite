import type { Metadata } from 'next';
import './globals.css';
import { AuthClientProvider } from '@/contexts/auth-client-provider';
import { Toaster } from '@/components/ui/toaster';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'CircuLite Dashboard',
  description: 'Circularity-as-a-Service for Small Businesses',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <AuthClientProvider>
          {children}
          <Toaster />
        </AuthClientProvider>
      </body>
    </html>
  );
}
