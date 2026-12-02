'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FrameSequenceCanvas from '@/components/FrameSequenceCanvas';
import PrintingProcess3D from '@/components/three/PrintingProcess3D';
import BrandButton from '@/components/ui/BrandButton';
import { FRAME_SEQUENCES } from '@/data/frames';

gsap.registerPlugin(ScrollTrigger);

const PRINTING_STAGES = [
  { num: '01', title: 'Digital Design Appears', desc: 'Your vector artwork & brand layout enter pre-press calibration.' },
  { num: '02', title: 'Enters Printing Press', desc: 'Color-separated plates load onto high-precision offset & digital rollers.' },
  { num: '03', title: 'Mechanism Activates', desc: 'Calibrated cylinders synchronize speed, pressure, and sheet registration.' },
  { num: '04', title: 'Colours & Ink Appear', desc: 'Full-spectrum CMYK inks transfer cleanly across coated & textured stocks.' },
  { num: '05', title: 'Printed Material Emerges', desc: 'Lamination, die-cutting, and UV finishes lock in lasting durability.' },
  { num: '06', title: 'Final Product Presented', desc: 'Quality-checked prints & signage ready to elevate your brand.' },
];

export default function CreativePrintingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [stageIdx, setStageIdx] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=200%',
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.45,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            const next = Math.min(
              PRINTING_STAGES.length - 1,
              Math.floor(self.progress * PRINTING_STAGES.length)
            );
            setStageIdx((prev) => (prev !== next ? next : prev));
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentStage = PRINTING_STAGES[stageIdx];

  return (
    <section
      id="creative-printing"
      ref={sectionRef}
      className="relative w-full min-h-[92svh] lg:min-h-[100svh] overflow-hidden bg-gradient-to-b from-[#100E18] via-[#171222] to-[#25172F] text-[#F7F4F0] py-16 lg:py-14 flex items-center"
    >
      <div className="max-w-[1500px] w-full mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Headline + 6-Stage Scroll Timeline + 3D CMYK Stage */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-8 h-[2px] bg-[#FF6838]" />
            <span className="type-label text-[#FF6838]">04 // Printing Technology Showcase</span>
          </div>

          <h2 className="type-h1 text-[#F7F4F0]">
            From Digital Ideas To <span className="text-[#FF6838]">Real-World Impact.</span>
          </h2>

          {/* Active Stage Card */}
          <div className="p-5 rounded-2xl bg-[#100E18]/85 border border-[#FF6838]/40 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-widest text-[#FF6838]">
              <span>Stage {currentStage.num} / 06</span>
              <span>Scroll Controlled</span>
            </div>
            <h3 className="type-h3 text-[#F7F4F0]">{currentStage.title}</h3>
            <p className="text-sm text-[#B8B2C1]">{currentStage.desc}</p>
          </div>

          {/* 6 Stage Pills */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {PRINTING_STAGES.map((st, idx) => (
              <button
                key={st.num}
                type="button"
                onClick={() => {
                  setStageIdx(idx);
                  progressRef.current = (idx + 0.4) / PRINTING_STAGES.length;
                }}
                className={`py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  idx === stageIdx
                    ? 'bg-[#FF6838] text-[#100E18]'
                    : idx < stageIdx
                    ? 'bg-[#7954C8] text-[#F7F4F0]'
                    : 'bg-[#100E18] text-[#B8B2C1] border border-[#393340]'
                }`}
              >
                {st.num}
              </button>
            ))}
          </div>

          <PrintingProcess3D progressRef={progressRef} />
        </div>

        {/* Right: Scroll-Locked 63-frame Rainbow Liquid Paint Sequence */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-3xl overflow-hidden bg-[#000000] border border-[#393340] shadow-2xl">
            <div className="w-full aspect-video">
              <FrameSequenceCanvas
                frames={FRAME_SEQUENCES.paint}
                width={1280}
                height={720}
                mode="external"
                progressRef={progressRef}
                fit="cover"
                alt="Full-spectrum CMYK liquid ink explosion"
                className="w-full h-full object-cover mix-blend-screen"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#B8B2C1] max-w-md">
              Offset, digital, UV, and large-format workflows calibrated for vivid color accuracy.
            </p>
            <BrandButton href="/services" variant="primary" size="md">
              Explore Printing Tech
            </BrandButton>
          </div>
        </div>
      </div>
    </section>
  );
}
