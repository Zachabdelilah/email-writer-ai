'use client';

import Link from "next/link";
import { Mail, Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

interface NavbarProps {
  variant?: "light" | "dark";
}

export default function Navbar({ variant = "light" }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const isLight = variant === "light";

  const containerClasses = isLight
    ? "bg-white/80 backdrop-blur-md text-zinc-900 shadow-sm"
    : "bg-black/20 backdrop-blur-md text-white";

  const linkClasses = isLight
    ? "hover:text-purple-600 transition-colors"
    : "hover:text-white/80 transition-colors";

  const handleTemplatesClick = (e: React.MouseEvent) => {
    if (isHomePage) {
      e.preventDefault();
      document.getElementById('templates')?.scrollIntoView({
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`sticky top-0 z-50 ${containerClasses}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
            <Mail className="w-6 h-6" />
            EmailGenius
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className={linkClasses}>
              Home
            </Link>

            <Link
              href="/#templates"
              className={linkClasses}
              onClick={handleTemplatesClick}
            >
              Templates
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={`md:hidden ${isLight ? "bg-white" : "bg-zinc-900"} border-t ${isLight ? "border-zinc-200" : "border-zinc-700"}`}>
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/"
              className={`block py-2 ${linkClasses}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/#templates"
              className={`block py-2 ${linkClasses}`}
              onClick={handleTemplatesClick}
            >
              Templates
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
