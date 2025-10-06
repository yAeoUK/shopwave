
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET() {
  const categories = await prisma.category.findMany({
    include: {
      subcategories: true,
    },
  });
  return NextResponse.json(categories);
}

export async function POST(request: Request) {
  const { name } = await request.json();
  const newCategory = await prisma.category.create({
    data: {
      name,
    },
    include: {
        subcategories: true
    }
  });
  return NextResponse.json(newCategory, { status: 201 });
}
