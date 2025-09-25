'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/cart-context';
import { CartItemComponent } from './cart-item';
import { ScrollArea } from './ui/scroll-area';
import { ProductRecommendations } from './product-recommendations';
import { useState } from 'react';
import { ClientOnly } from './client-only';

export function CartDrawer() {
  const { cartItems, cartCount, cartTotal } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <ClientOnly
        fallback={
            <Button variant="outline" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="sr-only">Open shopping cart</span>
            </Button>
        }
    >
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              {cartCount}
            </span>
          )}
          <span className="sr-only">Open shopping cart</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col w-full sm:max-w-md">
        <SheetHeader className="pr-10">
          <SheetTitle>Shopping Cart ({cartCount})</SheetTitle>
        </SheetHeader>
        {cartCount > 0 ? (
          <>
            <ScrollArea className="flex-1 -mx-6">
              <div className="px-6">
                {cartItems.map((item) => (
                    <CartItemComponent key={item.id} item={item} />
                ))}
              </div>
            </ScrollArea>
            <Separator />
            <div className="px-6">
                <ProductRecommendations />
            </div>
            <SheetFooter className="mt-auto bg-background py-4 px-6 -mx-6 -mb-6 border-t">
                <div className="w-full space-y-4">
                    <div className="flex justify-between font-semibold text-lg">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled>
                        Proceed to Checkout
                    </Button>
                     <Button variant="outline" className="w-full" onClick={() => setOpen(false)}>
                        Continue Shopping
                    </Button>
                </div>
            </SheetFooter>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <div className="bg-muted rounded-full p-4">
              <ShoppingCart size={48} className="text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold">Your cart is empty</h3>
            <p className="text-muted-foreground">Add some products to get started.</p>
            <Button onClick={() => setOpen(false)}>Continue Shopping</Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
    </ClientOnly>
  );
}
