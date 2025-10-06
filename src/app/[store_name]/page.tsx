
'use client';

import { ProductCard } from '@/components/product-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useProducts } from '@/contexts/product-context';
import { Suspense, useState, useMemo, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Product } from '@/lib/types';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useRouter, useParams } from 'next/navigation';
import { useTranslation } from '@/contexts/language-context';

function ProductGridSkeleton() {
  return (
    <div className="space-y-8">
       {/* Skeleton for new sections */}
      <div>
        <Skeleton className="h-8 w-1/4 mb-4" />
        <div className="flex gap-6">
            <Skeleton className="h-[350px] w-1/4 rounded-xl" />
            <Skeleton className="h-[350px] w-1/4 rounded-xl" />
            <Skeleton className="h-[350px] w-1/4 rounded-xl" />
        </div>
      </div>
       <div>
        <Skeleton className="h-8 w-1/4 mb-4" />
        <div className="flex gap-6">
            <Skeleton className="h-[350px] w-1/4 rounded-xl" />
            <Skeleton className="h-[350px] w-1/4 rounded-xl" />
            <Skeleton className="h-[350px] w-1/4 rounded-xl" />
        </div>
      </div>
      {/* Skeleton for categories */}
      {Array.from({ length: 2 }).map((_, i) => (
        <div key={i}>
          <Skeleton className="h-8 w-1/4 mb-4" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, j) => (
              <div key={j} className="flex flex-col space-y-3">
                <Skeleton className="h-[225px] w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-4/5" />
                  <Skeleton className="h-4 w-3/5" />
                </div>
                <div className="flex justify-between items-center pt-2">
                  <Skeleton className="h-6 w-1/4" />
                  <Skeleton className="h-10 w-2/5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ProductGrid() {
  const { products } = useProducts();
  const router = useRouter();
  const params = useParams();
  const storeName = params.store_name as string;
  const { t } = useTranslation();

  const featuredProducts = useMemo(() => products.filter(p => p.isFeatured), [products]);
  const latestProducts = useMemo(() => products.slice(-4).reverse(), [products]);

  const productsByCategory = useMemo(() => {
    return products.reduce((acc, product) => {
      (acc[product.category] = acc[product.category] || []).push(product);
      return acc;
    }, {} as Record<string, Product[]>);
  }, [products]);
  
  const categories = useMemo(() => Object.keys(productsByCategory), [productsByCategory]);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const searchQuery = formData.get('search') as string;
    router.push(`/${storeName}/search?q=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className='space-y-12'>
       <form onSubmit={handleSearchSubmit} className="relative w-full max-w-lg mx-auto mb-12">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
            name="search"
            placeholder={t('store.search_placeholder')}
            className="pl-10 h-12 text-base"
        />
        <Button type="submit" className="sr-only">Search</Button>
      </form>

      <div className="space-y-12">
          <section>
              <h2 className="text-3xl font-bold tracking-tight text-foreground mb-6">{t('store.featured_products')}</h2>
              <Carousel opts={{ align: "start", loop: true }} className="w-full">
                  <CarouselContent>
                      {featuredProducts.map(product => (
                          <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                              <div className="p-1 h-full">
                                  <ProductCard product={product} className="h-full" />
                              </div>
                          </CarouselItem>
                      ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden lg:flex" />
                  <CarouselNext className="hidden lg:flex" />
              </Carousel>
          </section>

          <section>
              <h2 className="text-3xl font-bold tracking-tight text-foreground mb-6">{t('store.latest_arrivals')}</h2>
              <Carousel opts={{ align: "start", loop: true }} className="w-full">
                  <CarouselContent>
                      {latestProducts.map(product => (
                          <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                              <div className="p-1 h-full">
                                  <ProductCard product={product} className="h-full" />
                              </div>
                          </CarouselItem>
                      ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden lg:flex" />
                  <CarouselNext className="hidden lg:flex" />
              </Carousel>
          </section>

          {categories.map(category => (
               <div key={category} className="scroll-mt-32">
                  <h2 className="text-3xl font-bold tracking-tight text-foreground mb-6">
                    <Link href={`/${storeName}/category/${encodeURIComponent(category)}`} className="hover:text-primary transition-colors">
                        {category}
                    </Link>
                  </h2>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {productsByCategory[category].slice(0, 4).map(product => (
                          <ProductCard key={product.id} product={product} />
                      ))}
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const { t } = useTranslation();
  return (
    <div className="container py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {t('store.discover_collection')}
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          {t('store.browse_curated')}
        </p>
      </div>

      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductGrid />
      </Suspense>
    </div>
  );
}
