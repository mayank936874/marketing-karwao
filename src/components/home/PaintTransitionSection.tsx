'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FrameSequenceCanvas from '@/components/FrameSequenceCanvas';
import { FRAME_SEQUENCES } from '@/data/frames';

gsap.registerPlugin(ScrollTrigger);

export default function PaintTransitionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
          { scaleX: 0.86, scaleY: 0.94, opacity: 0.75 },
          {
            scaleX: 1.04,
            scaleY: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'bottom 20%',
              scrub: true,
            },
          }
        );
      }

      gsap.from('.paint-text', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="paint-transition"
      ref={sectionRef}
      className="relative py-16 lg:py-24 bg-[#000000] overflow-hidden"
    >
      {/* Pure black background, NO red overlay — preserving cyan, blue, purple, pink, orange & yellow */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center mb-8">
        <p className="paint-text text-xs font-bold uppercase tracking-[0.25em] text-cyan-400 mb-2">
          CMYK &amp; Full-Spectrum Color Precision
        </p>
        <h2
          className="paint-text text-2xl sm:text-4xl font-black text-white"
          style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
        >
          Every Shade. Every Surface. Zero Compromise.
        </h2>
      </div>

      {/* Full-viewport-width rainbow liquid paint explosion */}
      <div ref={visualRef} className="relative w-full overflow-hidden">
        <div className="w-full aspect-video max-h-[75vh] mx-auto">
          <FrameSequenceCanvas
            frames={FRAME_SEQUENCES.paint}
            width={1280}
            height={720}
            mode="scroll"
            fit="cover"
            scrollTriggerEl="#paint-transition"
            scrollStart="top 85%"
            scrollEnd="bottom 15%"
            alt="Rainbow liquid paint explosion color spectrum"
            className="w-full h-full object-cover mix-blend-screen"
          />
        </div>
      </div>
    </section>
  );
}
