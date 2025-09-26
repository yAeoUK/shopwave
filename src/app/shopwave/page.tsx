'use client';

import { ProductCard } from '@/components/product-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useProducts } from '@/contexts/product-context';
import { Suspense, useState, useMemo, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Product } from '@/lib/types';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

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
  const [searchTerm, setSearchTerm] = useState('');
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const featuredProducts = useMemo(() => products.slice(0, 4), [products]);
  const latestProducts = useMemo(() => products.slice(-4).reverse(), [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  const productsByCategory = useMemo(() => {
    return filteredProducts.reduce((acc, product) => {
      (acc[product.category] = acc[product.category] || []).push(product);
      return acc;
    }, {} as Record<string, Product[]>);
  }, [filteredProducts]);

  const categories = useMemo(() => {
    // Filter out categories that have no products after search
    return Object.keys(productsByCategory).filter(cat => productsByCategory[cat].length > 0);
  }, [productsByCategory]);

  const handleTabClick = (category: string) => {
    categoryRefs.current[category]?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
    });
  }

  return (
    <div className='space-y-12'>
        <section>
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-6">Featured Products</h2>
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
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-6">Latest Arrivals</h2>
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


      <div className="sticky top-16 bg-background/95 py-4 z-10 -mx-4 px-4 border-t border-b">
          <div className="container mx-auto px-0 flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    placeholder="Search products..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
             {categories.length > 0 && (
                 <Tabs defaultValue={categories[0]} className="w-full sm:w-auto">
                    <TabsList className="grid w-full grid-cols-2 sm:w-auto sm:grid-flow-col">
                        {categories.map(category => (
                        <TabsTrigger key={category} value={category} onClick={() => handleTabClick(category)}>{category}</TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
             )}
          </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="space-y-12">
            {categories.map(category => (
                 <div key={category} ref={el => categoryRefs.current[category] = el} className="scroll-mt-32">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground mb-6">{category}</h2>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {productsByCategory[category].map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold">No Products Found</h2>
          <p className="text-muted-foreground mt-2">Try adjusting your search or filter.</p>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="container py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Discover Our Collection
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          Browse our curated selection of high-quality products.
        </p>
      </div>

      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductGrid />
      </Suspense>
    </div>
  );
}
