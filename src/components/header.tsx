'use client';

import { CartDrawer } from './cart-drawer';
import { Logo } from './logo';
import { usePathname } from 'next/navigation';
import { NavMenu } from './nav-menu';
import { AdminSidebar } from './admin/admin-sidebar';
import { Button } from './ui/button';
import { PanelLeft } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { UserNav } from './auth/user-nav';
import { useState } from 'react';

export function Header() {
  const pathname = usePathname();
  const [mobileAdminNavOpen, setMobileAdminNavOpen] = useState(false);

  const isSaaSPage = pathname === '/';
  const isAdminPage = pathname.includes('/admin');

  if (isAdminPage) {
     return (
        <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
            <div className="container flex h-16 items-center">
                 <div className="md:hidden mr-4">
                    <Sheet open={mobileAdminNavOpen} onOpenChange={setMobileAdminNavOpen}>
                    <SheetTrigger asChild>
                        <Button size="icon" variant="outline">
                        <PanelLeft className="h-5 w-5" />
                        <span className="sr-only">Toggle Menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="p-0 w-64">
                        <AdminSidebar onLinkClick={() => setMobileAdminNavOpen(false)} />
                    </SheetContent>
                    </Sheet>
                </div>
                <div className="flex w-full items-center justify-end">
                    <UserNav />
                </div>
            </div>
        </header>
     )
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center">
        <Logo />
        <div className='ml-auto hidden md:flex'>
          {!isSaaSPage && <NavMenu />}
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4 md:flex-initial md:ml-4">
          <nav className="flex items-center space-x-2">
            {!isSaaSPage && (
              <>
                <CartDrawer />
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
