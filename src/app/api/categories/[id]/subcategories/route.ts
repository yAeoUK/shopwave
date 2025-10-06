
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


export async function POST(request: Request, { params }: { params: { id: string } }) {
    const { name } = await request.json();
    const category = categories.find(c => c.id === params.id);
    if (category) {
        const newSubcategory = {
            id: `${category.id}-${category.subcategories.length + 1}`,
            name,
        };
        category.subcategories.push(newSubcategory);
        return NextResponse.json(category, { status: 201 });
    }
    return NextResponse.json({ error: 'Category not found' }, { status: 404 });
}
