'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FrameSequenceCanvas from '@/components/FrameSequenceCanvas';
import ProductCard from '@/components/ui/ProductCard';
import BrandButton from '@/components/ui/BrandButton';
import { PRODUCTS_CATALOGUE } from '@/data/company';
import { FRAME_SEQUENCES } from '@/data/frames';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [activeCardIdx, setActiveCardIdx] = useState(0);

  const featured = PRODUCTS_CATALOGUE.slice(0, 8);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        if (!track || !track.parentElement) return;

        const scrollDistance = Math.max(500, track.scrollWidth - track.parentElement.clientWidth);

        gsap.to(track, {
          x: -scrollDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=240%',
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.5,
            onUpdate: (self) => {
              progressRef.current = self.progress;
              const next = Math.min(
                featured.length - 1,
                Math.floor(self.progress * featured.length)
              );
              setActiveCardIdx((prev) => (prev !== next ? next : prev));
            },
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [featured.length]);

  return (
    <section
      ref={sectionRef}
      id="featured-products"
      className="relative w-full min-h-[92svh] lg:min-h-[100svh] bg-[#181520] text-[#F7F4F0] py-20 lg:py-14 flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-[1500px] w-full mx-auto px-6 sm:px-10 lg:px-14 space-y-8">
        {/* Top Row: Golden Stage Scroll Sequence + Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-[#0d0a06] border border-[#393340] aspect-video max-h-[260px]">
            <FrameSequenceCanvas
              frames={FRAME_SEQUENCES.golden}
              width={1280}
              height={720}
              mode="external"
              progressRef={progressRef}
              fit="cover"
              alt="Golden circular luxury product showcase stage"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="type-label text-[#FF6838]">
                06 // Featured Products Gallery ({String(activeCardIdx + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')})
              </span>
              <h2 className="type-h2 text-[#F7F4F0]">
                Crafted For Every Brand Touchpoint
              </h2>
              <p className="text-sm text-[#B8B2C1] max-w-xl">
                Scroll vertically to glide horizontally through our signature printing, signage, and corporate gifting products.
              </p>
            </div>
            <BrandButton href="/products" variant="primary" size="md" className="shrink-0">
              Full Catalogue
            </BrandButton>
          </div>
        </div>

        {/* Horizontal Scrolling Product Gallery */}
        <div className="overflow-hidden py-4">
          <div
            ref={trackRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:flex gap-7 will-change-transform items-stretch"
          >
            {featured.map((product, idx) => {
              const isActive = idx === activeCardIdx;
              return (
                <div
                  key={product.id}
                  className={`lg:w-[370px] shrink-0 transition-transform duration-300 ${
                    isActive
                      ? 'lg:scale-[1.03] ring-2 ring-[#FF6838] rounded-3xl'
                      : 'lg:opacity-85'
                  }`}
                >
                  <ProductCard product={product} theme="dark" className="h-full" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
