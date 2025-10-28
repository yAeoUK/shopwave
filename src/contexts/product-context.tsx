
'use client';

import type { Product } from '@/lib/types';
import { getProducts, addProduct as apiAddProduct, updateProduct as apiUpdateProduct, deleteProduct as apiDeleteProduct } from '@/lib/products';
import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from './auth-context';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from './language-context';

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
  const { toast } = useToast();
  const storeName = params.store_name as string;
  const { locale } = useLanguage();

  const fetchProducts = useCallback(async () => {
    if (!storeName) return;
    setIsLoading(true);
    try {
        const fetchedProducts = await getProducts({ store: storeName }, locale);
        setProducts(fetchedProducts);
    } catch(e: any) {
        toast({
            variant: "destructive",
            title: "Failed to load products",
            description: e.message || "There was a problem with the network.",
        });
    } finally {
        setIsLoading(false);
    }
  }, [storeName, toast, locale]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const addProduct = async (productData: Omit<Product, 'id' | 'storeId'>) => {
    if (!user?.storeId) {
        toast({ variant: "destructive", title: "Authentication error", description: "You must be logged in to add a product."});
        return;
    };
    try {
        await apiAddProduct({ ...productData, storeId: user.storeId }, locale);
        await fetchProducts();
        toast({ title: "Product added", description: `"${productData.name}" has been successfully created.` });
    } catch (e: any) {
        toast({
            variant: "destructive",
            title: "Failed to add product",
            description: e.message || "An unexpected error occurred.",
        });
    }
  };

  const updateProduct = async (id: string, updates: Partial<Product>) => {
    if (!user?.storeId) {
        toast({ variant: "destructive", title: "Authentication error", description: "You must be logged in to update a product."});
        return;
    };
    const product = products.find(p => p.id === id);
    if(product) {
        try {
            await apiUpdateProduct(id, { ...product, ...updates, storeId: user.storeId }, locale);
            await fetchProducts();
            toast({ title: "Product updated", description: `"${product.name}" has been successfully updated.` });
        } catch (e: any) {
            toast({
                variant: "destructive",
                title: "Failed to update product",
                description: e.message || "An unexpected error occurred.",
            });
        }
    }
  };

  const deleteProduct = async (id: string) => {
    try {
        await apiDeleteProduct(id, locale);
        await fetchProducts();
        toast({ title: "Product deleted", description: "The product has been successfully deleted." });
    } catch (e: any) {
        toast({
            variant: "destructive",
            title: "Failed to delete product",
            description: e.message || "An unexpected error occurred.",
        });
    }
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
