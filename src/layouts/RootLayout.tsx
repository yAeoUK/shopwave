
import { cn } from '@/lib/utils';
import { AuthProvider } from '@/contexts/auth-context';
import { ProductProvider } from '@/contexts/product-context';
import { CartProvider } from '@/contexts/cart-context';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import { SettingsProvider } from '@/contexts/settings-context';
import { LanguageProvider, useLanguage } from '@/contexts/language-context';
import { useEffect, Suspense } from 'react';
import { LoadingBar } from '@/components/loading-bar';
import { Outlet } from 'react-router-dom';

function AppDirection({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale } = useLanguage();
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';

    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = locale === 'ar' 
      ? 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap' 
      : 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
    document.head.appendChild(fontLink);

    return () => {
      document.head.removeChild(fontLink);
    };
  }, [locale]);
  
  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <div className={cn('font-body antialiased flex flex-col min-h-screen', 'bg-background')}>
        <Suspense fallback={null}>
            <LoadingBar />
        </Suspense>
        <LanguageProvider>
          <AuthProvider>
            <SettingsProvider>
              <ProductProvider>
                <CartProvider>
                    <AppDirection>
                      <Header />
                      <main className="flex-1"><Outlet /></main>
                      <Footer />
                      <Toaster />
                    </AppDirection>
                </CartProvider>
              </ProductProvider>
            </SettingsProvider>
          </AuthProvider>
        </LanguageProvider>
    </div>
  );
}
