'use client';

import Link from 'next/link';
import { COMPANY } from '@/data/company';

const POPULAR_SERVICES = [
  'Visiting Cards',
  'Flex & Sunpack Printing',
  'LED & Glow Sign Boards',
  'Customized Mugs',
  'Printed T-Shirts',
  'Brochures & Catalogues',
  'School Diaries & ID Cards',
  'Corporate Gift Sets',
];

export default function Footer() {
  return (
    <footer className="bg-[#100E18] border-t border-[#393340] text-[#F7F4F0]">
      <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-14 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-3.5 h-3.5 rounded-sm bg-[#FF6838] rotate-45" />
              <span className="font-display text-2xl font-extrabold tracking-tight">
                MARKETING KARWAO
              </span>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6838]">
              {COMPANY.tagline}
            </p>
            <p className="text-sm text-[#B8B2C1] leading-relaxed max-w-sm">
              {COMPANY.intro}
            </p>
            <p className="text-xs text-[#B8B2C1] pt-2">
              Business Hours: <span className="text-[#F7F4F0] font-semibold">{COMPANY.hours}</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="type-label text-[#FF6838] mb-5">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { href: '/', label: 'Home' },
                { href: '/services', label: 'Services' },
                { href: '/products', label: 'Products' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#B8B2C1] hover:text-[#FF6838] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Services */}
          <div className="lg:col-span-3">
            <h3 className="type-label text-[#FF6838] mb-5">Popular Services</h3>
            <ul className="grid grid-cols-1 gap-2.5 text-sm text-[#B8B2C1]">
              {POPULAR_SERVICES.map((item) => (
                <li key={item}>
                  <Link href="/services" className="hover:text-[#F7F4F0] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="type-label text-[#FF6838] mb-5">Contact Studio</h3>
            <div className="space-y-3 text-sm text-[#B8B2C1]">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#B8B2C1]/70">
                  Call / WhatsApp
                </div>
                <a
                  href={`tel:+91${COMPANY.phone}`}
                  className="text-base font-bold text-[#F7F4F0] hover:text-[#FF6838] transition-colors"
                >
                  {COMPANY.phoneFormatted}
                </a>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#B8B2C1]/70">
                  Location
                </div>
                <p className="leading-relaxed">{COMPANY.address}</p>
              </div>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25d366] text-[#100E18] font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity mt-2"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#393340] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8B2C1]">
          <p>© 2026 Marketing Karwao. All rights reserved.</p>
          <a
            href={`https://${COMPANY.website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF6838] transition-colors"
          >
            {COMPANY.website}
          </a>
        </div>
      </div>
    </footer>
  );
}
