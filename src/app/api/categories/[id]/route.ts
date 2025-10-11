
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

// This route seems to be unused now, but keeping for potential direct-ID access patterns.
// Operations should preferably go through /api/stores/[storeName]/... for security.

export async function PUT(request: Request, { params }: { params: { id: string } }) {
    const { name } = await request.json();
    try {
        const updatedCategory = await prisma.category.update({
            where: { id: params.id },
            data: { name },
        });
        return NextResponse.json(updatedCategory);
    } catch (error) {
        return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try {
        await prisma.category.delete({
            where: { id: params.id },
        });
        return NextResponse.json({ message: 'Category deleted' }, { status: 200 });
    } catch (error) {
         return NextResponse.json({ error: 'Category not found or in use' }, { status: 404 });
    }
}
