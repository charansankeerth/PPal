import { Link } from "react-router-dom";
import { Logo } from "../ui/logo";
import { Button } from "../ui/button";

export function Navbar() {
  return (
    <nav className="w-full border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/">
          <Logo />
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-slate-600 hover:text-[var(--color-primary)]">
            Features
          </Link>
          <Link to="/" className="text-sm font-medium text-slate-600 hover:text-[var(--color-primary)]">
            How it Works
          </Link>
          <Link to="/library" className="text-sm font-medium text-slate-600 hover:text-[var(--color-primary)]">
            Library
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/dashboard">
            <Button variant="ghost" className="hidden sm:inline-flex">Log In</Button>
          </Link>
          <Link to="/dashboard">
            <Button>Get Started</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
