'use client';

import { CartDrawer } from './cart-drawer';
import { Logo } from './logo';
import { usePathname } from 'next/navigation';
import { NavMenu } from './nav-menu';
import { AdminSidebar } from './admin/admin-sidebar';
import { Button } from './ui/button';
import { PanelLeft } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';

export function Header() {
  const pathname = usePathname();

  const isSaaSPage = pathname === '/';
  const isAdminPage = pathname.startsWith('/admin');

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center">
        {isAdminPage && (
          <div className="md:hidden mr-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button size="icon" variant="outline">
                  <PanelLeft className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64">
                <AdminSidebar />
              </SheetContent>
            </Sheet>
          </div>
        )}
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
