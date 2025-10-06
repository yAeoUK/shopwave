
'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useProducts } from '@/contexts/product-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import Image from 'next/image';
import { Badge } from '../ui/badge';
import { ProductTableActions } from './product-table-actions';
import { Button } from '../ui/button';
import { PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { ProductForm } from './product-form';
import type { Product } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { useTranslation } from '@/contexts/language-context';
import { Switch } from '@/components/ui/switch';

function ProductTableSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center space-x-4 p-2">
            <Skeleton className="h-12 w-12 rounded-md" />
            <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-1/4" />
            </div>
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-8 w-8" />
        </div>
      ))}
    </div>
  )
}

export function ProductTable() {
  const { products, isLoading, updateProduct } = useProducts();
  const { t } = useTranslation();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };
  
  const handleFeatureToggle = async (product: Product) => {
    await updateProduct(product.id, { isFeatured: !product.isFeatured });
  };


  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>{t('admin.products')}</CardTitle>
              <CardDescription>{t('admin.manage_products')}</CardDescription>
            </div>
            <Button size="sm" onClick={handleAddProduct}>
              <PlusCircle className="mr-2 h-4 w-4" />
              {t('admin.add_product')}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">{t('admin.image')}</TableHead>
                <TableHead>{t('admin.name')}</TableHead>
                <TableHead>{t('admin.category')}</TableHead>
                <TableHead className="hidden md:table-cell">{t('admin.price')}</TableHead>
                <TableHead>{t('admin.featured')}</TableHead>
                <TableHead>
                  <span className="sr-only">{t('admin.actions')}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6}>
                    <ProductTableSkeleton />
                  </TableCell>
                </TableRow>
              ) : products.length > 0 ? (
                products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="hidden sm:table-cell">
                      <Image
                        alt={product.name}
                        className="aspect-square rounded-md object-cover"
                        height="64"
                        src={product.imageUrls[0]?.url || 'https://placehold.co/64x64'}
                        width="64"
                        data-ai-hint={product.imageUrls[0]?.hint}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{product.category}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">${product.price.toFixed(2)}</TableCell>
                    <TableCell>
                      <Switch
                        checked={product.isFeatured}
                        onCheckedChange={() => handleFeatureToggle(product)}
                        aria-label={t('admin.toggle_featured')}
                      />
                    </TableCell>
                    <TableCell>
                        <ProductTableActions product={product} onEdit={handleEditProduct} />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    {t('admin.no_products_found')}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <ProductForm 
        product={editingProduct}
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />
    </>
  );
}
