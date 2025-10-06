
import { NextResponse, type NextRequest } from 'next/server';
import prisma from '@/lib/db';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');
  const categoryName = searchParams.get('category');
  const subcategoryName = searchParams.get('subcategory');

  const where: any = {};

  if (categoryName) {
    where.category = { name: categoryName };
  }
  
  if (subcategoryName) {
    where.subcategory = { name: subcategoryName };
  }

  if (query) {
    where.OR = [
      { name: { contains: query, mode: 'insensitive' } },
      { description: { contains: query, mode: 'insensitive' } },
      { category: { name: { contains: query, mode: 'insensitive' } } },
      { subcategory: { name: { contains: query, mode: 'insensitive' } } }
    ];
  }

  const products = await prisma.product.findMany({
    where,
    include: {
      imageUrls: true,
      category: true,
      subcategory: true,
    },
  });

  const formattedProducts = products.map(p => ({
    ...p,
    category: p.category.name,
    subcategory: p.subcategory.name,
  }))

  return NextResponse.json(formattedProducts);
}

export async function POST(request: Request) {
  const { imageUrls, category, subcategory, ...productData } = await request.json();

  try {
    const categoryRecord = await prisma.category.findUnique({ where: { name: category } });
    if (!categoryRecord) throw new Error(`Category ${category} not found.`);
    
    const subcategoryRecord = await prisma.subcategory.findFirst({ where: { name: subcategory, categoryId: categoryRecord.id } });
    if (!subcategoryRecord) throw new Error(`Subcategory ${subcategory} not found in category ${category}.`);

    const newProduct = await prisma.product.create({
      data: {
        ...productData,
        category: { connect: { id: categoryRecord.id } },
        subcategory: { connect: { id: subcategoryRecord.id } },
        imageUrls: {
          create: imageUrls,
        },
      },
       include: { imageUrls: true, category: true, subcategory: true },
    });

    const formattedProduct = {
      ...newProduct,
      category: newProduct.category.name,
      subcategory: newProduct.subcategory.name
    }

    return NextResponse.json(formattedProduct, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
