'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export function LoadingBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // When the path changes, start the loading bar
    setLoading(true);

    // After a short delay, hide the loading bar.
    // In a real app with data fetching, you'd want to
    // tie this to when your data has finished loading.
    const timer = setTimeout(() => setLoading(false), 750); // Simulates loading time

    return () => {
      clearTimeout(timer);
    };
  }, [pathname, searchParams]);

  if (!loading) {
    return null;
  }

  return <div className="loading-bar" />;
}
