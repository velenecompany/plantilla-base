'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/about' },
  { label: 'Servicios', href: '/services' },
  { label: 'Contacto', href: '/contact' },
];

const BRAND_NAME = 'MI MARCA';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm border-b border-gray-100' : 'bg-transparent'}`}>
      <nav className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-wider uppercase">
          {BRAND_NAME}
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <Link key={link.href} href={link.href} className="text-xs tracking-widest uppercase text-gray-500 hover:text-gray-900 transition-colors">
              {link.label}
            </Link>
          ))}
        </div>
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <div className={`w-5 h-px bg-gray-900 transition-all mb-1.5 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-5 h-px bg-gray-900 transition-all mb-1.5 ${menuOpen ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-px bg-gray-900 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-8">
          {NAV_LINKS.map(link => (
            <Link key={link.href} href={link.href}
              className="block text-sm tracking-widest uppercase py-3 border-b border-gray-100 last:border-0"
              onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
