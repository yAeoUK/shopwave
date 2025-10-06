
import { PrismaClient } from '@prisma/client'
import productData from '../src/lib/placeholder-images.json';

const prisma = new PrismaClient()

async function main() {
    console.log(`Start seeding ...`)

    // Create Admin User
    await prisma.user.upsert({
        where: { email: 'admin@shopwave.com' },
        update: {},
        create: {
            email: 'admin@shopwave.com',
            name: 'Admin User',
            password: 'password', // In a real app, hash this!
            isAdmin: true,
        },
    });

    // Create settings
     await prisma.storeSettings.create({
        data: {}
    });

    // Create categories and subcategories
    const categoryMap = new Map<string, { id: string; subcategories: Map<string, { id: string }> }>();

    for (const p of productData.products) {
        if (!categoryMap.has(p.category)) {
            const newCategory = await prisma.category.create({
                data: { name: p.category }
            });
            categoryMap.set(p.category, { id: newCategory.id, subcategories: new Map() });
        }
        
        const categoryEntry = categoryMap.get(p.category)!;
        if (!categoryEntry.subcategories.has(p.subcategory)) {
            const newSubcategory = await prisma.subcategory.create({
                data: {
                    name: p.subcategory,
                    categoryId: categoryEntry.id
                }
            });
            categoryEntry.subcategories.set(p.subcategory, { id: newSubcategory.id });
        }
    }

    // Create products
    for (const p of productData.products) {
        const categoryEntry = categoryMap.get(p.category)!;
        const subcategoryEntry = categoryEntry.subcategories.get(p.subcategory)!;

        await prisma.product.create({
            data: {
                id: p.id,
                name: p.name,
                description: p.description,
                price: p.price,
                isFeatured: p.isFeatured,
                categoryId: categoryEntry.id,
                subcategoryId: subcategoryEntry.id,
                imageUrls: {
                    create: p.imageUrls.map(img => ({ url: img.url, hint: img.hint }))
                }
            }
        });
    }

    console.log(`Seeding finished.`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
