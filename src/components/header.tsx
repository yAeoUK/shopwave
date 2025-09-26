'use client';

import { useAuth } from '@/contexts/auth-context';
import { AuthButtons } from './auth/auth-buttons';
import { UserNav } from './auth/user-nav';
import { CartDrawer } from './cart-drawer';
import { Logo } from './logo';
import { usePathname } from 'next/navigation';
import { NavMenu } from './nav-menu';

export function Header() {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();

  const isSaaSPage = pathname === '/';

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center">
        <Logo />
        <div className='ml-10 hidden md:flex'>
          {!isSaaSPage && <NavMenu />}
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            {!isSaaSPage && (
              <>
                <CartDrawer />
                {isAuthenticated ? <UserNav /> : <AuthButtons />}
              </>
            )}
            <div className='md:hidden'>
              {!isSaaSPage && <NavMenu />}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
