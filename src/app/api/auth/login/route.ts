
import { NextResponse } from 'next/server';
import { type User } from '@/lib/types';
import { cookies } from 'next/headers';
import prisma from '@/lib/db';
import { slugify } from '@/lib/utils';
import bcrypt from 'bcrypt';

function encodeSession(user: User): string {
    const sessionData = JSON.stringify(user);
    return Buffer.from(sessionData).toString('base64');
}

export async function POST(request: Request) {
  try {
    const { email, password, storeName } = await request.json();

    if (!storeName) {
      return NextResponse.json({ message: 'Store name is required' }, { status: 400 });
    }

    const slugifiedStoreName = slugify(storeName);

    const storeSettings = await prisma.storeSettings.findUnique({
      where: { storeName: slugifiedStoreName }
    });

    if (!storeSettings) {
      return NextResponse.json({ message: 'Invalid store' }, { status: 401 });
    }

    const adminUser = await prisma.user.findFirst({
      where: { 
        email: email.toLowerCase(),
        storeSettingsId: storeSettings.id,
      },
    });

    if (adminUser && await bcrypt.compare(password, adminUser.password)) {
      const sessionUser: User = {
          id: adminUser.id,
          name: adminUser.name,
          email: adminUser.email,
          isAdmin: adminUser.isAdmin,
          storeId: adminUser.storeSettingsId
      };

      const sessionCookie = encodeSession(sessionUser);

      cookies().set('session', sessionCookie, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24, // 1 day
        path: '/',
      });

      return NextResponse.json(sessionUser);
    }

    return NextResponse.json({ message: 'Invalid email or password for this store' }, { status: 401 });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ message: 'An internal server error occurred' }, { status: 500 });
  }
}
