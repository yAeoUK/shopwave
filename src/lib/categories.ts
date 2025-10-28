
import type { Category } from './types';
import { slugify } from './utils';

const API_URL = import.meta.env.VITE_API_URL || '';

async function handleResponse(res: Response) {
    if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: 'An unknown error occurred.' }));
        throw new Error(errorData.message || `Request failed with status ${res.status}`);
    }
    return res.json();
}

export async function getAllCategories(storeName?: string, locale: string = 'en'): Promise<Category[]> {
  if (!storeName) return [];
  try {
    const res = await fetch(`${API_URL}/api/categories?store=${slugify(storeName)}`, {
        headers: { 'Accept-Language': locale }
    });
    return await handleResponse(res);
  } catch (e: any) {
    console.error('Failed to fetch categories:', e.message);
    throw new Error(`Network error: ${e.message}`);
  }
}

export async function addCategory(name: string, storeId: string, locale: string): Promise<Category> {
    try {
        const res = await fetch(`${API_URL}/api/categories`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept-Language': locale
            },
            body: JSON.stringify({ name, storeId }),
        });
        return await handleResponse(res);
    } catch (e: any) {
        console.error('Failed to add category:', e.message);
        throw new Error(`Network error: ${e.message}`);
    }
}

export async function updateCategory(id: string, name: string, storeId: string, locale: string): Promise<Category> {
    try {
        const res = await fetch(`${API_URL}/api/categories/${id}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Accept-Language': locale
            },
            body: JSON.stringify({ name, storeId }),
        });
        return await handleResponse(res);
    } catch (e: any) {
        console.error('Failed to update category:', e.message);
        throw new Error(`Network error: ${e.message}`);
    }
}

export async function deleteCategory(id: string, storeId: string, locale: string): Promise<any> {
    try {
        const res = await fetch(`${API_URL}/api/categories/${id}`, {
            method: 'DELETE',
            headers: { 
                'Content-Type': 'application/json',
                'Accept-Language': locale
            },
            body: JSON.stringify({ storeId }),
        });
        return await handleResponse(res);
    } catch (e: any) {
        console.error('Failed to delete category:', e.message);
        throw new Error(`Network error: ${e.message}`);
    }
}

export async function addSubcategory(categoryId: string, name: string, storeId: string, locale: string): Promise<Category> {
    try {
        const res = await fetch(`${API_URL}/api/categories/${categoryId}/subcategories`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept-Language': locale
            },
            body: JSON.stringify({ name, storeId }),
        });
        return await handleResponse(res);
    } catch (e: any) {
        console.error('Failed to add subcategory:', e.message);
        throw new Error(`Network error: ${e.message}`);
    }
}

export async function updateSubcategory(categoryId: string, subcategoryId: string, name: string, storeId: string, locale: string): Promise<Category> {
    try {
        const res = await fetch(`${API_URL}/api/categories/${categoryId}/subcategories/${subcategoryId}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Accept-Language': locale
            },
            body: JSON.stringify({ name, storeId }),
        });
        return await handleResponse(res);
    } catch (e: any) {
        console.error('Failed to update subcategory:', e.message);
        throw new Error(`Network error: ${e.message}`);
    }
}

export async function deleteSubcategory(categoryId: string, subcategoryId: string, storeId: string, locale: string): Promise<any> {
    try {
        const res = await fetch(`${API_URL}/api/categories/${categoryId}/subcategories/${subcategoryId}`, {
            method: 'DELETE',
            headers: { 
                'Content-Type': 'application/json',
                'Accept-Language': locale
            },
            body: JSON.stringify({ storeId }),
        });
        return await handleResponse(res);
    } catch (e: any) {
        console.error('Failed to delete subcategory:', e.message);
        throw new Error(`Network error: ${e.message}`);
    }
}
