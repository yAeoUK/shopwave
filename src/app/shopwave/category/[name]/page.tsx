'use client';

import { ProductCard } from '@/components/product-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useProducts } from '@/contexts/product-context';
import { useParams } from 'next/navigation';
import { Suspense, useMemo } from 'react';

function CategoryProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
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

function CategoryProductGrid() {
  const { products, isLoading } = useProducts();
  const params = useParams();
  const categoryName = useMemo(() => {
    const name = params.name as string;
    return decodeURIComponent(name);
  }, [params.name]);

  const categoryProducts = useMemo(() => {
    return products.filter(p => p.category.toLowerCase() === categoryName.toLowerCase());
  }, [products, categoryName]);

  if (isLoading) {
    return <CategoryProductGridSkeleton />;
  }

  return (
    <div>
        <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {categoryName}
            </h1>
            <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
                Browse our collection of {categoryName.toLowerCase()}.
            </p>
        </div>
        {categoryProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {categoryProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        ) : (
            <div className="text-center py-16">
                <h2 className="text-2xl font-semibold">No Products Found</h2>
                <p className="text-muted-foreground mt-2">There are currently no products in this category.</p>
            </div>
        )}
    </div>
  );
}

export default function CategoryPage() {
    return (
        <div className="container py-8">
            <Suspense fallback={<CategoryProductGridSkeleton />}>
                <CategoryProductGrid />
            </Suspense>
        </div>
    );
}
