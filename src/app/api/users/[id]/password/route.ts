
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import bcrypt from 'bcrypt';
import { cookies } from 'next/headers';
import { type User } from '@/lib/types';

function decodeSession(sessionCookie: string): User | null {
  try {
    const sessionData = Buffer.from(sessionCookie, 'base64').toString('ascii');
    return JSON.parse(sessionData);
  } catch (error) {
    return null;
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const sessionCookie = cookies().get('session');
    if (!sessionCookie) {
        return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
    }

    const sessionUser = decodeSession(sessionCookie.value);
    if (!sessionUser || sessionUser.id !== params.id) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    const { currentPassword, newPassword } = await request.json();

    const user = await prisma.user.findUnique({ where: { id: params.id } });

    if (!user) {
        return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);

    if (!isPasswordValid) {
        return NextResponse.json({ message: 'Invalid current password' }, { status: 400 });
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
        where: { id: params.id },
        data: { password: hashedNewPassword },
    });

    return NextResponse.json({ message: 'Password updated successfully' }, { status: 200 });

  } catch (error) {
    console.error('Password update error:', error);
    return NextResponse.json({ message: 'An internal server error occurred' }, { status: 500 });
  }
}
