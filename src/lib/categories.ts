
import type { Category } from './types';
import { slugify } from './utils';

const API_URL = process.env.ROOT_URL || '';

export async function getAllCategories(storeName?: string): Promise<Category[]> {
  if (!storeName) return [];
  const res = await fetch(`${API_URL}/api/categories?store=${slugify(storeName)}`);
  if (!res.ok) {
    console.error('Failed to fetch categories');
    return [];
  }
  return res.json();
}

export async function addCategory(name: string, storeId: string): Promise<Category> {
    const res = await fetch(`${API_URL}/api/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, storeId }),
    });
    if (!res.ok) {
        throw new Error('Failed to add category');
    }
    return res.json();
}

export async function updateCategory(id: string, name: string, storeId: string): Promise<Category | null> {
    const res = await fetch(`${API_URL}/api/categories/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, storeId }),
    });
    if (!res.ok) {
        return null;
    }
    return res.json();
}

export async function deleteCategory(id: string, storeId: string): Promise<boolean> {
    const res = await fetch(`${API_URL}/api/categories/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ storeId }),
    });
    return res.ok;
}

export async function addSubcategory(categoryId: string, name: string, storeId: string): Promise<Category | null> {
    const res = await fetch(`${API_URL}/api/categories/${categoryId}/subcategories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, storeId }),
    });
    if (!res.ok) {
        return null;
    }
    return res.json();
}

export async function updateSubcategory(categoryId: string, subcategoryId: string, name: string, storeId: string): Promise<Category | null> {
    const res = await fetch(`${API_URL}/api/categories/${categoryId}/subcategories/${subcategoryId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, storeId }),
    });
    if (!res.ok) {
        return null;
    }
    return res.json();
}

export async function deleteSubcategory(categoryId: string, subcategoryId: string, storeId: string): Promise<boolean> {
    const res = await fetch(`${API_URL}/api/categories/${categoryId}/subcategories/${subcategoryId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ storeId }),
    });
    return res.ok;
}
