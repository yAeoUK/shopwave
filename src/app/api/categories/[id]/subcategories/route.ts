
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function POST(request: Request, { params }: { params: { id: string } }) {
    const { name } = await request.json();
    try {
        const category = await prisma.category.update({
            where: { id: params.id },
            data: {
                subcategories: {
                    create: { name }
                }
            },
            include: {
                subcategories: true,
            }
        });
        return NextResponse.json(category, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }
}
