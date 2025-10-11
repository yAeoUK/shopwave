
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

// This route seems to be unused now, but keeping for potential direct-ID access patterns.
// Operations should preferably go through /api/stores/[storeName]/... for security.

export async function PUT(request: Request, { params }: { params: { id: string, subcategoryId: string } }) {
    const { name } = await request.json();
    
    try {
        const subcategory = await prisma.subcategory.update({
            where: { id: params.subcategoryId, categoryId: params.id },
            data: { name },
        });

        const category = await prisma.category.findUnique({
            where: { id: params.id },
            include: { subcategories: true },
        });

        return NextResponse.json(category);
    } catch (error) {
        return NextResponse.json({ error: 'Subcategory not found' }, { status: 404 });
    }
}

export async function DELETE(request: Request, { params }: { params: { id: string, subcategoryId: string } }) {
     try {
        await prisma.subcategory.delete({
            where: { id: params.subcategoryId, categoryId: params.id },
        });
        return NextResponse.json({ message: 'Subcategory deleted' });
    } catch (error) {
        return NextResponse.json({ error: 'Subcategory not found or in use' }, { status: 404 });
    }
}
