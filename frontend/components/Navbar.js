'use client';
import Link from 'next/link';
import { Search, Menu, User, ShoppingBag } from 'lucide-react';
import { useState, useEffect } from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">C</div>
          <span className="text-2xl font-serif font-bold tracking-tight text-foreground">
            Cater<span className="text-primary">Ease</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
          <Link href="/search" className="hover:text-primary transition-colors">Find Caterers</Link>
          <Link href="/post-caterers" className="hover:text-primary transition-colors">Post a Caterer</Link>
        </div>

        <div className="flex items-center gap-4">
          {/* <button className="p-2 hover:bg-accent rounded-full transition-colors">
            <Search className="w-5 h-5" />
          </button> */}
          <button className="md:hidden p-2">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}
