'use client';

import { useState, useEffect, useCallback } from 'react';
import { useScrollSpy } from '@/hooks/useScrollSpy';

const NAV_LINKS = [
  { label: 'Curso', href: '#hero' },
  { label: 'Módulos', href: '#modulos' },
  { label: 'Instrutor', href: '#instrutor' },
  { label: 'FAQ', href: '#faq' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const activeSection = useScrollSpy();

  const handleScroll = useCallback(() => {
    const currentY = window.scrollY;
    setVisible(currentY < lastScrollY || currentY < 80);
    setLastScrollY(currentY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  function scrollTo(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  }

  function isActive(href: string) {
    return activeSection === href.replace('#', '');
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 bg-brand-black/80 backdrop-blur-md transition-transform duration-300 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#hero" onClick={(e) => scrollTo(e, '#hero')} className="font-playfair text-xl text-brand-gold">
          Curso de Fotografia
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className={`text-sm transition-colors ${
                  isActive(link.href) ? 'text-brand-gold' : 'text-brand-white/70 hover:text-brand-white'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#hero"
              onClick={(e) => scrollTo(e, '#hero')}
              className="rounded-full bg-brand-gold px-5 py-2 text-sm font-semibold text-brand-black transition-opacity hover:opacity-90"
            >
              Quero Participar
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          <span className={`block h-0.5 w-6 bg-brand-white transition-transform ${mobileOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-brand-white transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-brand-white transition-transform ${mobileOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-brand-black/95 backdrop-blur-md px-6 pb-6">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className={`block text-lg ${
                    isActive(link.href) ? 'text-brand-gold' : 'text-brand-white/70'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#hero"
                onClick={(e) => scrollTo(e, '#hero')}
                className="inline-block rounded-full bg-brand-gold px-5 py-2 text-sm font-semibold text-brand-black"
              >
                Quero Participar
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
