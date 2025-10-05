'use client';

import { useAuth } from "@/contexts/auth-context";
import { usePathname, useRouter, useParams } from "next/navigation";
import { useEffect, ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { cn } from "@/lib/utils";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const storeName = params.store_name as string;
  const loginPath = `/${storeName}/admin/login`;

  useEffect(() => {
    // Wait until authentication status is determined
    if (isAuthenticated === undefined) {
      return;
    }

    const isLoginPage = pathname === loginPath;

    // If not authenticated, redirect to login page, unless we are already there.
    if (!isAuthenticated && !isLoginPage) {
      router.replace(loginPath);
    }
    
    // If authenticated but not an admin, redirect to login. This handles cases where a non-admin user might have a stale session.
    if (isAuthenticated && !user?.isAdmin) {
       router.replace(loginPath);
    }
    
  }, [isAuthenticated, user, router, pathname, loginPath]);
  

  if (pathname === loginPath) {
    return <>{children}</>;
  }

  // While checking auth state, or if the user is not a valid admin, show a loading skeleton.
  if (isAuthenticated === undefined || (isAuthenticated && !user?.isAdmin)) {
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

  // Only render the admin layout for authenticated admin users
  if (isAuthenticated && user?.isAdmin) {
    return (
      <div className="flex min-h-screen">
        <div className={cn("hidden md:block")}>
          <AdminSidebar />
        </div>
        <main className="flex-1 p-8 bg-muted/40">
          {children}
        </main>
      </div>
    );
  }

  // Fallback for any other state (should not be reached often)
  return null;
}
