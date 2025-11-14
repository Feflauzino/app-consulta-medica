'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Pill, Calculator, Stethoscope, Heart, Menu, X, Users, Search, CreditCard } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { href: '/medicamentos', label: 'Medicamentos', icon: Search },
    { href: '/interacao', label: 'Interações', icon: Pill },
    { href: '/dosagem', label: 'Dosagem', icon: Calculator },
    { href: '/sintomas', label: 'Sintomas', icon: Stethoscope },
    { href: '/grupos-especiais', label: 'Grupos Especiais', icon: Users },
  ];

  // Prevent hydration mismatch by only rendering after mount
  if (!mounted) {
    return (
      <nav className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-90 transition-opacity">
              <Heart className="w-7 h-7" />
              <span className="hidden sm:inline">VitalCare</span>
            </Link>
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-200"
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <Link
                href="/planos"
                className="flex items-center gap-2 px-4 py-2 ml-2 bg-amber-500 hover:bg-amber-600 rounded-lg transition-all duration-200 font-semibold"
              >
                <CreditCard className="w-5 h-5" />
                <span>Planos</span>
              </Link>
            </div>
            <button
              className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-90 transition-opacity">
            <Heart className="w-7 h-7" />
            <span className="hidden sm:inline">VitalCare</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-white/20 font-semibold'
                      : 'hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            
            {/* Planos Button - Destacado */}
            <Link
              href="/planos"
              className={`flex items-center gap-2 px-4 py-2 ml-2 rounded-lg transition-all duration-200 font-semibold ${
                pathname === '/planos'
                  ? 'bg-amber-600'
                  : 'bg-amber-500 hover:bg-amber-600'
              }`}
            >
              <CreditCard className="w-5 h-5" />
              <span>Planos</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-white/20 font-semibold'
                      : 'hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            
            {/* Planos Button Mobile */}
            <Link
              href="/planos"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-semibold ${
                pathname === '/planos'
                  ? 'bg-amber-600'
                  : 'bg-amber-500 hover:bg-amber-600'
              }`}
            >
              <CreditCard className="w-5 h-5" />
              <span>Planos</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
