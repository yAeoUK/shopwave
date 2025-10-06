
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

async function getSettings() {
    let settings = await prisma.storeSettings.findFirst();
    if (!settings) {
        settings = await prisma.storeSettings.create({
            data: {} // Create with default values from schema
        });
    }
    return settings;
}


export async function GET() {
  const settings = await getSettings();
  const { id, ...rest } = settings;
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

export async function POST(request: Request) {
  const newSettings = await request.json();
  const { social, ...rest } = newSettings;
  const currentSettings = await getSettings();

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
