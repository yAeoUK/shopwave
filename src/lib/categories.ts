import productData from './placeholder-images.json';
import type { Category } from './types';
import { useLocalStorage } from '@/hooks/use-local-storage';

// Simulate a database by storing categories in a local variable.
// In a real app, this would be a database call.

let memoryCategories: Category[] = [
    {
      "id": "1",
      "name": "Electronics",
      "subcategories": [
        { "id": "1-1", "name": "Audio" },
        { "id": "1-2", "name": "Wearables" }
      ]
    },
    {
      "id": "2",
      "name": "Computers",
      "subcategories": [
        { "id": "2-1", "name": "Peripherals" }
      ]
    },
    {
      "id": "3",
      "name": "Accessories",
      "subcategories": [
        { "id": "3-1", "name": "Bags" }
      ]
    },
    {
      "id": "4",
      "name": "Sports",
      "subcategories": [
        { "id": "4-1", "name": "Yoga" }
      ]
    },
    {
      "id": "5",
      "name": "Home",
      "subcategories": [
        { "id": "5-1", "name": "Kitchen" },
        { "id": "5-2", "name": "Gardening" }
      ]
    }
  ];

const getCategoriesFromLocalStorage = (): Category[] => {
    if (typeof window === 'undefined') {
        return memoryCategories;
    }
    const stored = localStorage.getItem('categories');
    if (stored) {
        return JSON.parse(stored);
    }
    localStorage.setItem('categories', JSON.stringify(memoryCategories));
    return memoryCategories;
}

const setCategoriesInLocalStorage = (categories: Category[]) => {
    if (typeof window !== 'undefined') {
        localStorage.setItem('categories', JSON.stringify(categories));
        memoryCategories = categories;
    }
}


const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getAllCategories(): Promise<Category[]> {
  await delay(50);
  return getCategoriesFromLocalStorage();
}

export async function addCategory(name: string): Promise<Category> {
  await delay(50);
  const categories = getCategoriesFromLocalStorage();
  const newCategory: Category = {
    id: (categories.length + 1 + Math.random()).toString(),
    name,
    subcategories: [],
  };
  const updatedCategories = [...categories, newCategory];
  setCategoriesInLocalStorage(updatedCategories);
  return newCategory;
}

export async function updateCategory(id: string, name: string): Promise<Category | null> {
  await delay(50);
  let categories = getCategoriesFromLocalStorage();
  const categoryIndex = categories.findIndex(c => c.id === id);
  if (categoryIndex === -1) return null;
  categories[categoryIndex].name = name;
  setCategoriesInLocalStorage(categories);
  return categories[categoryIndex];
}

export async function deleteCategory(id: string): Promise<boolean> {
  await delay(50);
  let categories = getCategoriesFromLocalStorage();
  const initialLength = categories.length;
  categories = categories.filter(c => c.id !== id);
  const changed = categories.length < initialLength;
  if(changed) setCategoriesInLocalStorage(categories);
  return changed;
}

export async function addSubcategory(categoryId: string, name: string): Promise<Category | null> {
    await delay(50);
    let categories = getCategoriesFromLocalStorage();
    const categoryIndex = categories.findIndex(c => c.id === categoryId);
    if (categoryIndex === -1) return null;
    
    const newSubcategory = {
        id: (categories.length + 1 + Math.random()).toString(),
        name,
    };
    categories[categoryIndex].subcategories.push(newSubcategory);
    setCategoriesInLocalStorage(categories);
    return categories[categoryIndex];
}

export async function updateSubcategory(categoryId: string, subcategoryId: string, name: string): Promise<Category | null> {
    await delay(50);
    let categories = getCategoriesFromLocalStorage();
    const categoryIndex = categories.findIndex(c => c.id === categoryId);
    if (categoryIndex === -1) return null;

    const subcategoryIndex = categories[categoryIndex].subcategories.findIndex(s => s.id === subcategoryId);
    if (subcategoryIndex === -1) return null;

    categories[categoryIndex].subcategories[subcategoryIndex].name = name;
    setCategoriesInLocalStorage(categories);
    return categories[categoryIndex];
}

export async function deleteSubcategory(categoryId: string, subcategoryId: string): Promise<boolean> {
    await delay(50);
    let categories = getCategoriesFromLocalStorage();
    const categoryIndex = categories.findIndex(c => c.id === categoryId);
    if (categoryIndex === -1) return false;

    const initialLength = categories[categoryIndex].subcategories.length;
    categories[categoryIndex].subcategories = categories[categoryIndex].subcategories.filter(s => s.id !== subcategoryId);
    const changed = categories[categoryIndex].subcategories.length < initialLength;
    if(changed) setCategoriesInLocalStorage(categories);
    return changed;
}
