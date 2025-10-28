
import type { Product } from './types';
import { slugify } from './utils';

const API_URL = import.meta.env.VITE_API_URL || '';

async function handleResponse(res: Response) {
    if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: 'An unknown error occurred.' }));
        throw new Error(errorData.message || `Request failed with status ${res.status}`);
    }
    return res.json();
}

type GetProductsFilters = {
    store?: string;
    query?: string;
    category?: string;
    subcategory?: string;
};

export async function getProducts(filters?: GetProductsFilters, locale: string = 'en'): Promise<Product[]> {
    if (!filters?.store) return [];
    const url = new URL(`${API_URL}/api/products`);
    
    url.searchParams.append('store', slugify(filters.store));
    if (filters.query) url.searchParams.append('q', filters.query);
    if (filters.category) url.searchParams.append('category', filters.category);
    if (filters.subcategory) url.searchParams.append('subcategory', filters.subcategory);

    try {
        const res = await fetch(url.toString(), {
            headers: { 'Accept-Language': locale }
        });
        return await handleResponse(res);
    } catch (e: any) {
        console.error("Failed to fetch products:", e.message);
        throw new Error(`Network error: ${e.message}`);
    }
}

export async function getProductById(id: string, locale: string = 'en'): Promise<Product | undefined> {
    try {
        const res = await fetch(`${API_URL}/api/products/${id}`, {
            headers: { 'Accept-Language': locale }
        });
        return await handleResponse(res);
    } catch (e: any) {
        console.error(`Failed to fetch product ${id}:`, e.message);
        throw new Error(`Network error: ${e.message}`);
    }
}

export async function addProduct(product: Omit<Product, 'id'> & { storeId: string }, locale: string): Promise<Product> {
    try {
        const res = await fetch(`${API_URL}/api/products`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept-Language': locale
            },
            body: JSON.stringify(product),
        });
        return await handleResponse(res);
    } catch (e: any) {
        console.error('Failed to add product:', e.message);
        throw new Error(`Network error: ${e.message}`);
    }
}

export async function updateProduct(id: string, updates: Partial<Product> & { storeId: string }, locale: string): Promise<Product> {
    try {
        const res = await fetch(`${API_URL}/api/products/${id}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Accept-Language': locale
            },
            body: JSON.stringify(updates),
        });
        return await handleResponse(res);
    } catch (e: any) {
        console.error(`Failed to update product ${id}:`, e.message);
        throw new Error(`Network error: ${e.message}`);
    }
}

export async function deleteProduct(id: string, locale: string): Promise<any> {
    try {
        const res = await fetch(`${API_URL}/api/products/${id}`, {
            method: 'DELETE',
            headers: { 'Accept-Language': locale }
        });
        return await handleResponse(res);
    } catch (e: any) {
        console.error(`Failed to delete product ${id}:`, e.message);
        throw new Error(`Network error: ${e.message}`);
    }
}
