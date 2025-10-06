
import { NextResponse, type NextRequest } from 'next/server';
import { type Product } from '@/lib/types';
import initialProducts from '@/lib/placeholder-images.json';

let products: Product[] = initialProducts.products;

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');
  const category = searchParams.get('category');
  const subcategory = searchParams.get('subcategory');

  let filteredProducts = products;

  if (category) {
    filteredProducts = filteredProducts.filter(
      p => p.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  if (subcategory) {
    filteredProducts = filteredProducts.filter(
      p => p.subcategory.toLowerCase() === subcategory.toLowerCase()
    );
  }

  if (query) {
    filteredProducts = filteredProducts.filter(
      p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.subcategory.toLowerCase().includes(query.toLowerCase())
    );
  }

  return NextResponse.json(filteredProducts);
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
