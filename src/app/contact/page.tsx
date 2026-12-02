'use client';

import { useState } from 'react';
import SectionContainer from '@/components/ui/SectionContainer';
import BrandButton from '@/components/ui/BrandButton';
import { COMPANY, FAQS } from '@/data/company';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Printing Services',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Marketing Karwao!%0AName: ${encodeURIComponent(formData.name)}%0APhone: ${encodeURIComponent(
      formData.phone
    )}%0AService: ${encodeURIComponent(formData.service)}%0ARequirement: ${encodeURIComponent(
      formData.message
    )}`;
    setSubmitted(true);
    window.open(`${COMPANY.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#100E18] via-[#181520] to-[#25172F] text-[#F7F4F0] pt-36 pb-20 sm:pt-44 sm:pb-24 border-b border-[#393340]">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-14 space-y-6">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-8 h-[2px] bg-[#FF6838]" />
            <span className="type-label text-[#FF6838]">Contact Studio</span>
          </div>
          <h1 className="type-display text-[#F7F4F0] max-w-4xl">
            Let&apos;s Make Your Brand Stand Out!
          </h1>
          <p className="type-body-lg text-[#B8B2C1] max-w-2xl">
            Looking for quality printing, customized promotional products or complete branding solutions? Connect with Marketing Karwao today.
          </p>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <SectionContainer surface="light">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#100E18] text-[#F7F4F0] space-y-7">
              <div>
                <div className="type-label text-[#FF6838] mb-1.5">Call / WhatsApp</div>
                <a
                  href={`tel:+91${COMPANY.phone}`}
                  className="font-display text-3xl font-extrabold text-[#F7F4F0] hover:text-[#FF6838] transition-colors"
                >
                  {COMPANY.phoneFormatted}
                </a>
              </div>

              <div>
                <div className="type-label text-[#7954C8] mb-1.5">Studio Address</div>
                <p className="text-sm text-[#B8B2C1] leading-relaxed">{COMPANY.address}</p>
              </div>

              <div>
                <div className="type-label text-[#FF6838] mb-1.5">Business Hours</div>
                <p className="text-sm text-[#F7F4F0] font-semibold">{COMPANY.hours}</p>
              </div>

              <div>
                <div className="type-label text-[#B8B2C1] mb-1.5">Website</div>
                <a
                  href={`https://${COMPANY.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#F7F4F0] hover:text-[#FF6838] transition-colors"
                >
                  {COMPANY.website}
                </a>
              </div>

              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-4 rounded-full bg-[#25d366] text-[#100E18] font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
              >
                Chat Directly on WhatsApp
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-8 sm:p-10 rounded-3xl bg-white border border-[#100E18]/10 shadow-sm space-y-6"
            >
              <div>
                <h2 className="type-h2 text-[#100E18] mb-1">Request a Quick Quote</h2>
                <p className="text-sm text-[#4E4858]">
                  Fill in your requirements below and we will open your pre-filled WhatsApp enquiry immediately.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#100E18] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#F5F2ED] border border-[#100E18]/15 text-[#100E18] text-sm focus:outline-none focus:border-[#FF6838]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#100E18] mb-2"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="contact-phone"
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 9682240020"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#F5F2ED] border border-[#100E18]/15 text-[#100E18] text-sm focus:outline-none focus:border-[#FF6838]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-bold uppercase tracking-wider text-[#100E18] mb-2"
                >
                  Service Category
                </label>
                <select
                  id="contact-service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#F5F2ED] border border-[#100E18]/15 text-[#100E18] text-sm focus:outline-none focus:border-[#FF6838]"
                >
                  <option value="Printing Services">Printing Services (Cards, Flyers, Brochures)</option>
                  <option value="Outdoor Advertising">Outdoor Advertising (Flex, LED, Sunpack)</option>
                  <option value="Corporate Gifting">Corporate Gifting &amp; Merchandise (Mugs, T-Shirts, Bottles)</option>
                  <option value="School & Institutional">School &amp; Institutional Printing</option>
                  <option value="Customized Branding">Customized Branding Solutions</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-[#100E18] mb-2"
                >
                  Requirement Details &amp; Quantity
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us what products you need, approximate quantity, and whether you need design support..."
                  className="w-full px-4 py-3.5 rounded-xl bg-[#F5F2ED] border border-[#100E18]/15 text-[#100E18] text-sm focus:outline-none focus:border-[#FF6838]"
                />
              </div>

              <BrandButton type="submit" variant="primary" size="lg" className="w-full">
                Send Enquiry via WhatsApp
              </BrandButton>

              {submitted && (
                <p role="status" className="text-xs font-semibold text-emerald-700 text-center">
                  Your enquiry has been prepared for WhatsApp! You can also call us directly at {COMPANY.phone}.
                </p>
              )}
            </form>
          </div>
        </div>
      </SectionContainer>

      {/* FAQ */}
      <SectionContainer surface="secondary">
        <div className="space-y-10">
          <h2 className="type-h2 text-[#F7F4F0]">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FAQS.map((faq) => (
              <div key={faq.q} className="p-6 rounded-2xl bg-[#100E18] border border-[#393340]">
                <h3 className="text-base font-bold text-[#F7F4F0] mb-2">{faq.q}</h3>
                <p className="text-sm text-[#B8B2C1] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
