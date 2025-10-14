
'use client';

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { useProducts } from '@/contexts/product-context';
import { cn, slugify } from '@/lib/utils';
import Link from 'next/link';
import * as React from 'react';
import { useMemo, useEffect, useState } from 'react';
import { ProductCard } from './product-card';
import { Skeleton } from './ui/skeleton';
import { Menu, X } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
import { Logo } from './logo';
import { ScrollArea } from './ui/scroll-area';
import { useIsMobile } from '@/hooks/use-mobile';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { useParams } from 'next/navigation';
import { useTranslation, useLanguage } from '@/contexts/language-context';
import { getAllCategories } from '@/lib/categories';
import type { Category as CategoryType } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';


export function NavMenu() {
  const { products, isLoading } = useProducts();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const isMobile = useIsMobile();
  const params = useParams();
  const { t } = useTranslation();
  const { locale } = useLanguage();
  const { toast } = useToast();
  const storeName = params.store_name as string;
  const [categories, setCategories] = useState<CategoryType[]>([]);

  useEffect(() => {
    async function fetchCategories() {
        if(storeName) {
            try {
                const fetchedCategories = await getAllCategories(storeName, locale);
                setCategories(fetchedCategories);
            } catch(e: any) {
                toast({
                    variant: 'destructive',
                    title: 'Failed to load categories',
                    description: e.message
                })
            }
        }
    }
    fetchCategories();
  }, [storeName, locale, toast]);


  const featuredProducts = useMemo(() => {
    if (isLoading) return [];
    return products.filter(p => p.isFeatured).slice(0, 2);
  }, [products, isLoading]);

  const ListItem = React.forwardRef<React.ElementRef<'a'>, React.ComponentPropsWithoutRef<'a'>>(
    ({ className, title, children, ...props }, ref) => {
      return (
        <li>
          <NavigationMenuLink asChild>
            <a
              ref={ref}
              className={cn(
                'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
                className
              )}
              {...props}
            >
              <div className="text-sm font-medium leading-none">{title}</div>
              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{children}</p>
            </a>
          </NavigationMenuLink>
        </li>
      );
    }
  );
  ListItem.displayName = 'ListItem';

  // Mobile Menu
  if (isMobile) {
    return (
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Open menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-full max-w-sm">
          <div className="flex justify-between items-center py-4 px-6 border-b">
            <Logo />
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
              <X className="h-6 w-6" />
              <span className="sr-only">Close menu</span>
            </Button>
          </div>
          <ScrollArea className="h-[calc(100%-4rem)]">
            <div className="p-6">
                 <Link
                    href={`/${storeName}`}
                    className="block py-2 text-foreground font-semibold"
                    onClick={() => setMobileMenuOpen(false)}
                    >
                    {t('nav.home')}
                </Link>
                <Accordion type="multiple" className="w-full">
                    {categories.map(category => (
                        <AccordionItem value={category.name} key={category.name}>
                             <AccordionTrigger className='hover:no-underline'>
                               <Link
                                  href={`/${storeName}/category/${encodeURIComponent(category.name)}`}
                                  className="block py-2 text-foreground font-semibold"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setMobileMenuOpen(false);
                                  }}
                                >
                                  {category.name}
                                </Link>
                            </AccordionTrigger>
                            <AccordionContent>
                                <ul className="space-y-2 pl-4">
                                {category.subcategories.map(subcategory => (
                                  <li key={subcategory.name}>
                                    <Link
                                      href={`/${storeName}/category/${encodeURIComponent(category.name)}?subcategory=${encodeURIComponent(subcategory.name)}`}
                                      className="block py-2 text-muted-foreground hover:text-foreground"
                                      onClick={() => setMobileMenuOpen(false)}
                                    >
                                      {subcategory.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
            <Link href={`/${storeName}`} legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>{t('nav.home')}</NavigationMenuLink>
            </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>{t('nav.categories')}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
              {categories.map(category => (
                <ListItem
                  key={category.name}
                  title={category.name}
                  href={`/${storeName}/category/${encodeURIComponent(category.name)}`}
                />
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>{t('nav.featured')}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="p-4 md:w-[400px] lg:w-[500px]">
              <h3 className="font-medium text-lg mb-4 px-2">{t('store.featured_products')}</h3>
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-24 w-full" />
                </div>
              ) : (
                <ul className="grid gap-3">
                  {featuredProducts.map(product => (
                    <li key={product.id}>
                      <ProductCard product={product} variant="compact" />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
