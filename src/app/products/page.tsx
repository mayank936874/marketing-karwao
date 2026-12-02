'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import SectionContainer from '@/components/ui/SectionContainer';
import ProductCard from '@/components/ui/ProductCard';
import BrandButton from '@/components/ui/BrandButton';
import { PRODUCTS_CATALOGUE, COMPANY } from '@/data/company';

const CATEGORIES = ['All', 'Printing', 'Outdoor', 'Corporate Gifting', 'Institutional', 'Branding'] as const;

function ProductsContentInner({ initialCategory }: { initialCategory: (typeof CATEGORIES)[number] }) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = PRODUCTS_CATALOGUE.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <SectionContainer surface="light">
      {/* Controls: Filters + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#100E18] text-[#F7F4F0] shadow-md'
                  : 'bg-white text-[#4E4858] border border-[#100E18]/15 hover:border-[#FF6838] hover:text-[#100E18]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="w-full lg:w-96">
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products (e.g. Mugs, LED, Visiting Cards)..."
            className="w-full px-5 py-3.5 rounded-full bg-white border border-[#100E18]/15 text-sm text-[#100E18] placeholder:text-[#4E4858]/70 focus:outline-none focus:border-[#FF6838]"
          />
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 px-6 bg-white rounded-3xl border border-[#100E18]/10 space-y-4">
          <h2 className="type-h3 text-[#100E18]">No matching products found</h2>
          <p className="text-sm text-[#4E4858] max-w-md mx-auto">
            We manufacture custom printing and promotional items to order—reach out on WhatsApp with your exact requirement.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <BrandButton
              variant="outline-light"
              size="sm"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </BrandButton>
            <BrandButton href={COMPANY.whatsappUrl} external variant="primary" size="sm">
              WhatsApp Custom Order
            </BrandButton>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} theme="light" />
          ))}
        </div>
      )}
    </SectionContainer>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const param = searchParams.get('cat');
  const validCat = CATEGORIES.includes(param as (typeof CATEGORIES)[number])
    ? (param as (typeof CATEGORIES)[number])
    : 'All';

  return <ProductsContentInner key={validCat} initialCategory={validCat} />;
}

export default function ProductsPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <section className="bg-gradient-to-br from-[#100E18] via-[#181520] to-[#25172F] text-[#F7F4F0] pt-36 pb-20 sm:pt-44 sm:pb-24 border-b border-[#393340]">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-14 space-y-6">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-8 h-[2px] bg-[#FF6838]" />
            <span className="type-label text-[#FF6838]">Products &amp; Catalogue</span>
          </div>
          <h1 className="type-display text-[#F7F4F0] max-w-4xl">
            Customized Printing &amp; Promotional Products
          </h1>
          <p className="type-body-lg text-[#B8B2C1] max-w-2xl">
            Browse our printing, outdoor signage, corporate gifting, and institutional range. Bulk pricing and custom logo branding available on every item.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="bg-[#F5F2ED] py-24 text-center text-[#100E18] font-semibold">
            Loading catalogue...
          </div>
        }
      >
        <ProductsContent />
      </Suspense>
    </div>
  );
}
