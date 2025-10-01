'use client';

import { ProductCard } from '@/components/product-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useProducts } from '@/contexts/product-context';
import { Product } from '@/lib/types';
import { useSearchParams } from 'next/navigation';
import { Suspense, useMemo } from 'react';
import { useTranslation } from '@/contexts/language-context';

function SearchResultsSkeleton() {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex flex-col space-y-3">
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
    );
  }

function SearchResults() {
  const { products, isLoading } = useProducts();
  const searchParams = useSearchParams();
  const { t } = useTranslation();
  const query = searchParams.get('q') || '';

  const filteredProducts = useMemo(() => {
    if (!query) {
      return [];
    }
    return products.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );
  }, [products, query]);

  if (isLoading) {
    return <SearchResultsSkeleton />;
  }

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {t('store.search_results_for')} &quot;{query}&quot;
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          {t('store.found_matching_products', { count: filteredProducts.length })}
        </p>
      </div>
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold">{t('store.no_products_found')}</h2>
          <p className="text-muted-foreground mt-2">
            {t('store.no_products_match')}
          </p>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
    return (
        <div className='container py-8'>
            <Suspense fallback={<SearchResultsSkeleton />}>
                <SearchResults />
            </Suspense>
        </div>
    )
}
