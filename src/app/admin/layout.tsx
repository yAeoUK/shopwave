'use client';

import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";
import { useEffect, ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If auth state is resolved and user is not an admin, redirect.
    if (isAuthenticated && !user?.isAdmin) {
      router.replace('/');
    }
  }, [user, isAuthenticated, router]);
  
  // If not authenticated, we'll also redirect. 
  // We need to wait for client-side auth check.
  useEffect(() => {
    // This handles the case where someone directly navigates to /admin
    // and isn't logged in at all.
    const timer = setTimeout(() => {
      if (!isAuthenticated) {
        router.replace('/login');
      }
    }, 500); // Give auth context some time to load
    return () => clearTimeout(timer);
  }, [isAuthenticated, router]);


  // While checking, or if user is admin, show children.
  // The skeleton provides a better UX than a blank screen during check.
  if (!user || !user.isAdmin) {
    return (
       <div className="w-full h-[calc(100vh-8rem)] p-8">
            <div className="space-y-4">
                <Skeleton className="h-12 w-1/4" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-64 w-full" />
            </div>
       </div>
    );
  }

  return <>{children}</>;
}
