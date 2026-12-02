'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FrameSequenceCanvas from '@/components/FrameSequenceCanvas';
import HeroStudioScene from '@/components/three/HeroStudioScene';
import BrandButton from '@/components/ui/BrandButton';
import { FRAME_SEQUENCES } from '@/data/frames';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const characterWrapRef = useRef<HTMLDivElement>(null);
  const orangeShapeRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (characterWrapRef.current) {
        gsap.from(characterWrapRef.current, {
          opacity: 0,
          scale: 0.96,
          duration: 1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // Desktop pinned scroll-locked hero sequence
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=110%',
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.5,
            onUpdate: (self) => {
              scrollProgressRef.current = self.progress;
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        if (orangeShapeRef.current) {
          tl.to(orangeShapeRef.current, { scale: 1.12, rotate: 8, ease: 'none' }, 0);
        }
        if (characterWrapRef.current) {
          tl.to(characterWrapRef.current, { y: -16, scale: 1.02, ease: 'none' }, 0);
        }
        if (rightColRef.current) {
          tl.to(rightColRef.current, { y: -22, ease: 'none' }, 0);
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92svh] lg:min-h-[100svh] w-full overflow-hidden bg-gradient-to-br from-[#100E18] via-[#181520] to-[#25172F] text-[#F7F4F0] flex items-center pt-28 pb-16 lg:pt-24 lg:pb-12"
    >
      {/* Atmospheric Violet & Orange Lighting */}
      <div
        className="pointer-events-none absolute -top-28 -right-24 w-[560px] h-[560px] rounded-full opacity-30 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #7954C8 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 w-[480px] h-[480px] rounded-full opacity-20 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #FF6838 0%, transparent 70%)' }}
      />

      {/* Three.js Studio Geometric Scene */}
      <HeroStudioScene scrollProgressRef={scrollProgressRef} />

      <div className="relative z-10 max-w-[1500px] w-full mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT: Scroll-Controlled Character Composition + Large Orange Geometric Shape */}
        <div className="lg:col-span-5 relative flex items-center justify-center order-2 lg:order-1">
          <div
            ref={orangeShapeRef}
            aria-hidden="true"
            className="absolute w-[290px] sm:w-[360px] lg:w-[410px] h-[360px] sm:h-[440px] lg:h-[500px] rounded-[48px] bg-[#FF6838] -rotate-6 shadow-2xl shadow-[#FF6838]/30"
          />
          <div
            aria-hidden="true"
            className="absolute w-[290px] sm:w-[360px] lg:w-[410px] h-[360px] sm:h-[440px] lg:h-[500px] rounded-[48px] border-2 border-[#7954C8]/60 rotate-3 translate-x-3 translate-y-3 pointer-events-none"
          />

          <div
            ref={characterWrapRef}
            className="relative z-10 w-full max-w-[290px] sm:max-w-[330px] lg:max-w-[360px] aspect-[9/16] rounded-[36px] overflow-hidden border border-white/15 bg-[#100E18] shadow-2xl shadow-black/70"
          >
            <FrameSequenceCanvas
              frames={FRAME_SEQUENCES.anime}
              width={720}
              height={1280}
              mode="external"
              progressRef={scrollProgressRef}
              fit="contain"
              alt="Marketing Karwao Creative Studio Character"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* RIGHT: Oversized Editorial Typography & CTAs */}
        <div ref={rightColRef} className="lg:col-span-7 flex flex-col items-start order-1 lg:order-2">
          <div className="hero-stagger inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#181520]/90 border border-[#393340] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#FF6838]" />
            <span className="type-label text-[#B8B2C1]">
              Marketing Karwao · Creative Printing Studio
            </span>
          </div>

          <h1 className="hero-stagger type-display text-[#F7F4F0] mb-6">
            MAKE YOUR
            <br />
            <span className="text-[#FF6838]">BRAND</span>
            <br />
            UNMISSABLE.
          </h1>

          <p className="hero-stagger type-body-lg text-[#B8B2C1] max-w-xl mb-8">
            From creative printing to powerful branding. We turn your ideas into something people remember.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-4 mb-10">
            <BrandButton href="/products" variant="primary" size="lg">
              Explore Our Work
            </BrandButton>
            <BrandButton href="/services" variant="outline-dark" size="lg">
              Discover Services
            </BrandButton>
          </div>

          {/* Scroll Progress Micro-Bar */}
          <div className="hero-stagger w-full max-w-md space-y-2">
            <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-[#B8B2C1]">
              <span>Scroll to animate studio</span>
              <span className="text-[#FF6838]">01 // Hero</span>
            </div>
            <div className="h-[2px] w-full bg-[#393340] overflow-hidden rounded-full">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-[#FF6838] origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
