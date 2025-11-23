"use client";

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

export function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();

  const handleLogin = (role: 'business' | 'admin') => {
    login(role);
    const redirectPath = role === 'admin' ? '/admin' : '/dashboard';
    router.replace(redirectPath);
  };
  
  const GoogleIcon = () => (
      <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
          <path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 111.2 512 0 400.8 0 264.8 0 128.8 111.2 17.8 244 17.8c70.4 0 129.5 27.9 175.3 72.3l-68.8 68.2C314.9 125.9 282.4 110 244 110c-79.6 0-144.1 64.4-144.1 144.8s64.5 144.8 144.1 144.8c93.9 0 119-72.2 122.6-106.5H244v-85.4h244z"></path>
      </svg>
  );

  return (
    <div className="grid gap-6">
       <Button variant="outline" onClick={() => handleLogin('business')}>
        <GoogleIcon />
        Sign in with Google
      </Button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
            <Separator />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>
      
      <form onSubmit={(e) => { e.preventDefault(); handleLogin('business'); }} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="user@example.com" defaultValue="contact@ecothreads.com" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" defaultValue="password123" />
        </div>
        <Button type="submit">Sign In as Business</Button>
      </form>

      <Button variant="secondary" onClick={() => handleLogin('admin')}>
        Sign In as Admin
      </Button>
    </div>
  );
}
