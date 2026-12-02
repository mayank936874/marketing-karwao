'use client';

import SectionContainer from '@/components/ui/SectionContainer';
import BrandButton from '@/components/ui/BrandButton';
import { COMPANY, WHY_CHOOSE_US, INDUSTRIES } from '@/data/company';

export default function AboutPage() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#100E18] via-[#181520] to-[#25172F] text-[#F7F4F0] pt-36 pb-20 sm:pt-44 sm:pb-24 border-b border-[#393340]">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-14 space-y-6">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-8 h-[2px] bg-[#FF6838]" />
            <span className="type-label text-[#FF6838]">About Marketing Karwao</span>
          </div>
          <h1 className="type-display text-[#F7F4F0] max-w-4xl">
            Making Your Brand Visible, Memorable &amp; Recognizable
          </h1>
          <p className="type-body-lg text-[#B8B2C1] max-w-2xl">
            Marketing Karwao is a printing, advertising and branding solutions company based in Lucknow, Uttar Pradesh—helping businesses, schools, hospitals, and startups build a lasting identity.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Commitment */}
      <SectionContainer surface="light">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#100E18]/10 shadow-sm space-y-4">
            <span className="type-label text-[#FF6838] block">Our Mission</span>
            <h2 className="type-h2 text-[#100E18]">Accessible Quality</h2>
            <p className="type-body text-[#4E4858]">{COMPANY.mission}</p>
          </div>
          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#100E18]/10 shadow-sm space-y-4">
            <span className="type-label text-[#7954C8] block">Our Vision</span>
            <h2 className="type-h2 text-[#100E18]">Trusted Across India</h2>
            <p className="type-body text-[#4E4858]">{COMPANY.vision}</p>
          </div>
          <div className="p-8 sm:p-10 rounded-3xl bg-[#100E18] text-[#F7F4F0] space-y-4">
            <span className="type-label text-[#FF6838] block">Our Commitment</span>
            <h2 className="type-h2 text-[#F7F4F0]">Lasting Impressions</h2>
            <p className="type-body text-[#B8B2C1]">{COMPANY.commitment}</p>
          </div>
        </div>
      </SectionContainer>

      {/* Why Choose Us */}
      <SectionContainer surface="secondary">
        <div className="space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="type-label text-[#FF6838]">Why Choose Us</span>
            <h2 className="type-h1 text-[#F7F4F0]">Your Business Deserves Better Branding</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div
                key={item.title}
                className="p-7 rounded-2xl bg-[#100E18] border border-[#393340] space-y-2.5"
              >
                <div className="font-display text-sm font-extrabold text-[#FF6838]">
                  0{idx + 1}
                </div>
                <h3 className="type-h3 text-[#F7F4F0]">{item.title}</h3>
                <p className="text-sm text-[#B8B2C1] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* Industries & CTA */}
      <SectionContainer surface="light">
        <div className="rounded-3xl bg-white border border-[#100E18]/10 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="space-y-5 max-w-3xl">
            <span className="type-label text-[#FF6838] block">Industries We Serve</span>
            <h2 className="type-h2 text-[#100E18]">Built For Every Organization</h2>
            <div className="flex flex-wrap gap-2.5">
              {INDUSTRIES.map((ind) => (
                <span
                  key={ind}
                  className="px-4 py-2 rounded-full bg-[#F5F2ED] text-xs font-bold text-[#100E18]"
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>
          <BrandButton href="/contact" variant="primary" size="lg" className="shrink-0">
            Partner With Us
          </BrandButton>
        </div>
      </SectionContainer>
    </div>
  );
}
