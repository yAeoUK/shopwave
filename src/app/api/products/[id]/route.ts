
import { NextResponse } from 'next/server';
import { type Product } from '@/lib/types';
import initialProducts from '@/lib/placeholder-images.json';

// This is a simplified in-memory store.
// In a real application, you'd use a database.
let products: Product[] = initialProducts.products;

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const product = products.find(p => p.id === params.id);
  if (product) {
    return NextResponse.json(product);
  }
  return NextResponse.json({ error: 'Product not found' }, { status: 404 });
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const updates = await request.json();
  const productIndex = products.findIndex(p => p.id === params.id);
  if (productIndex !== -1) {
    products[productIndex] = { ...products[productIndex], ...updates };
    return NextResponse.json(products[productIndex]);
  }
  return NextResponse.json({ error: 'Product not found' }, { status: 404 });
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const productIndex = products.findIndex(p => p.id === params.id);
  if (productIndex !== -1) {
    products.splice(productIndex, 1);
    return NextResponse.json({ message: 'Product deleted' }, { status: 200 });
  }
  return NextResponse.json({ error: 'Product not found' }, { status: 404 });
}
