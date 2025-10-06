
import productData from './placeholder-images.json';
import type { Product } from './types';

const API_URL = process.env.ROOT_URL;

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


export async function getProducts(): Promise<Product[]> {
    const res = await fetch(`${API_URL}/products`);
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
