import productData from './placeholder-images.json';
import type { Category } from './types';

const API_URL = process.env.ROOT_URL;

export async function getAllCategories(): Promise<Category[]> {
  const res = await fetch(`${API_URL}/categories`);
  if (!res.ok) {
    throw new Error('Failed to fetch categories');
  }
  return res.json();
}

export async function addCategory(name: string): Promise<Category> {
    const res = await fetch(`${API_URL}/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
    });
    if (!res.ok) {
        throw new Error('Failed to add category');
    }
    return res.json();
}

export async function updateCategory(id: string, name: string): Promise<Category | null> {
    const res = await fetch(`${API_URL}/categories/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
    });
    if (!res.ok) {
        return null;
    }
    return res.json();
}

export async function deleteCategory(id: string): Promise<boolean> {
    const res = await fetch(`${API_URL}/categories/${id}`, {
        method: 'DELETE',
    });
    return res.ok;
}

export async function addSubcategory(categoryId: string, name: string): Promise<Category | null> {
    const res = await fetch(`${API_URL}/categories/${categoryId}/subcategories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
    });
    if (!res.ok) {
        return null;
    }
    return res.json();
}

export async function updateSubcategory(categoryId: string, subcategoryId: string, name: string): Promise<Category | null> {
    const res = await fetch(`${API_URL}/categories/${categoryId}/subcategories/${subcategoryId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
    });
    if (!res.ok) {
        return null;
    }
    return res.json();
}

export async function deleteSubcategory(categoryId: string, subcategoryId: string): Promise<boolean> {
    const res = await fetch(`${API_URL}/categories/${categoryId}/subcategories/${subcategoryId}`, {
        method: 'DELETE',
    });
    return res.ok;
}
