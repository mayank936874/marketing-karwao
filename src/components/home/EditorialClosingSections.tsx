'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionContainer from '@/components/ui/SectionContainer';
import BrandButton from '@/components/ui/BrandButton';
import {
  WHY_CHOOSE_US,
  INDUSTRIES,
  WORKING_PROCESS,
  FAQS,
  COMPANY,
} from '@/data/company';

gsap.registerPlugin(ScrollTrigger);

export default function EditorialClosingSections() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState(0);
  const processSectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        ScrollTrigger.create({
          trigger: processSectionRef.current,
          start: 'top top',
          end: '+=180%',
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.45,
          onUpdate: (self) => {
            if (progressLineRef.current) {
              progressLineRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const next = Math.min(
              WORKING_PROCESS.length - 1,
              Math.floor(self.progress * WORKING_PROCESS.length)
            );
            setActiveStep((prev) => (prev !== next ? next : prev));
          },
        });
      });
    }, processSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* SECTION F: WHY CHOOSE US (Light Editorial Surface) */}
      <SectionContainer surface="light" id="why-choose-us">
        <div className="space-y-14">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-8 h-[2px] bg-[#FF6838]" />
              <span className="type-label text-[#FF6838]">07 // Why Choose Marketing Karwao</span>
            </div>
            <h2 className="type-h1 text-[#100E18]">
              Your Business Deserves Better Branding
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div
                key={item.title}
                className="p-7 rounded-2xl bg-white border border-[#100E18]/10 shadow-sm hover:border-[#FF6838]/60 transition-colors"
              >
                <div className="font-display text-sm font-extrabold text-[#FF6838] mb-3">
                  0{idx + 1}
                </div>
                <h3 className="type-h3 text-[#100E18] mb-2">{item.title}</h3>
                <p className="text-sm text-[#4E4858] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* SECTION G: INDUSTRIES WE SERVE (Dark Primary Surface) */}
      <SectionContainer surface="primary" id="industries">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-8 h-[2px] bg-[#7954C8]" />
              <span className="type-label text-[#7954C8]">08 // Industries We Serve</span>
            </div>
            <h2 className="type-h1 text-[#F7F4F0]">
              Trusted Across Every Sector
            </h2>
            <p className="type-body text-[#B8B2C1]">
              From schools and hospitals to fast-growing startups and corporate offices, we tailor print and promotional solutions for every industry.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-wrap gap-3">
            {INDUSTRIES.map((industry) => (
              <span
                key={industry}
                className="px-5 py-3 rounded-full bg-[#181520] border border-[#393340] text-sm font-semibold text-[#F7F4F0] hover:border-[#FF6838] hover:text-[#FF6838] transition-colors"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* SECTION H: PINNED HORIZONTAL WORKING PROCESS TIMELINE */}
      <section
        ref={processSectionRef}
        id="working-process"
        className="relative w-full min-h-[85svh] lg:min-h-[100svh] bg-[#F5F2ED] text-[#100E18] py-20 lg:py-16 flex items-center overflow-hidden"
      >
        <div className="max-w-[1500px] w-full mx-auto px-6 sm:px-10 lg:px-14 space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="type-label text-[#FF6838] block">
              09 // Our Working Process ({WORKING_PROCESS[activeStep].step} / 05)
            </span>
            <h2 className="type-h1 text-[#100E18]">
              Easy Ordering. Professional Results.
            </h2>
            <p className="text-sm text-[#4E4858]">
              Scroll to step through our five-stage production workflow from requirement to delivery.
            </p>
          </div>

          <div className="relative">
            {/* Base track + animated progress line on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-10 right-10 h-[3px] bg-[#100E18]/10 rounded-full overflow-hidden"
            >
              <div
                ref={progressLineRef}
                className="h-full w-full bg-[#FF6838] origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
              {WORKING_PROCESS.map((step, idx) => {
                const isDoneOrActive = idx <= activeStep;
                const isCurrent = idx === activeStep;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`text-left p-6 rounded-2xl border transition-all duration-300 flex flex-col cursor-pointer ${
                      isCurrent
                        ? 'bg-[#100E18] text-[#F7F4F0] border-[#FF6838] shadow-xl lg:-translate-y-2'
                        : isDoneOrActive
                        ? 'bg-white text-[#100E18] border-[#FF6838]/50 shadow-sm'
                        : 'bg-white/70 text-[#100E18] border-[#100E18]/10 opacity-75'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-full font-display font-extrabold text-sm flex items-center justify-center mb-5 transition-colors ${
                        isCurrent
                          ? 'bg-[#FF6838] text-[#100E18]'
                          : isDoneOrActive
                          ? 'bg-[#100E18] text-[#FF6838]'
                          : 'bg-[#F5F2ED] text-[#4E4858]'
                      }`}
                    >
                      {step.step}
                    </div>
                    <h3 className="type-h3 mb-2">{step.title}</h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isCurrent ? 'text-[#B8B2C1]' : 'text-[#4E4858]'
                      }`}
                    >
                      {step.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION I: FAQ (Dark Secondary Surface) */}
      <SectionContainer surface="secondary" id="faq">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="type-label text-[#FF6838] block">10 // FAQ</span>
            <h2 className="type-h1 text-[#F7F4F0]">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-[#100E18] border border-[#393340] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-display font-bold text-base sm:text-lg text-[#F7F4F0] hover:text-[#FF6838] transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <span className="text-[#FF6838] text-2xl leading-none shrink-0">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm sm:text-base text-[#B8B2C1] leading-relaxed border-t border-[#393340]/60 pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </SectionContainer>

      {/* SECTION J: FINAL CTA (Deep Plum -> Midnight) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#25172F] via-[#181520] to-[#100E18] text-[#F7F4F0] py-24 sm:py-32">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full opacity-25 blur-[140px]"
          style={{ background: 'radial-gradient(circle, #FF6838 0%, transparent 70%)' }}
        />
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10 text-center max-w-4xl space-y-6">
          <span className="type-label text-[#FF6838] block">
            11 // Start Your Project
          </span>
          <h2 className="type-display text-[#F7F4F0]">
            READY TO MAKE YOUR BRAND <span className="text-[#FF6838]">UNMISSABLE?</span>
          </h2>
          <p className="type-body-lg text-[#B8B2C1] max-w-2xl mx-auto">
            Visit our studio at {COMPANY.address} or reach us directly on WhatsApp for fast quotes, bulk pricing, and design assistance.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <BrandButton href={COMPANY.whatsappUrl} external variant="primary" size="lg">
              WhatsApp: {COMPANY.phone}
            </BrandButton>
            <BrandButton href="/contact" variant="outline-dark" size="lg">
              Contact Studio
            </BrandButton>
          </div>
        </div>
      </section>
    </>
  );
}
