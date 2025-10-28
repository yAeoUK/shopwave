
import { useAuth } from "@/contexts/auth-context";
import { useLocation, Navigate } from "react-router-dom";
import { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { cn } from "@/lib/utils";
import { Outlet } from 'react-router-dom';

export default function AdminLayout() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  const isLoginPage = location.pathname.endsWith('/login');

  if (isLoginPage) {
    return <Outlet />;
  }

  if (isLoading) {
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

  if (!isAuthenticated || !user?.isAdmin) {
    return <Navigate to="login" replace />;
  }

  return (
    <div className="flex min-h-screen">
      <div className={cn("hidden md:block")}>
        <AdminSidebar />
      </div>
      <main className="flex-1 p-8 bg-muted/40">
        <Outlet />
      </main>
    </div>
  );
}
