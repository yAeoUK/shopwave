
import { NextResponse, NextRequest } from 'next/server';
import prisma from '@/lib/db';

export async function GET(req: NextRequest) {
  const storeName = req.nextUrl.searchParams.get('store');

  if (!storeName) {
    return NextResponse.json({ error: 'Store name is required' }, { status: 400 });
  }

  const categories = await prisma.category.findMany({
    where: {
      store: {
        storeName: {
          equals: storeName,
          mode: 'insensitive'
        }
      }
    },
    include: {
      subcategories: true,
    },
  });
  return NextResponse.json(categories);
}

export async function POST(request: Request) {
  const { name, storeId } = await request.json();
  if (!storeId) {
    return NextResponse.json({ error: 'storeId is required' }, { status: 400 });
  }
  const newCategory = await prisma.category.create({
    data: {
      name,
      storeId,
    },
    include: {
        subcategories: true
    }
  });
  return NextResponse.json(newCategory, { status: 201 });
}
