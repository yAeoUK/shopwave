
'use client';

import { Waves } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { cn, slugify } from '@/lib/utils';
import { useSettings } from '@/contexts/settings-context';
import { ClientOnly } from './client-only';
import { usePathname } from 'next/navigation';

function LogoContent({ className }: { className?: string }) {
  const { settings } = useSettings();
  const pathname = usePathname();
  const isSaasPage = pathname.startsWith('/saas');
  
  const href = isSaasPage ? '/saas' : `/${slugify(settings.storeName)}`;
  const logoText = isSaasPage ? 'ShopWave' : settings.storeName;

  return (
     <Link
      href={href}
      className={cn(
        'flex items-center gap-2 text-lg font-bold text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-md',
        className
      )}
    >
      <div className="bg-primary text-primary-foreground p-1.5 rounded-md flex items-center justify-center w-9 h-9">
        {settings.storeIconUrl && !isSaasPage ? (
            <div className='relative w-full h-full'>
                <Image src={settings.storeIconUrl} alt={`${settings.storeName} icon`} fill className='object-contain' />
            </div>
        ) : (
            <Waves size={20} />
        )}
      </div>
      <span className="text-foreground">{logoText}</span>
    </Link>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <ClientOnly>
      <LogoContent className={className} />
    </ClientOnly>
  );
}
