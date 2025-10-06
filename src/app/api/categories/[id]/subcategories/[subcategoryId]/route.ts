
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

export async function PUT(request: Request, { params }: { params: { id: string, subcategoryId: string } }) {
    const { name } = await request.json();
    const category = categories.find(c => c.id === params.id);
    if (category) {
        const subcategory = category.subcategories.find(s => s.id === params.subcategoryId);
        if (subcategory) {
            subcategory.name = name;
            return NextResponse.json(category);
        }
        return NextResponse.json({ error: 'Subcategory not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Category not found' }, { status: 404 });
}

export async function DELETE(request: Request, { params }: { params: { id: string, subcategoryId: string } }) {
    const category = categories.find(c => c.id === params.id);
    if (category) {
        const subcategoryIndex = category.subcategories.findIndex(s => s.id === params.subcategoryId);
        if (subcategoryIndex !== -1) {
            category.subcategories.splice(subcategoryIndex, 1);
            return NextResponse.json({ message: 'Subcategory deleted' });
        }
        return NextResponse.json({ error: 'Subcategory not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Category not found' }, { status: 404 });
}
