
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

export async function PUT(request: Request, { params }: { params: { id: string } }) {
    const { name } = await request.json();
    const categoryIndex = categories.findIndex(c => c.id === params.id);
    if (categoryIndex !== -1) {
        categories[categoryIndex].name = name;
        return NextResponse.json(categories[categoryIndex]);
    }
    return NextResponse.json({ error: 'Category not found' }, { status: 404 });
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    const categoryIndex = categories.findIndex(c => c.id === params.id);
    if (categoryIndex !== -1) {
        categories.splice(categoryIndex, 1);
        return NextResponse.json({ message: 'Category deleted' }, { status: 200 });
    }
    return NextResponse.json({ error: 'Category not found' }, { status: 404 });
}
