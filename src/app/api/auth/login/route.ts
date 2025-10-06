
import { NextResponse } from 'next/server';
import { type User } from '@/lib/types';
import { cookies } from 'next/headers';
import prisma from '@/lib/db';

function encodeSession(user: User): string {
    const sessionData = JSON.stringify(user);
    return Buffer.from(sessionData).toString('base64');
}

export async function POST(request: Request) {
  const { email, password } = await request.json();

  const adminUser = await prisma.user.findFirst({
    where: { email: email.toLowerCase() }
  });

  if (adminUser && adminUser.password === password) { // In a real app, use bcrypt.compare
    const sessionUser: User = {
        id: adminUser.id,
        name: adminUser.name,
        email: adminUser.email,
        isAdmin: adminUser.isAdmin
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

  return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
}
