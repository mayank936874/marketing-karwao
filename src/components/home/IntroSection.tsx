'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductShowcase3D from '@/components/three/ProductShowcase3D';
import BrandButton from '@/components/ui/BrandButton';
import { COMPANY } from '@/data/company';

gsap.registerPlugin(ScrollTrigger);

const SHOWCASE_PRODUCTS = [
  {
    num: '01',
    title: 'Premium Visiting Cards',
    desc: 'Matte, velvet, spot UV, and metallic foil cards engineered for memorable first impressions.',
    image: '/images/products/visiting-cards.jpg',
  },
  {
    num: '02',
    title: 'Custom Printed T-Shirts',
    desc: 'Vibrant DTF and screen-printed apparel tailored for teams, events, and brand merch.',
    image: '/images/products/printed-tshirt.jpg',
  },
  {
    num: '03',
    title: 'Customized Coffee Mugs',
    desc: 'Matte black and ceramic mugs with crisp logo printing for daily brand recall.',
    image: '/images/products/custom-mug.jpg',
  },
  {
    num: '04',
    title: 'Customized Water Bottles',
    desc: 'Insulated steel bottles with laser-engraved or UV-printed corporate branding.',
    image: '/frames/merchandise/ezgif-frame-001.jpg',
  },
  {
    num: '05',
    title: 'LED & Glow Sign Boards',
    desc: 'High-visibility illuminated 3D acrylic signage and storefront light boxes.',
    image: '/images/products/led-board.jpg',
  },
  {
    num: '06',
    title: 'Brochures & Catalogues',
    desc: 'Sharp CMYK tri-fold brochures, multi-page catalogues, and promotional flyers.',
    image: '/images/products/brochures.jpg',
  },
  {
    num: '07',
    title: 'School & Institutional Printing',
    desc: 'Custom-bound diaries, calendars, student ID cards, certificates, and report files.',
    image: '/images/products/brochures.jpg',
  },
  {
    num: '08',
    title: 'Corporate Gift Sets',
    desc: 'Curated executive boxes pairing diaries, metal pens, keyrings, and drinkware.',
    image: '/frames/golden/ezgif-frame-045.jpg',
  },
];

export default function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=280%',
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.4,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            const nextIdx = Math.min(
              SHOWCASE_PRODUCTS.length - 1,
              Math.floor(self.progress * SHOWCASE_PRODUCTS.length)
            );
            setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = SHOWCASE_PRODUCTS[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="about-brand"
      className="relative w-full min-h-[92svh] lg:min-h-[100svh] bg-[#F5F2ED] text-[#100E18] flex items-center py-20 lg:py-16 overflow-hidden"
    >
      <div className="max-w-[1500px] w-full mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Who We Are + Stats + 8-Item Progress */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-8 h-[2px] bg-[#FF6838]" />
            <span className="type-label text-[#FF6838]">02 // Who We Are · 3D Product Showcase</span>
          </div>

          <h2 className="type-h1 text-[#100E18]">
            Making Your Brand Visible, Memorable &amp; Recognizable.
          </h2>

          <p className="type-body-lg text-[#4E4858] max-w-xl">
            {COMPANY.intro}
          </p>

          {/* 3 Editorial Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-lg">
            <div className="p-4 rounded-2xl bg-white border border-[#100E18]/10">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#FF6838]">50+</div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#4E4858] mt-1">
                Products
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-[#100E18]/10">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#7954C8]">10+</div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#4E4858] mt-1">
                Industries
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-[#100E18]/10">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#100E18]">100%</div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#4E4858] mt-1">
                Custom Logo
              </div>
            </div>
          </div>

          {/* 8-Product Interactive Step Selector / Progress */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#4E4858]">
              <span>8 Core Product Categories</span>
              <span className="text-[#FF6838]">{current.num} / 08</span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {SHOWCASE_PRODUCTS.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    progressRef.current = (idx + 0.35) / SHOWCASE_PRODUCTS.length;
                  }}
                  className={`py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-[#FF6838] text-[#100E18] shadow-md'
                      : idx < activeIndex
                      ? 'bg-[#100E18] text-[#F7F4F0]'
                      : 'bg-white text-[#4E4858] border border-[#100E18]/15'
                  }`}
                >
                  {item.num}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <BrandButton href="/about" variant="outline-light" size="md">
              Our Story &amp; Mission
            </BrandButton>
          </div>
        </div>

        {/* Right: Active 3D Object + Active Product Photography Card */}
        <div className="lg:col-span-6 space-y-5">
          <ProductShowcase3D
            scrollProgressRef={progressRef}
            totalItems={SHOWCASE_PRODUCTS.length}
          />

          <div className="rounded-3xl bg-white border border-[#100E18]/10 p-5 sm:p-6 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <div className="sm:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden bg-[#181520]">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:col-span-7 space-y-2">
              <span className="type-label text-[#FF6838]">
                Category {current.num}
              </span>
              <h3 className="type-h3 text-[#100E18]">{current.title}</h3>
              <p className="text-sm text-[#4E4858] leading-relaxed">{current.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
