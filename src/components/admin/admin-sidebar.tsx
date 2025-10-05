
'use client';

import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';
import { Home, Package, Settings, Tags, User } from 'lucide-react';
import { Logo } from '../logo';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/auth-context';
import { UserNav } from '../auth/user-nav';
import { Separator } from '../ui/separator';
import { useTranslation } from '@/contexts/language-context';

export function AdminSidebar({ onLinkClick }: { onLinkClick?: () => void }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const params = useParams();
  const storeName = params.store_name as string;
  const { t } = useTranslation();

  const navItems = [
    { href: `/${storeName}/admin`, label: t('admin.dashboard'), icon: Home },
    { href: `/${storeName}/admin/products`, label: t('admin.products'), icon: Package },
    { href: `/${storeName}/admin/categories`, label: t('admin.categories'), icon: Tags },
    { href: `/${storeName}/admin/settings`, label: t('admin.settings'), icon: Settings },
  ];

  return (
    <div className="text-card-foreground flex h-full max-h-screen flex-col gap-2 bg-card md:border-r">
      <div className="flex h-16 items-center border-b px-6">
        <Logo />
      </div>
      <div className="flex-1 overflow-y-auto py-2">
        <nav className="grid items-start px-4 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== `/${storeName}/admin` && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                  isActive && 'bg-muted text-primary'
                )}
                onClick={onLinkClick}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="mt-auto space-y-4 p-4">
        <Separator />
        <div className="flex items-center gap-4">
          <UserNav />
          <div className="hidden text-sm md:block">
            <p className="font-semibold">{user?.name}</p>
            <p className="text-muted-foreground">{user?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
