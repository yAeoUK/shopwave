
'use client';

import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { AuthProvider } from '@/contexts/auth-context';
import { ProductProvider } from '@/contexts/product-context';
import { CartProvider } from '@/contexts/cart-context';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import { SettingsProvider } from '@/contexts/settings-context';
import { LanguageProvider, useLanguage } from '@/contexts/language-context';
import { useEffect } from 'react';
import { LoadingBar } from '@/components/loading-bar';
import { Suspense } from 'react';

// This metadata will not be applied because of 'use client'.
// For this to work, we would need to restructure the layout further,
// but for this fix, we will focus on resolving the immediate error.
// export const metadata: Metadata = {
//   title: 'ShopWave - Modern E-Commerce',
//   description: 'Your one-stop shop for the latest and greatest products.',
// };

function AppDirection({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale } = useLanguage();
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);
  
  return <>{children}</>;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className="h-full">
      <head>
        <title>ShopWave - Modern E-Commerce</title>
        <meta name="description" content="Your one-stop shop for the latest and greatest products." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased flex flex-col min-h-screen', 'bg-background')}>
        <Suspense fallback={null}>
            <LoadingBar />
        </Suspense>
        <SettingsProvider>
          <AuthProvider>
            <ProductProvider>
              <CartProvider>
                <LanguageProvider>
                  <AppDirection>
                    <Header />
                    <main className="flex-1">{children}</main>
                    <Footer />
                    <Toaster />
                  </AppDirection>
                </LanguageProvider>
              </CartProvider>
            </ProductProvider>
          </AuthProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
