
import { NextResponse, NextRequest } from 'next/server';
import prisma from '@/lib/db';

async function getSettingsByStore(storeName: string) {
    let settings = await prisma.storeSettings.findFirst({
        where: {
            store: {
                name: {
                    equals: storeName,
                    mode: 'insensitive'
                }
            }
        }
    });

    if (!settings) {
        const store = await prisma.store.findUnique({ where: { name: storeName } });
        if (store) {
            settings = await prisma.storeSettings.create({
                data: {
                    storeId: store.id,
                }
            });
        }
    }
    return settings;
}

export async function GET(req: NextRequest) {
  const storeName = req.nextUrl.searchParams.get('store');
  if (!storeName) {
      return NextResponse.json({ error: 'Store name required' }, { status: 400 });
  }

  const settings = await getSettingsByStore(storeName);

  if (!settings) {
      return NextResponse.json({ error: 'Settings not found' }, { status: 404 });
  }

  const { id, storeId, ...rest } = settings;
  const formattedSettings = {
      ...rest,
      social: {
          twitter: settings.twitter,
          facebook: settings.facebook,
          instagram: settings.instagram,
          linkedin: settings.linkedin,
      }
  };
  return NextResponse.json(formattedSettings);
}

export async function POST(request: NextRequest) {
  const { storeId, ...newSettings } = await request.json();
  const { social, ...rest } = newSettings;
  
  if (!storeId) {
      return NextResponse.json({ error: 'Store ID is required' }, { status: 400 });
  }

  const currentSettings = await prisma.storeSettings.findUnique({
      where: { storeId }
  });

  if (!currentSettings) {
      return NextResponse.json({ error: 'Settings for this store not found' }, { status: 404 });
  }

  const updatedSettings = await prisma.storeSettings.update({
      where: { id: currentSettings.id },
      data: {
          ...rest,
          ...social,
      }
  });

  const { id, ...updatedRest } = updatedSettings;
  const formattedSettings = {
      ...updatedRest,
      social: {
          twitter: updatedSettings.twitter,
          facebook: updatedSettings.facebook,
          instagram: updatedSettings.instagram,
          linkedin: updatedSettings.linkedin,
      }
  };

  return NextResponse.json(formattedSettings, { status: 200 });
}
