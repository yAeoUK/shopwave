
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt';

const prisma = new PrismaClient()

async function main() {
    console.log(`Start seeding ...`)

    const storeSettings = await prisma.storeSettings.upsert({
        where: { storeName: 'shopwave' },
        update: {},
        create: {
            storeName: 'shopwave',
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

    const hashedPassword = await bcrypt.hash('password', 10);

    // Create Admin User linked to the store
    await prisma.user.upsert({
        where: { email: 'admin@shopwave.com' },
        update: {
            storeSettingsId: storeSettings.id
        },
        create: {
            email: 'admin@shopwave.com',
            name: 'Admin User',
            password: hashedPassword,
            isAdmin: true,
            storeSettingsId: storeSettings.id,
        },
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
