"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, MapPin, Music, Utensils, Users, BookOpen, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/travel', label: 'ভ্রমণ', labelEn: 'Travel', icon: MapPin },
  { href: '/food', label: 'খাবার', labelEn: 'Food', icon: Utensils },
  { href: '/artists', label: 'শিল্পী', labelEn: 'Artists', icon: Users },
  { href: '/lessons', label: 'শিক্ষা', labelEn: 'Lessons', icon: Music },
  { href: '/guidelines', label: 'নির্দেশনা', labelEn: 'Guidelines', icon: BookOpen },
  { href: '/about', label: 'আমাদের সম্পর্কে', labelEn: 'About', icon: FileText },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-parchment/90 backdrop-blur-sm border-b border-clay-light">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-bengali text-2xl font-bold text-ink group-hover:text-terracotta transition-colors">
              আঙন
            </span>
            <span className="hidden sm:inline text-xs text-clay-dark font-mono tracking-wider">
              AMAR ANGON
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-3 py-2 rounded-md text-sm font-bengali transition-colors',
                  'text-ink/70 hover:text-ink hover:bg-clay-light/50'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-md text-ink hover:bg-clay-light/50"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-clay-light bg-parchment">
          <nav className="px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-bengali text-ink/80 hover:text-ink hover:bg-clay-light/50"
                >
                  <Icon size={16} className="text-clay-dark" />
                  <span>{item.label}</span>
                  <span className="ml-auto text-xs text-clay-dark font-mono">{item.labelEn}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
