import { Link, useLocation } from "react-router-dom";
import { 
  Home, 
  AlertTriangle, 
  Briefcase, 
  Newspaper, 
  Calendar, 
  Lightbulb, 
  Users, 
  Info, 
  LayoutDashboard,
  Settings,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: Home, label: "Accueil", path: "/" },
  { icon: Info, label: "Institutionnel", path: "/about" },
  { icon: AlertTriangle, label: "Signalements", path: "/reports" },
  { icon: Briefcase, label: "Opportunités", path: "/opportunities" },
  { icon: Newspaper, label: "Actualités", path: "/news" },
  { icon: Calendar, label: "Événements", path: "/events" },
  { icon: Lightbulb, label: "Conseils", path: "/advice" },
  { icon: Users, label: "Partenaires", path: "/partners" },
];

const adminItems = [
  { icon: LayoutDashboard, label: "Admin Dashboard", path: "/admin" },
  { icon: Settings, label: "Gestion Utilisateurs", path: "/admin/users" },
];

interface SidebarProps {
  isMobile?: boolean;
}

export default function Sidebar({ isMobile }: SidebarProps) {
  const location = useLocation();

  return (
    <div className={cn(
      "flex flex-col h-full bg-background",
      !isMobile && "border-r border-border w-64 fixed left-0 top-16 bottom-0 overflow-y-auto"
    )}>
      <div className="px-4 py-6 flex flex-col gap-1">
        <p className="px-4 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">
          Menu Principal
        </p>
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "group flex items-center justify-between px-4 py-2.5 rounded-lg transition-all duration-200",
              location.pathname === item.path 
                ? "bg-secondary text-foreground font-medium" 
                : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
            )}
          >
            <div className="flex items-center gap-3">
              <item.icon className={cn(
                "h-4 w-4 transition-colors",
                location.pathname === item.path ? "text-white" : "group-hover:text-white"
              )} />
              <span className="text-sm">{item.label}</span>
            </div>
            {location.pathname === item.path && (
              <ChevronRight className="h-3 w-3 text-white" />
            )}
          </Link>
        ))}

        <div className="mt-8">
          <p className="px-4 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">
            Administration
          </p>
          {adminItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "group flex items-center justify-between px-4 py-2.5 rounded-lg transition-all duration-200",
                location.pathname === item.path 
                  ? "bg-secondary text-foreground font-medium" 
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className={cn(
                  "h-4 w-4 transition-colors",
                  location.pathname === item.path ? "text-white" : "group-hover:text-white"
                )} />
                <span className="text-sm">{item.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-auto p-4 border-t border-border">
        <div className="bg-secondary/30 rounded-xl p-4 border border-border/50">
          <p className="text-xs font-medium text-foreground mb-1">Besoin d'aide ?</p>
          <p className="text-[10px] text-muted-foreground mb-3">Consultez notre guide communautaire.</p>
          <Link to="/advice" className="text-[10px] font-bold uppercase tracking-wider text-white hover:underline">
            Voir les conseils
          </Link>
        </div>
      </div>
    </div>
  );
}
