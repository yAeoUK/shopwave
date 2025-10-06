
import { NextResponse } from 'next/server';

// This is a simplified in-memory store.
// In a real application, you'd use a database.
let settings = {
    storeName: "ShopWave",
    storeDescription: "A taste of excellence, delivered to your door. Explore our menu and place your order.",
    storeIconUrl: "",
    googleMapsLink: "https://maps.google.com",
    contactEmail: "contact@shopwave.com",
    contactPhone: "+1 (234) 567-890",
    address: "123 Main St, Anytown, USA",
    social: {
        twitter: "https://x.com/shopwave",
        facebook: "https://facebook.com/shopwave",
        instagram: "https://instagram.com/shopwave",
        linkedin: "https://linkedin.com/company/shopwave",
    }
};

export async function GET() {
  return NextResponse.json(settings);
}

export async function POST(request: Request) {
  const newSettings = await request.json();
  settings = { ...settings, ...newSettings };
  return NextResponse.json(settings, { status: 200 });
}
