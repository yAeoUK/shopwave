
'use client';

import { ProductCard } from '@/components/product-card';
import { Skeleton } from '@/components/ui/skeleton';
import { getProducts } from '@/lib/products';
import { Product } from '@/lib/types';
import { useSearchParams, useParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { useTranslation, useLanguage } from '@/contexts/language-context';
import { useToast } from '@/hooks/use-toast';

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
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const searchParams = useSearchParams();
  const params = useParams();
  const storeName = params.store_name as string;
  const { t } = useTranslation();
  const { locale } = useLanguage();
  const { toast } = useToast();
  const query = searchParams.get('q') || '';

  useEffect(() => {
    const fetchSearchedProducts = async () => {
        setIsLoading(true);
        if (query && storeName) {
            try {
                const fetchedProducts = await getProducts({ store: storeName, query }, locale);
                setProducts(fetchedProducts);
            } catch(e: any) {
                toast({
                    variant: 'destructive',
                    title: 'Search Failed',
                    description: e.message || 'Could not fetch search results.'
                })
            }
        } else {
            setProducts([]);
        }
        setIsLoading(false);
    };
    fetchSearchedProducts();
  }, [query, storeName, locale, toast]);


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
          {t('store.found_matching_products', { count: products.length })}
        </p>
      </div>
      {products.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map(product => (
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
