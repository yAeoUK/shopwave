'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { useCart } from '@/contexts/cart-context';
import type { CartItem, Product } from '@/lib/types';
import { UpdateItemQuantityButtons } from './update-item-quantity-buttons';
import { useTranslation } from '@/contexts/language-context';

interface CartItemProps {
  item: CartItem & { product: Product | undefined };
}

export function CartItemComponent({ item }: CartItemProps) {
  const { removeFromCart, updateQuantity } = useCart();
  const { t } = useTranslation();
  const { product, quantity } = item;

  if (!product) {
    return null; // Or a loading/error state
  }

  const handleQuantityChange = (newQuantity: number) => {
    updateQuantity(product.id, newQuantity);
  };
  
  const firstImage = product.imageUrls[0];

  return (
    <div className="flex items-start gap-4 py-4">
      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md">
        <Image
          src={firstImage?.url || 'https://placehold.co/96x96'}
          alt={product.name}
          fill
          sizes="96px"
          data-ai-hint={firstImage?.hint}
          className="object-cover"
        />
      </div>

      <div className="flex-1">
        <div className="flex justify-between">
          <div>
            <h3 className="font-medium">{product.name}</h3>
            <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => removeFromCart(product.id)}
            aria-label={t('cart.remove_item')}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <UpdateItemQuantityButtons quantity={quantity} onQuantityChange={handleQuantityChange} />
          <p className="font-medium">${(product.price * quantity).toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
