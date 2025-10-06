
import productData from './placeholder-images.json';
import type { Product } from './types';

const getProductsFromStorage = (): Product[] => {
    if (typeof window === 'undefined') {
        return productData.products;
    }
    try {
        const storedProducts = window.localStorage.getItem('products');
        if (storedProducts) {
            return JSON.parse(storedProducts);
        } else {
            const initialProducts = productData.products.map(p => ({
                ...p,
                // @ts-ignore
                imageUrl: p.imageUrl || (p.imageUrls && p.imageUrls[0]?.url),
                // @ts-ignore
                imageHint: p.imageHint || (p.imageUrls && p.imageUrls[0]?.hint),
                isFeatured: p.isFeatured || false,
            }));
            window.localStorage.setItem('products', JSON.stringify(initialProducts));
            return initialProducts;
        }
    } catch (error) {
        console.error("Failed to read products from localStorage", error);
        return productData.products;
    }
};

const saveProductsToStorage = (products: Product[]) => {
    if (typeof window !== 'undefined') {
        try {
            window.localStorage.setItem('products', JSON.stringify(products));
        } catch (error) {
            console.error("Failed to save products to localStorage", error);
        }
    }
}

// Simulate a database delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getProducts(): Promise<Product[]> {
  await delay(100);
  return getProductsFromStorage();
}

export async function getProductById(id: string): Promise<Product | undefined> {
  await delay(50);
  const products = getProductsFromStorage();
  const product = products.find(p => p.id === id);
  if (!product) return undefined;
  return {
    ...product,
    // @ts-ignore
    imageUrl: product.imageUrl || (product.imageUrls && product.imageUrls[0]?.url),
    // @ts-ignore
    imageHint: product.imageHint || (product.imageUrls && product.imageUrls[0]?.hint),
    isFeatured: product.isFeatured || false,
  }
}

export async function addProduct(product: Omit<Product, 'id'>): Promise<Product> {
  await delay(100);
  const products = getProductsFromStorage();
  const newProduct: Product = {
    ...product,
    id: (products.length + 1 + Math.random()).toString(), // Simple ID generation
  };
  const updatedProducts = [...products, newProduct];
  saveProductsToStorage(updatedProducts);
  return newProduct;
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
  await delay(100);
  const products = getProductsFromStorage();
  const productIndex = products.findIndex(p => p.id === id);
  if (productIndex === -1) {
    return null;
  }
  products[productIndex] = { ...products[productIndex], ...updates };
  saveProductsToStorage(products);
  return products[productIndex];
}

export async function deleteProduct(id: string): Promise<boolean> {
  await delay(100);
  const products = getProductsFromStorage();
  const initialLength = products.length;
  const updatedProducts = products.filter(p => p.id !== id);
  const changed = updatedProducts.length < initialLength;
  if (changed) {
    saveProductsToStorage(updatedProducts);
  }
  return changed;
}
