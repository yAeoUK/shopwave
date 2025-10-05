
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSettings } from '@/contexts/settings-context';
import { slugify } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export default function RootPage() {
  const router = useRouter();
  const { settings } = useSettings();

  useEffect(() => {
    // For this application, the root should redirect to the main SaaS page.
    // In a multi-tenant setup, you might redirect to a default store or a store selection page.
    router.replace('/saas');
  }, [router, settings]);

  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="flex items-center space-x-4">
         <Skeleton className="h-12 w-12 rounded-full" />
         <div className="space-y-2">
             <Skeleton className="h-4 w-[250px]" />
             <Skeleton className="h-4 w-[200px]" />
         </div>
      </div>
    </div>
  );
}
