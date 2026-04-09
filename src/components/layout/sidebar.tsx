import { Link, useLocation } from "react-router-dom";
import { Logo } from "../ui/logo";
import { 
  LayoutDashboard, 
  Sprout, 
  Stethoscope, 
  BookOpen, 
  Settings, 
  LogOut,
  CalendarCheck
} from "lucide-react";
import { cn } from "@/src/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Sprout, label: "My Plants", href: "/plants" },
  { icon: Stethoscope, label: "Diagnose", href: "/diagnose" },
  { icon: BookOpen, label: "Care Library", href: "/library" },
  { icon: CalendarCheck, label: "Care Reminders", href: "/reminders" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white border-r border-slate-100 h-screen fixed left-0 top-0 flex flex-col z-40 hidden md:flex">
      <div className="p-6 h-16 flex items-center">
        <Link to="/">
          <Logo />
        </Link>
      </div>
      
      <div className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                isActive 
                  ? "bg-[var(--color-primary-light)]/20 text-[var(--color-primary)]" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
            alt="User" 
            className="w-8 h-8 rounded-full bg-slate-200"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 truncate">Jane Doe</p>
            <p className="text-xs text-slate-500 truncate">jane@example.com</p>
          </div>
          <LogOut size={16} className="text-slate-400" />
        </div>
      </div>
    </aside>
  );
}
