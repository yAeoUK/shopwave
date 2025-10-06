
import productData from './placeholder-images.json';
import type { Product } from './types';

const API_URL = process.env.ROOT_URL;

type GetProductsFilters = {
    query?: string;
    category?: string;
    subcategory?: string;
};

export async function getProducts(filters?: GetProductsFilters): Promise<Product[]> {
    const url = new URL(`${API_URL}/products`);
    if (filters) {
        if(filters.query) url.searchParams.append('q', filters.query);
        if(filters.category) url.searchParams.append('category', filters.category);
        if(filters.subcategory) url.searchParams.append('subcategory', filters.subcategory);
    }
    const res = await fetch(url.toString());
    if (!res.ok) {
        throw new Error('Failed to fetch products');
    }
    return res.json();
}

export async function getProductById(id: string): Promise<Product | undefined> {
    const res = await fetch(`${API_URL}/products/${id}`);
    if (!res.ok) {
        return undefined;
    }
    return res.json();
}

export async function addProduct(product: Omit<Product, 'id'>): Promise<Product> {
    const res = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
    });
    if (!res.ok) {
        throw new Error('Failed to add product');
    }
    return res.json();
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
    const res = await fetch(`${API_URL}/products/${id}`, {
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
    const res = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE',
    });
    return res.ok;
}
