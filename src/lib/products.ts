import productData from './placeholder-images.json';
import type { Product } from './types';

let products: Product[] = productData.products;

// Simulate a database delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getProducts(): Promise<Product[]> {
  await delay(100);
  return products;
}

export async function getProductById(id: string): Promise<Product | undefined> {
  await delay(50);
  return products.find(p => p.id === id);
}

export async function addProduct(product: Omit<Product, 'id'>): Promise<Product> {
  await delay(100);
  const newProduct: Product = {
    ...product,
    id: (products.length + 1).toString(), // Simple ID generation
  };
  products.push(newProduct);
  return newProduct;
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
  await delay(100);
  const productIndex = products.findIndex(p => p.id === id);
  if (productIndex === -1) {
    return null;
  }
  products[productIndex] = { ...products[productIndex], ...updates };
  return products[productIndex];
}

export async function deleteProduct(id: string): Promise<boolean> {
  await delay(100);
  const initialLength = products.length;
  products = products.filter(p => p.id !== id);
  return products.length < initialLength;
}
