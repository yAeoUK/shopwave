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

  useEffect(() => {
    if (isAuthenticated === false && pathname !== `/${storeName}/admin/login`) { 
      router.replace(`/${storeName}/admin/login`);
    } else if (isAuthenticated === true && !user?.isAdmin) {
      router.replace(`/${storeName}/admin/login`);
    }
  }, [user, isAuthenticated, router, pathname, storeName]);
  

  if (pathname === `/${storeName}/admin/login`) {
    return <>{children}</>;
  }

  // While checking auth state, show a loading skeleton.
  if (isAuthenticated === undefined || !user?.isAdmin) {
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
