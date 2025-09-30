'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Home, Package, Settings, Tags, User } from 'lucide-react';
import { Logo } from '../logo';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/auth-context';
import { UserNav } from '../auth/user-nav';
import { Separator } from '../ui/separator';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: Home },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: Tags },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <div className="hidden border-r bg-card text-card-foreground md:block w-64">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-16 items-center border-b px-6">
          <Logo />
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          <nav className="grid items-start px-4 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                    isActive && 'bg-muted text-primary'
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="mt-auto p-4 space-y-4">
            <Separator />
            <div className='flex items-center gap-4'>
                 <UserNav />
                 <div className='text-sm'>
                     <p className='font-semibold'>{user?.name}</p>
                     <p className='text-muted-foreground'>{user?.email}</p>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
}
