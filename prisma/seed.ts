
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log(`Start seeding ...`)

    // Create a default store
    const store = await prisma.store.upsert({
        where: { name: 'ShopWave' },
        update: {},
        create: {
            name: 'ShopWave',
        }
    });

    // Create Admin User linked to the store
    await prisma.user.upsert({
        where: { email: 'admin@shopwave.com' },
        update: {},
        create: {
            email: 'admin@shopwave.com',
            name: 'Admin User',
            password: 'password', // In a real app, hash this!
            isAdmin: true,
            storeId: store.id,
        },
    });

    // Create settings linked to the store
     await prisma.storeSettings.upsert({
        where: { storeId: store.id },
        update: {},
        create: {
            storeId: store.id,
            storeName: 'ShopWave',
            storeDescription: 'A taste of excellence, delivered to your door. Explore our menu and place your order.',
            storeIconUrl: '',
            contactEmail: 'contact@shopwave.com',
            contactPhone: '+1 (234) 567-890',
            address: '123 Main St, Anytown, USA',
            googleMapsLink: 'https://maps.google.com',
            twitter: 'https://x.com/shopwave',
            facebook: 'https://facebook.com/shopwave',
            instagram: 'https://instagram.com/shopwave',
            linkedin: 'https://linkedin.com/company/shopwave'
        }
    });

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
