
import { NextResponse, type NextRequest } from 'next/server';
import prisma from '@/lib/db';
import { slugify } from '@/lib/utils';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const storeName = searchParams.get('store');
  const query = searchParams.get('q');
  const categoryName = searchParams.get('category');
  const subcategoryName = searchParams.get('subcategory');

  if (!storeName) {
    return NextResponse.json({ error: 'Store name is required' }, { status: 400 });
  }
  
  const where: any = {
    storeSettings: {
      storeName: {
        equals: slugify(storeName),
        mode: 'insensitive'
      }
    }
  };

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
      category: { select: { name: true } },
      subcategory: { select: { name: true } },
    },
  });

  const formattedProducts = products.map(p => ({
    ...p,
    imageUrls: JSON.parse(p.imageUrls as string), // Parse the string
    category: p.category.name,
    subcategory: p.subcategory?.name,
  }))

  return NextResponse.json(formattedProducts);
}

export async function POST(request: Request) {
  const { imageUrls, category, subcategory, storeId, ...productData } = await request.json();

  if (!storeId) {
    return NextResponse.json({ error: 'storeId is required' }, { status: 400 });
  }

  try {
    const categoryRecord = await prisma.category.findUnique({ 
        where: { name_storeId: { name: category, storeId: storeId } }
    });
    if (!categoryRecord) throw new Error(`Category ${category} not found in this store.`);
    
    const subcategoryRecord = await prisma.subcategory.findUnique({ 
        where: { name_categoryId: { name: subcategory, categoryId: categoryRecord.id } }
    });
    if (!subcategoryRecord) throw new Error(`Subcategory ${subcategory} not found in category ${category}.`);

    const newProduct = await prisma.product.create({
      data: {
        ...productData,
        storeSettings: { connect: { id: storeId } },
        category: { connect: { id: categoryRecord.id } },
        subcategory: { connect: { id: subcategoryRecord.id } },
        imageUrls: JSON.stringify(imageUrls), // Stringify the array
      },
       include: { 
         category: { select: { name: true } },
         subcategory: { select: { name: true } }
       },
    });

    const formattedProduct = {
      ...newProduct,
      imageUrls: JSON.parse(newProduct.imageUrls as string), // Parse the string
      category: newProduct.category.name,
      subcategory: newProduct.subcategory.name
    }

    return NextResponse.json(formattedProduct, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
