
'use client';

import type { Product } from '@/lib/types';
import { getProducts, addProduct as apiAddProduct, updateProduct as apiUpdateProduct, deleteProduct as apiDeleteProduct } from '@/lib/products';
import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { useAuth } from './auth-context';

interface ProductContextType {
  products: Product[];
  isLoading: boolean;
  addProduct: (product: Omit<Product, 'id' | 'storeId'>) => Promise<void>;
  updateProduct: (id: string, updates: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const params = useParams();
  const { user } = useAuth();
  const storeName = params.store_name as string;

  const fetchProducts = useCallback(async () => {
    if (!storeName) return;
    setIsLoading(true);
    const fetchedProducts = await getProducts({ store: storeName });
    setProducts(fetchedProducts);
    setIsLoading(false);
  }, [storeName]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const addProduct = async (productData: Omit<Product, 'id' | 'storeId'>) => {
    if (!user?.storeId) return;
    await apiAddProduct({ ...productData, storeId: user.storeId });
    await fetchProducts();
  };

  const updateProduct = async (id: string, updates: Partial<Product>) => {
    if (!user?.storeId) return;
    const product = products.find(p => p.id === id);
    if(product) {
        await apiUpdateProduct(id, { ...product, ...updates, storeId: user.storeId });
        await fetchProducts();
    }
  };

  const deleteProduct = async (id: string) => {
    await apiDeleteProduct(id);
    await fetchProducts();
  };

  return (
    <ProductContext.Provider value={{ products, isLoading, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}
