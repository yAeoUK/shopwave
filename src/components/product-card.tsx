'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/contexts/cart-context';
import type { Product } from '@/lib/types';
import { ShoppingCart } from 'lucide-react';
import { cn, slugify } from '@/lib/utils';
import { useParams } from 'next/navigation';
import { useTranslation } from '@/contexts/language-context';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact';
  className?: string;
}

export function ProductCard({ product, variant = 'default', className }: ProductCardProps) {
  const { addToCart } = useCart();
  const { t } = useTranslation();
  const firstImage = product.imageUrls[0];
  const params = useParams();
  const storeName = params.store_name as string;

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id);
  };
  
  const productUrl = `/${storeName}/products/${slugify(product.name)}-${product.id}`;

  if (variant === 'compact') {
    return (
      <Link href={productUrl} className="block group">
        <div className="flex items-start gap-4 p-2 rounded-lg hover:bg-card transition-colors">
          <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
            <Image
              src={firstImage?.url || 'https://placehold.co/80x80'}
              alt={product.name}
              fill
              sizes="80px"
              data-ai-hint={firstImage?.hint}
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-sm">{product.name}</h3>
            <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
             <Button
                variant="outline"
                size="sm"
                className="mt-2 h-8"
                onClick={handleAddToCart}
            >
                <ShoppingCart className="mr-2 h-4 w-4" /> {t('store.add_button')}
            </Button>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Card className={cn("flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-lg", className)}>
      <CardHeader className="p-0">
        <Link href={productUrl} className="block">
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={firstImage?.url || 'https://placehold.co/600x400'}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={firstImage?.hint}
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <CardTitle className="text-lg">
            <Link href={productUrl} className="hover:text-primary transition-colors">{product.name}</Link>
        </CardTitle>
        <CardDescription className="mt-2 line-clamp-2 text-sm">{product.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
        <Button onClick={handleAddToCart}>
          <ShoppingCart className="mr-2 h-4 w-4" /> {t('store.add_to_cart')}
        </Button>
      </CardFooter>
    </Card>
  );
}
