'use client';

import { useEffect, useState, useTransition } from 'react';
import { useCart } from '@/contexts/cart-context';
import { getProductRecommendations } from '@/ai/flows/product-recommendations';
import { useProducts } from '@/contexts/product-context';
import type { Product } from '@/lib/types';
import { ProductCard } from './product-card';
import { Wand2 } from 'lucide-react';
import { useTranslation } from '@/contexts/language-context';

export function ProductRecommendations() {
  const { cartItems } = useCart();
  const { products: allProducts } = useProducts();
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [isPending, startTransition] = useTransition();
  const { t } = useTranslation();

  useEffect(() => {
    if (cartItems.length > 0) {
      startTransition(async () => {
        const cartProductNames = cartItems.map(item => item.product?.name).filter(Boolean) as string[];
        if (cartProductNames.length === 0) {
            setRecommendations([]);
            return;
        };

        try {
            const result = await getProductRecommendations({ cartItems: cartProductNames });
            const recommendedProducts = result.recommendedProducts
              .map(name => allProducts.find(p => p.name === name))
              .filter(Boolean) as Product[];
            setRecommendations(recommendedProducts.slice(0, 2)); // Limit to 2 recommendations
        } catch (error) {
            console.error("Failed to get product recommendations:", error);
            setRecommendations([]);
        }

      });
    } else {
      setRecommendations([]);
    }
  }, [cartItems, allProducts]);

  if (cartItems.length === 0 || (!isPending && recommendations.length === 0)) {
    return null;
  }

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Wand2 className="text-accent" />
        {t('cart.you_might_also_like')}
      </h3>
      <div className="mt-4 space-y-4">
        {isPending ? (
          <>
            <div className="flex gap-4 animate-pulse">
                <div className="w-24 h-24 bg-muted rounded-md"></div>
                <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                    <div className="h-8 bg-muted rounded w-1/4 mt-2"></div>
                </div>
            </div>
            <div className="flex gap-4 animate-pulse">
                <div className="w-24 h-24 bg-muted rounded-md"></div>
                <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                    <div className="h-8 bg-muted rounded w-1/4 mt-2"></div>
                </div>
            </div>
          </>
        ) : (
          recommendations.map(product => (
            <div key={product.id}>
              <ProductCard product={product} variant="compact" />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
