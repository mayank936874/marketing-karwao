'use client';

import React from 'react';
import Link from 'next/link';

interface BrandButtonProps {
  href?: string;
  external?: boolean;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline-dark' | 'outline-light';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit';
}

const VARIANT_CLASSES = {
  primary:
    'bg-[#FF6838] text-[#100E18] hover:bg-[#ff7f54] shadow-lg shadow-[#FF6838]/25 hover:shadow-[#FF6838]/40',
  secondary:
    'bg-[#7954C8] text-[#F7F4F0] hover:bg-[#8c68d8] shadow-lg shadow-[#7954C8]/25',
  'outline-dark':
    'border border-[#393340] text-[#F7F4F0] hover:border-[#FF6838] hover:bg-[#FF6838]/10',
  'outline-light':
    'border border-[#100E18]/25 text-[#100E18] hover:border-[#FF6838] hover:bg-[#FF6838] hover:text-[#100E18]',
};

const SIZE_CLASSES = {
  sm: 'px-5 py-2.5 text-xs',
  md: 'px-7 py-3.5 text-xs sm:text-sm',
  lg: 'px-9 py-4 text-sm',
};

export default function BrandButton({
  href,
  external = false,
  onClick,
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  type = 'button',
}: BrandButtonProps) {
  const base = `inline-flex items-center justify-center gap-2 rounded-full font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={base}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={base}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={base}>
      {children}
    </button>
  );
}
