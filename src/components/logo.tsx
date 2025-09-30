import { Waves } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useSettings } from '@/contexts/settings-context';
import { ClientOnly } from './client-only';

function LogoContent({ className }: { className?: string }) {
  const { settings } = useSettings();
  
  return (
     <Link
      href="/"
      className={cn(
        'flex items-center gap-2 text-lg font-bold text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-md',
        className
      )}
    >
      <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
        <Waves size={20} />
      </div>
      <span className="text-foreground">{settings.storeName}</span>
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
