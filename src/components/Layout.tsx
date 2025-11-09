import { useAuth } from "@/contexts/AuthContext";
import { MobileNav } from "./MobileNav";
import { AppSidebar } from "./AppSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { StatusBadge } from "./StatusBadge";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { user } = useAuth();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <div className="hidden md:block">
          <AppSidebar />
        </div>

        <main className="flex-1 flex flex-col w-full">
          {/* Top bar - visible on mobile */}
          <header className="md:hidden sticky top-0 z-40 bg-card border-b border-border">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">MT</span>
                </div>
                <div>
                  <h1 className="font-semibold text-sm">MFG-Track</h1>
                  {user && (
                    <p className="text-xs text-muted-foreground">{user.tenantName}</p>
                  )}
                </div>
              </div>
              {user && <StatusBadge status={user.role} />}
            </div>
          </header>

          {/* Main content */}
          <div className="flex-1 pb-20 md:pb-0">
            {children}
          </div>

          {/* Footer badge */}
          <footer className="hidden md:block border-t border-border py-3 px-4">
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <span className="px-2 py-1 bg-primary/10 text-primary rounded">Supabase + Postgres RLS</span>
              <span className="px-2 py-1 bg-success/10 text-success rounded">PWA Ready</span>
            </div>
          </footer>

          {/* Mobile navigation */}
          <MobileNav />
        </main>
      </div>
    </SidebarProvider>
  );
}
