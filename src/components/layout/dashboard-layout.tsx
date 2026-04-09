import { Outlet } from "react-router-dom";
import { Sidebar } from "./sidebar";
import { Menu } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import { Logo } from "../ui/logo";
import { Link } from "react-router-dom";

export function DashboardLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Sidebar />
      
      {/* Mobile Header */}
      <div className="md:hidden h-16 bg-white border-b border-slate-100 flex items-center justify-between px-4 sticky top-0 z-30">
        <Link to="/">
          <Logo />
        </Link>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <Menu />
        </Button>
      </div>

      {/* Mobile Menu Overlay - Simplified for now */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-20 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="bg-white w-64 h-full p-4" onClick={e => e.stopPropagation()}>
             {/* Reusing sidebar logic conceptually, but keeping it simple here */}
             <div className="space-y-4 mt-12">
                <Link to="/dashboard" className="block py-2 font-medium" onClick={() => setIsMobileMenuOpen(false)}>Dashboard</Link>
                <Link to="/plants" className="block py-2 font-medium" onClick={() => setIsMobileMenuOpen(false)}>My Plants</Link>
                <Link to="/diagnose" className="block py-2 font-medium" onClick={() => setIsMobileMenuOpen(false)}>Diagnose</Link>
                <Link to="/library" className="block py-2 font-medium" onClick={() => setIsMobileMenuOpen(false)}>Library</Link>
             </div>
          </div>
        </div>
      )}

      <main className="md:pl-64 min-h-screen transition-all duration-300 ease-in-out">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
