'use client';

import React from 'react';
import { ProductItem, COMPANY } from '@/data/company';

interface ProductCardProps {
  product: ProductItem;
  theme?: 'light' | 'dark';
  className?: string;
}

export default function ProductCard({
  product,
  theme = 'light',
  className = '',
}: ProductCardProps) {
  const isLight = theme === 'light';

  return (
    <article
      className={`editorial-card rounded-3xl overflow-hidden flex flex-col justify-between border ${
        isLight
          ? 'bg-white border-[#100E18]/10 text-[#100E18] shadow-sm hover:shadow-xl hover:border-[#FF6838]/50'
          : 'bg-[#181520] border-[#393340] text-[#F7F4F0] hover:border-[#FF6838]/60 hover:shadow-2xl hover:shadow-black/40'
      } ${className}`}
    >
      <div>
        {/* Product Image Container — strict 4:3 aspect ratio */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181520]">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#100E18]/85 text-[#F7F4F0] backdrop-blur-md border border-white/10">
              {product.category}
            </span>
          </div>
          <div className="absolute top-3.5 right-3.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#FF6838] text-[#100E18]">
              {product.tag}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 pb-4">
          <h3 className="type-h3 mb-2">{product.name}</h3>
          <p
            className={`text-sm leading-relaxed ${
              isLight ? 'text-[#4E4858]' : 'text-[#B8B2C1]'
            }`}
          >
            {product.description}
          </p>
        </div>
      </div>

      {/* Footer Meta & CTA */}
      <div
        className={`px-6 pb-6 pt-4 mt-2 border-t flex items-center justify-between gap-3 ${
          isLight ? 'border-[#100E18]/10' : 'border-[#393340]'
        }`}
      >
        <div className="text-xs">
          <span className={isLight ? 'text-[#4E4858]' : 'text-[#B8B2C1]'}>Min Order: </span>
          <span className="font-bold">{product.minOrder}</span>
          {product.customizable && (
            <div className="text-[11px] font-semibold text-[#7954C8] mt-0.5">
              ✓ Custom Logo Printing
            </div>
          )}
        </div>

        <a
          href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(
            `Hello Marketing Karwao! I would like to enquire about ${product.name} (${product.category}).`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors duration-300 shrink-0 ${
            isLight
              ? 'bg-[#100E18] text-[#F7F4F0] hover:bg-[#FF6838] hover:text-[#100E18]'
              : 'bg-[#FF6838] text-[#100E18] hover:bg-[#ff7f54]'
          }`}
        >
          Enquire
        </a>
      </div>
    </article>
  );
}
