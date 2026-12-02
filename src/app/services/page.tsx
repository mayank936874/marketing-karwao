'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SectionContainer from '@/components/ui/SectionContainer';
import BrandButton from '@/components/ui/BrandButton';
import { SERVICE_CATEGORIES, WORKING_PROCESS, COMPANY } from '@/data/company';
import { revealOnScroll } from '@/lib/animations';

export default function ServicesPage() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (listRef.current) {
        revealOnScroll('.service-row-reveal', listRef.current, { stagger: 0.1 });
      }
    }, listRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full overflow-x-hidden">
      {/* Editorial Hero */}
      <section className="bg-gradient-to-br from-[#100E18] via-[#181520] to-[#25172F] text-[#F7F4F0] pt-36 pb-20 sm:pt-44 sm:pb-24 border-b border-[#393340]">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-14 space-y-6">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-8 h-[2px] bg-[#FF6838]" />
            <span className="type-label text-[#FF6838]">Our Services</span>
          </div>
          <h1 className="type-display text-[#F7F4F0] max-w-4xl">
            Complete Printing &amp; Branding Under One Roof
          </h1>
          <p className="type-body-lg text-[#B8B2C1] max-w-2xl">
            {COMPANY.introSub}
          </p>
        </div>
      </section>

      {/* 5 Detailed Service Sections */}
      <SectionContainer surface="light" id="services-directory">
        <div ref={listRef} className="space-y-10">
          {SERVICE_CATEGORIES.map((category) => (
            <article
              id={category.id}
              key={category.id}
              className="service-row-reveal scroll-mt-28 rounded-3xl bg-white border border-[#100E18]/10 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Image Column */}
              <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto bg-[#181520] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content Column */}
              <div className="lg:col-span-8 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <span className="type-label text-[#FF6838]">
                      Category {category.number}
                    </span>
                    <BrandButton
                      href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(
                        `Hello Marketing Karwao! I would like a quote for ${category.title}.`
                      )}`}
                      external
                      variant="primary"
                      size="sm"
                    >
                      Get Quote
                    </BrandButton>
                  </div>
                  <h2 className="type-h2 text-[#100E18] mb-3">{category.title}</h2>
                  <p className="type-body text-[#4E4858] max-w-2xl mb-6">
                    {category.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {category.items.map((item) => (
                      <div
                        key={item}
                        className="px-4 py-3 rounded-xl bg-[#F5F2ED] text-sm font-semibold text-[#100E18] flex items-center gap-2.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF6838] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionContainer>

      {/* Working Process */}
      <SectionContainer surface="secondary" id="process">
        <div className="space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="type-label text-[#FF6838]">Our Working Process</span>
            <h2 className="type-h1 text-[#F7F4F0]">Easy Ordering. Professional Results.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {WORKING_PROCESS.map((s) => (
              <div
                key={s.step}
                className="p-6 rounded-2xl bg-[#100E18] border border-[#393340] space-y-3"
              >
                <div className="font-display text-2xl font-extrabold text-[#FF6838]">
                  {s.step}
                </div>
                <h3 className="type-h3 text-[#F7F4F0]">{s.title}</h3>
                <p className="text-sm text-[#B8B2C1] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
