
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: params.id },
      include: { 
        category: { select: { name: true } },
        subcategory: { select: { name: true } }
      },
    });

    if (product) {
      const formattedProduct = {
        ...product,
        imageUrls: product.imageUrls.map(img => JSON.parse(img as string)),
        category: product.category.name,
        subcategory: product.subcategory.name,
      };
      return NextResponse.json(formattedProduct);
    }
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  } catch(e) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { imageUrls, category, subcategory, storeId, ...updates } = await request.json();

  try {
    const categoryRecord = await prisma.category.findFirst({ 
      where: { name: category, storeId: storeId } 
    });
    if (!categoryRecord) throw new Error(`Category ${category} not found.`);
    
    const subcategoryRecord = await prisma.subcategory.findFirst({ 
      where: { name: subcategory, categoryId: categoryRecord.id } 
    });
    if (!subcategoryRecord) throw new Error(`Subcategory ${subcategory} not found in category ${category}.`);

    const updatedProduct = await prisma.product.update({
      where: { id: params.id },
      data: {
        ...updates,
        categoryId: categoryRecord.id,
        subcategoryId: subcategoryRecord.id,
        imageUrls: imageUrls.map((img: any) => JSON.stringify(img)),
      },
      include: { 
        category: { select: { name: true } },
        subcategory: { select: { name: true } }
      },
    });

    const formattedProduct = {
      ...updatedProduct,
      imageUrls: updatedProduct.imageUrls.map(img => JSON.parse(img as string)),
      category: updatedProduct.category.name,
      subcategory: updatedProduct.subcategory.name
    };

    return NextResponse.json(formattedProduct);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.product.delete({
      where: { id: params.id },
    });
    return NextResponse.json({ message: 'Product deleted' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }
}
