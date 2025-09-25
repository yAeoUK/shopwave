'use client';

import { useCart } from '@/contexts/cart-context';
import { getProductById } from '@/lib/products';
import { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

function ProductDetailSkeleton() {
    return (
        <div className="container py-12">
             <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                <div>
                    <Skeleton className="aspect-video w-full rounded-lg" />
                </div>
                <div className="space-y-4">
                    <Skeleton className="h-10 w-3/4" />
                    <Skeleton className="h-6 w-1/4" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-4/5" />
                    <Skeleton className="h-12 w-48 mt-4" />
                </div>
            </div>
        </div>
    )
}


export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    if (id) {
      const fetchProduct = async () => {
        setLoading(true);
        const fetchedProduct = await getProductById(id);
        setProduct(fetchedProduct || null);
        setLoading(false);
      };
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return <ProductDetailSkeleton />;
  }

  if (!product) {
    return (
      <div className="container text-center py-20">
        <h1 className="text-3xl font-bold">Product Not Found</h1>
        <p className="text-muted-foreground mt-2">The product you are looking for does not exist.</p>
        <Button asChild className='mt-6'>
            <Link href="/">Go to Homepage</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div className="relative aspect-video overflow-hidden rounded-lg shadow-lg">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            data-ai-hint={product.imageHint}
            className="object-cover"
          />
        </div>
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-2 text-3xl font-medium text-foreground">${product.price.toFixed(2)}</p>
          <Separator className="my-6" />
          <div className="space-y-4 text-base text-muted-foreground">
            <h2 className="text-xl font-semibold text-foreground">Description</h2>
            <p>{product.description}</p>
          </div>
          <div className="mt-auto pt-8">
            <Button size="lg" className="w-full sm:w-auto" onClick={() => addToCart(product.id)}>
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
