
import type { Product } from './types';
import { slugify } from './utils';

const API_URL = process.env.ROOT_URL || '';

type GetProductsFilters = {
    store?: string;
    query?: string;
    category?: string;
    subcategory?: string;
};

export async function getProducts(filters?: GetProductsFilters): Promise<Product[]> {
    if (!filters?.store) return [];
    const url = new URL(`${API_URL}/api/products`);
    
    url.searchParams.append('store', slugify(filters.store));
    if (filters.query) url.searchParams.append('q', filters.query);
    if (filters.category) url.searchParams.append('category', filters.category);
    if (filters.subcategory) url.searchParams.append('subcategory', filters.subcategory);

    const res = await fetch(url.toString());
    if (!res.ok) {
        console.error("Failed to fetch products", await res.text());
        return [];
    }
    return res.json();
}

export async function getProductById(id: string): Promise<Product | undefined> {
    const res = await fetch(`${API_URL}/api/products/${id}`);
    if (!res.ok) {
        return undefined;
    }
    return res.json();
}

export async function addProduct(product: Omit<Product, 'id'> & { storeId: string }): Promise<Product> {
    const res = await fetch(`${API_URL}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
    });
    if (!res.ok) {
        throw new Error('Failed to add product');
    }
    return res.json();
}

export async function updateProduct(id: string, updates: Partial<Product> & { storeId: string }): Promise<Product | null> {
    const res = await fetch(`${API_URL}/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
    });
    if (!res.ok) {
        return null;
    }
    return res.json();
}

export async function deleteProduct(id: string): Promise<boolean> {
    const res = await fetch(`${API_URL}/api/products/${id}`, {
        method: 'DELETE',
    });
    return res.ok;
}
