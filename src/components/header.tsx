
import { CartDrawer } from './cart-drawer';
import { Logo } from './logo';
import { useLocation } from 'react-router-dom';
import { NavMenu } from './nav-menu';
import { AdminSidebar } from './admin/admin-sidebar';
import { Button } from './ui/button';
import { PanelLeft, Languages } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { UserNav } from './auth/user-nav';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLanguage } from '@/contexts/language-context';

export function Header() {
  const location = useLocation();
  const pathname = location.pathname;
  const [mobileAdminNavOpen, setMobileAdminNavOpen] = useState(false);
  const { setLocale } = useLanguage();

  const isHomePage = pathname === '/';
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
                <div className="flex w-full items-center justify-end space-x-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="icon">
                          <Languages className="h-5 w-5" />
                          <span className="sr-only">Change language</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setLocale('en')}>
                          English
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setLocale('ar')}>
                          العربية
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
          {!isHomePage && <NavMenu />}
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4 md:flex-initial md:ml-4">
          <nav className="flex items-center space-x-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <Languages className="h-5 w-5" />
                  <span className="sr-only">Change language</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLocale('en')}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLocale('ar')}>
                  العربية
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            {!isHomePage && (
              <>
                <CartDrawer />
              </>
            )}
            <div className='md:hidden'>
              {!isHomePage && <NavMenu />}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
