'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { SERVICE_CATEGORIES, COMPANY } from '@/data/company';

const PRODUCT_DROPDOWN_LINKS = [
  { label: 'All Products', href: '/products', desc: 'Complete printing & branding catalogue' },
  { label: 'Printing Services', href: '/products?cat=Printing', desc: 'Visiting cards, brochures & flyers' },
  { label: 'Outdoor Advertising', href: '/products?cat=Outdoor', desc: 'LED boards, flex & sunpack' },
  { label: 'Corporate Gifting', href: '/products?cat=Corporate%20Gifting', desc: 'Mugs, T-shirts, bottles & gift sets' },
  { label: 'School & Institutional', href: '/products?cat=Institutional', desc: 'Diaries, calendars & ID cards' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'products' | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<'services' | 'products' | null>(null);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !navRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.nav-entrance', {
        y: -18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (menu: 'services' | 'products') => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenDropdown(menu);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-400 ${
        isScrolled
          ? 'bg-[#100E18]/92 backdrop-blur-xl border-b border-[#393340]/80 py-3.5 shadow-2xl shadow-black/40'
          : 'bg-gradient-to-b from-[#100E18]/90 via-[#100E18]/55 to-transparent py-5'
      }`}
    >
      <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-8">
        {/* Wordmark Logo */}
        <Link
          href="/"
          className="nav-entrance flex items-center gap-3 group shrink-0"
          aria-label="Marketing Karwao Home"
        >
          <span className="w-3.5 h-3.5 rounded-sm bg-[#FF6838] rotate-45 group-hover:rotate-90 transition-transform duration-300" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#F7F4F0] group-hover:text-[#FF6838] transition-colors">
              MARKETING KARWAO
            </span>
            <span className="text-[10px] font-semibold tracking-[0.26em] text-[#B8B2C1] uppercase mt-1">
              Your Identity, Our Quality
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-9" aria-label="Main Navigation">
          <Link
            href="/"
            className={`nav-entrance nav-link text-sm font-semibold tracking-wide transition-colors ${
              pathname === '/' ? 'text-[#FF6838] active' : 'text-[#F7F4F0] hover:text-[#FF6838]'
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            className="nav-entrance relative"
            onMouseEnter={() => handleMouseEnter('services')}
            onMouseLeave={handleMouseLeave}
          >
            <div className="flex items-center gap-1.5">
              <Link
                href="/services"
                className={`nav-link text-sm font-semibold tracking-wide transition-colors ${
                  pathname === '/services'
                    ? 'text-[#FF6838] active'
                    : 'text-[#F7F4F0] hover:text-[#FF6838]'
                }`}
              >
                Services
              </Link>
              <button
                type="button"
                aria-expanded={openDropdown === 'services'}
                aria-label="Toggle Services Menu"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'services' ? null : 'services')
                }
                className="text-[#B8B2C1] hover:text-[#FF6838] p-1 transition-transform duration-200"
              >
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'services' ? 'rotate-180 text-[#FF6838]' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {openDropdown === 'services' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[420px]">
                <div className="rounded-2xl bg-[#181520] border border-[#393340] p-4 shadow-2xl shadow-black/60 space-y-1.5">
                  {SERVICE_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/services#${cat.id}`}
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#25172F] transition-colors group"
                    >
                      <span className="text-xs font-extrabold text-[#FF6838] pt-0.5">
                        {cat.number}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#F7F4F0] group-hover:text-[#FF6838] transition-colors">
                          {cat.title}
                        </div>
                        <div className="text-xs text-[#B8B2C1] line-clamp-1 mt-0.5">
                          {cat.items.slice(0, 3).join(' · ')}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Products Dropdown */}
          <div
            className="nav-entrance relative"
            onMouseEnter={() => handleMouseEnter('products')}
            onMouseLeave={handleMouseLeave}
          >
            <div className="flex items-center gap-1.5">
              <Link
                href="/products"
                className={`nav-link text-sm font-semibold tracking-wide transition-colors ${
                  pathname === '/products'
                    ? 'text-[#FF6838] active'
                    : 'text-[#F7F4F0] hover:text-[#FF6838]'
                }`}
              >
                Products
              </Link>
              <button
                type="button"
                aria-expanded={openDropdown === 'products'}
                aria-label="Toggle Products Menu"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'products' ? null : 'products')
                }
                className="text-[#B8B2C1] hover:text-[#FF6838] p-1 transition-transform duration-200"
              >
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'products' ? 'rotate-180 text-[#FF6838]' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {openDropdown === 'products' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[340px]">
                <div className="rounded-2xl bg-[#181520] border border-[#393340] p-3.5 shadow-2xl shadow-black/60 space-y-1">
                  {PRODUCT_DROPDOWN_LINKS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="block p-3 rounded-xl hover:bg-[#25172F] transition-colors group"
                    >
                      <div className="text-sm font-bold text-[#F7F4F0] group-hover:text-[#FF6838] transition-colors">
                        {item.label}
                      </div>
                      <div className="text-xs text-[#B8B2C1] mt-0.5">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/about"
            className={`nav-entrance nav-link text-sm font-semibold tracking-wide transition-colors ${
              pathname === '/about' ? 'text-[#FF6838] active' : 'text-[#F7F4F0] hover:text-[#FF6838]'
            }`}
          >
            About
          </Link>

          <Link
            href="/contact"
            className={`nav-entrance nav-link text-sm font-semibold tracking-wide transition-colors ${
              pathname === '/contact'
                ? 'text-[#FF6838] active'
                : 'text-[#F7F4F0] hover:text-[#FF6838]'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-4">
          <a
            href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(
              'Hello Marketing Karwao! I would like to request a quote.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-entrance hidden sm:inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF6838] text-[#100E18] font-bold text-xs uppercase tracking-wider hover:bg-[#ff7f54] shadow-lg shadow-[#FF6838]/25 transition-all duration-300"
          >
            Get Quote
          </a>

          <button
            type="button"
            className="lg:hidden w-11 h-11 rounded-xl border border-[#393340] bg-[#181520] flex flex-col items-center justify-center gap-1.5 z-[1010]"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
          >
            <span
              className={`block h-0.5 w-5 bg-[#F7F4F0] transition-all duration-300 ${
                isMobileOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-[#F7F4F0] transition-all duration-300 ${
                isMobileOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-[#F7F4F0] transition-all duration-300 ${
                isMobileOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 top-0 bg-[#100E18]/98 backdrop-blur-2xl z-[1005] lg:hidden transition-all duration-400 overflow-y-auto ${
          isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="min-h-screen px-6 pt-28 pb-12 flex flex-col justify-between max-w-lg mx-auto">
          <div className="space-y-4">
            <Link
              href="/"
              onClick={() => setIsMobileOpen(false)}
              className={`block text-2xl font-display font-bold py-2 ${
                pathname === '/' ? 'text-[#FF6838]' : 'text-[#F7F4F0]'
              }`}
            >
              Home
            </Link>

            {/* Mobile Services Accordion */}
            <div className="border-y border-[#393340] py-3">
              <div className="flex items-center justify-between">
                <Link
                  href="/services"
                  onClick={() => setIsMobileOpen(false)}
                  className={`text-2xl font-display font-bold ${
                    pathname === '/services' ? 'text-[#FF6838]' : 'text-[#F7F4F0]'
                  }`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    setMobileSubmenu(mobileSubmenu === 'services' ? null : 'services')
                  }
                  className="px-3 py-1 text-sm font-bold text-[#FF6838]"
                  aria-label="Expand services"
                >
                  {mobileSubmenu === 'services' ? '−' : '+'}
                </button>
              </div>
              {mobileSubmenu === 'services' && (
                <div className="mt-3 pl-3 space-y-2 border-l border-[#393340]">
                  {SERVICE_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/services#${cat.id}`}
                      onClick={() => setIsMobileOpen(false)}
                      className="block py-1 text-sm text-[#B8B2C1] hover:text-[#FF6838]"
                    >
                      {cat.number}. {cat.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Products Accordion */}
            <div className="border-b border-[#393340] pb-3">
              <div className="flex items-center justify-between">
                <Link
                  href="/products"
                  onClick={() => setIsMobileOpen(false)}
                  className={`text-2xl font-display font-bold ${
                    pathname === '/products' ? 'text-[#FF6838]' : 'text-[#F7F4F0]'
                  }`}
                >
                  Products
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    setMobileSubmenu(mobileSubmenu === 'products' ? null : 'products')
                  }
                  className="px-3 py-1 text-sm font-bold text-[#FF6838]"
                  aria-label="Expand products"
                >
                  {mobileSubmenu === 'products' ? '−' : '+'}
                </button>
              </div>
              {mobileSubmenu === 'products' && (
                <div className="mt-3 pl-3 space-y-2 border-l border-[#393340]">
                  {PRODUCT_DROPDOWN_LINKS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="block py-1 text-sm text-[#B8B2C1] hover:text-[#FF6838]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={() => setIsMobileOpen(false)}
              className={`block text-2xl font-display font-bold py-2 ${
                pathname === '/about' ? 'text-[#FF6838]' : 'text-[#F7F4F0]'
              }`}
            >
              About
            </Link>

            <Link
              href="/contact"
              onClick={() => setIsMobileOpen(false)}
              className={`block text-2xl font-display font-bold py-2 ${
                pathname === '/contact' ? 'text-[#FF6838]' : 'text-[#F7F4F0]'
              }`}
            >
              Contact
            </Link>
          </div>

          <div className="pt-8 space-y-4">
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-4 rounded-full bg-[#FF6838] text-[#100E18] font-bold text-sm uppercase tracking-wider"
            >
              Get Quote on WhatsApp
            </a>
            <p className="text-xs text-[#B8B2C1] text-center">{COMPANY.shortAddress}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
