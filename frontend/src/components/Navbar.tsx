'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Brain } from 'lucide-react';
import clsx from 'clsx';

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { href: '/process', label: 'Process' },
    { href: '/technology', label: 'Technology' },
  ];

  return (
    <nav className="sticky top-0 w-full z-50 glass-panel border-b border-white/5 py-4">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center shadow-lg shadow-cyber-blue/20">
            <Brain className="text-white" size={24} />
          </div>
          <span className="text-xl font-black tracking-tighter gradient-text uppercase hidden sm:block">AI Course Platform</span>
        </Link>
        
        <div className="flex items-center gap-6 md:gap-8">
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-widest text-gray-400">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className={clsx(
                  "transition-colors hover:text-cyber-blue",
                  pathname === link.href ? "text-cyber-blue" : ""
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-semibold uppercase tracking-widest text-white hover:text-cyber-blue transition-colors">Sign In</Link>
            <Link href="/register" className="cyber-button text-xs py-2 px-6">Join Mission</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
