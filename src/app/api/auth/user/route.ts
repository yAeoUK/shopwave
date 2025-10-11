
import { NextResponse } from 'next/server';
import { type User } from '@/lib/types';
import { cookies } from 'next/headers';

// In a real app, you would use a library like 'iron-session' for secure session management.
// For this demo, we'll use a simple base64 encoded cookie.
// DO NOT use this in production.
function decodeSession(sessionCookie: string): User | null {
  try {
    const sessionData = Buffer.from(sessionCookie, 'base64').toString('ascii');
    return JSON.parse(sessionData);
  } catch (error) {
    return null;
  }
}

export async function GET() {
  const sessionCookie = cookies().get('session');

  if (!sessionCookie) {
    return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
  }

  const user = decodeSession(sessionCookie.value);

  if (user && user.storeId) {
    return NextResponse.json(user);
  }

  return NextResponse.json({ message: 'Invalid session' }, { status: 401 });
}
