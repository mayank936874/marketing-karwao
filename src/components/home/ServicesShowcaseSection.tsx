'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BrandButton from '@/components/ui/BrandButton';
import { SERVICE_CATEGORIES } from '@/data/company';

gsap.registerPlugin(ScrollTrigger);

const PANEL_STYLES = [
  'bg-white text-[#100E18] border-[#100E18]/10',
  'bg-[#100E18] text-[#F7F4F0] border-[#393340]',
  'bg-[#25172F] text-[#F7F4F0] border-[#7954C8]/40',
  'bg-white text-[#100E18] border-[#FF6838]/30',
  'bg-[#181520] text-[#F7F4F0] border-[#FF6838]/40',
];

export default function ServicesShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        if (!track || !track.parentElement) return;

        const scrollDistance = Math.max(400, track.scrollWidth - track.parentElement.clientWidth);

        gsap.to(track, {
          x: -scrollDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=200%',
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.5,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services-overview"
      className="relative w-full min-h-[92svh] lg:min-h-[100svh] bg-[#F5F2ED] text-[#100E18] py-20 lg:py-16 flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-[1500px] w-full mx-auto px-6 sm:px-10 lg:px-14 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-8 h-[2px] bg-[#FF6838]" />
              <span className="type-label text-[#FF6838]">05 // Services Showcase</span>
            </div>
            <h2 className="type-h1 text-[#100E18]">
              Five Specialized Studios Under One Roof
            </h2>
          </div>
          <BrandButton href="/services" variant="primary" size="md">
            View All Services
          </BrandButton>
        </div>

        {/* Horizontally Moving Service Panels */}
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:flex gap-6 will-change-transform"
          >
            {SERVICE_CATEGORIES.map((cat, idx) => {
              const isLightPanel = idx === 0 || idx === 3;
              return (
                <article
                  key={cat.id}
                  className={`lg:w-[440px] shrink-0 rounded-3xl overflow-hidden border shadow-lg flex flex-col justify-between ${PANEL_STYLES[idx % PANEL_STYLES.length]}`}
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#181520]">
                      <img
                        src={cat.image}
                        alt={cat.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#FF6838] text-[#100E18] font-display text-xs font-extrabold">
                        {cat.number}
                      </span>
                    </div>

                    <div className="p-7 pb-5">
                      <h3 className="type-h3 mb-2">{cat.title}</h3>
                      <p
                        className={`text-sm leading-relaxed mb-5 ${
                          isLightPanel ? 'text-[#4E4858]' : 'text-[#B8B2C1]'
                        }`}
                      >
                        {cat.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.items.slice(0, 6).map((item) => (
                          <span
                            key={item}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                              isLightPanel
                                ? 'bg-[#F5F2ED] text-[#100E18]'
                                : 'bg-white/10 text-[#F7F4F0]'
                            }`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`px-7 pb-6 pt-4 border-t ${
                      isLightPanel ? 'border-[#100E18]/10' : 'border-[#393340]'
                    }`}
                  >
                    <Link
                      href={`/services#${cat.id}`}
                      className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF6838] hover:underline"
                    >
                      Explore {cat.title} →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
