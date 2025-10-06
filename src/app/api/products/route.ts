
import { NextResponse } from 'next/server';
import { type Product } from '@/lib/types';
import initialProducts from '@/lib/placeholder-images.json';

let products: Product[] = initialProducts.products;

export async function GET() {
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const newProductData = await request.json();
  const newProduct: Product = {
    id: (products.length + 1).toString(),
    ...newProductData,
  };
  products.push(newProduct);
  return NextResponse.json(newProduct, { status: 201 });
}
