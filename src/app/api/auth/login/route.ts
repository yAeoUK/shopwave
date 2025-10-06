
import { NextResponse } from 'next/server';
import { type User } from '@/lib/types';
import { cookies } from 'next/headers';

const adminUser: User = {
  id: '1',
  name: 'Admin User',
  email: 'admin@shopwave.com',
  isAdmin: true,
};

// In a real app, you would use a library like 'iron-session' for secure session management.
// For this demo, we'll use a simple base64 encoded cookie.
// DO NOT use this in production.
function encodeSession(user: User): string {
    const sessionData = JSON.stringify(user);
    return Buffer.from(sessionData).toString('base64');
}

export async function POST(request: Request) {
  const { email, password } = await request.json();

  // In a real app, you'd validate the password against a hashed version in your database.
  if (email.toLowerCase() === adminUser.email && password === 'password') {
    const sessionCookie = encodeSession(adminUser);

    cookies().set('session', sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/',
    });

    return NextResponse.json(adminUser);
  }

  return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
}
