'use client';

import { CartDrawer } from './cart-drawer';
import { Logo } from './logo';
import { usePathname } from 'next/navigation';
import { NavMenu } from './nav-menu';

export function Header() {
  const pathname = usePathname();

  const isSaaSPage = pathname === '/';
  const isAdminPage = pathname.startsWith('/admin');

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center">
        <Logo />
        <div className='ml-10 hidden md:flex'>
          {!isSaaSPage && !isAdminPage && <NavMenu />}
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            {!isSaaSPage && !isAdminPage && (
              <>
                <CartDrawer />
              </>
            )}
            <div className='md:hidden'>
              {!isSaaSPage && !isAdminPage && <NavMenu />}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
