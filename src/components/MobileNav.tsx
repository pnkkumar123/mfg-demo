import { NavLink } from "@/components/NavLink";
import { ScanBarcode, ClipboardList, LayoutDashboard, User } from "lucide-react";

export function MobileNav() {
  const navItems = [
    { to: "/scan", icon: ScanBarcode, label: "Scan" },
    { to: "/orders", icon: ClipboardList, label: "Orders" },
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="flex justify-around">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className="flex flex-col items-center py-3 px-4 text-muted-foreground hover:text-primary transition-colors"
            activeClassName="text-primary"
          >
            <Icon className="h-5 w-5 mb-1" />
            <span className="text-xs font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
