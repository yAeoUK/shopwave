
import { NextResponse } from 'next/server';
import { type Category, type Product } from '@/lib/types';
import initialProducts from '@/lib/placeholder-images.json';

const getCategoriesFromProducts = (products: Product[]): Category[] => {
    const categoryMap = new Map<string, Set<string>>();
    products.forEach(p => {
        if (!categoryMap.has(p.category)) {
            categoryMap.set(p.category, new Set());
        }
        categoryMap.get(p.category)!.add(p.subcategory);
    });

    let catIdCounter = 1;
    let subcatIdCounter = 1;

    return Array.from(categoryMap.entries()).map(([categoryName, subcategories]) => ({
        id: (catIdCounter++).toString(),
        name: categoryName,
        subcategories: Array.from(subcategories).map(subName => ({
            id: (subcatIdCounter++).toString(),
            name: subName,
        })),
    }));
};

let categories: Category[] = getCategoriesFromProducts(initialProducts.products);

export async function GET() {
  return NextResponse.json(categories);
}

export async function POST(request: Request) {
    const { name } = await request.json();
    const newCategory: Category = {
        id: (categories.length + 1).toString(),
        name,
        subcategories: [],
    };
    categories.push(newCategory);
    return NextResponse.json(newCategory, { status: 201 });
}
