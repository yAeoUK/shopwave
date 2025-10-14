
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
import { cn } from '@/lib/utils';
import { useTranslation, useLanguage } from '@/contexts/language-context';
import { useToast } from '@/hooks/use-toast';

function ProductDetailSkeleton() {
    return (
        <div className="container py-12">
             <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                <div>
                    <Skeleton className="aspect-video w-full rounded-lg" />
                    <div className="mt-4 grid grid-cols-5 gap-4">
                        {Array.from({length: 4}).map((_, i) => (
                            <Skeleton key={i} className="aspect-square w-full rounded-md" />
                        ))}
                    </div>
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
  const { slug, store_name } = useParams<{ slug: string, store_name: string }>();
  const { t } = useTranslation();
  const { locale } = useLanguage();
  const { toast } = useToast();
  const id = slug?.split('-').pop();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (id) {
      const fetchProduct = async () => {
        setLoading(true);
        try {
            const fetchedProduct = await getProductById(id, locale);
            setProduct(fetchedProduct || null);
            setSelectedImage(0);
        } catch (e: any) {
            toast({
                variant: 'destructive',
                title: t('store.product_not_found'),
                description: e.message
            });
            setProduct(null);
        } finally {
            setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, locale, toast, t]);

  if (loading) {
    return <ProductDetailSkeleton />;
  }

  if (!product) {
    return (
      <div className="container text-center py-20">
        <h1 className="text-3xl font-bold">{t('store.product_not_found')}</h1>
        <p className="text-muted-foreground mt-2">{t('store.product_not_found_desc')}</p>
        <Button asChild className='mt-6'>
            <Link href={`/${store_name}`}>{t('store.go_to_homepage')}</Link>
        </Button>
      </div>
    );
  }
  
  const currentImage = product.imageUrls[selectedImage];

  return (
    <div className="container py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div>
            <div className="relative aspect-video overflow-hidden rounded-lg shadow-lg">
                <Image
                    src={currentImage.url}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    data-ai-hint={currentImage.hint}
                    className="object-cover"
                />
            </div>
            {product.imageUrls.length > 1 && (
                <div className="mt-4 grid grid-cols-5 gap-4">
                    {product.imageUrls.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedImage(index)}
                            className={cn(
                                "relative aspect-square overflow-hidden rounded-md transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                                selectedImage === index ? "ring-2 ring-primary ring-offset-2" : "hover:opacity-80"
                            )}
                        >
                            <Image
                                src={image.url}
                                alt={`Thumbnail ${index + 1}`}
                                fill
                                sizes="20vw"
                                data-ai-hint={image.hint}
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-2 text-3xl font-medium text-foreground">${product.price.toFixed(2)}</p>
          <Separator className="my-6" />
          <div className="space-y-4 text-base text-muted-foreground">
            <h2 className="text-xl font-semibold text-foreground">{t('store.description')}</h2>
            <p>{product.description}</p>
          </div>
          <div className="mt-auto pt-8">
            <Button size="lg" className="w-full sm:w-auto" onClick={() => addToCart(product.id)}>
              <ShoppingCart className="mr-2 h-5 w-5" /> {t('store.add_to_cart')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
