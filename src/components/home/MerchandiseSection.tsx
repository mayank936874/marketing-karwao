'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FrameSequenceCanvas from '@/components/FrameSequenceCanvas';
import BrandButton from '@/components/ui/BrandButton';
import { FRAME_SEQUENCES } from '@/data/frames';

gsap.registerPlugin(ScrollTrigger);

const GIFTING_ITEMS = [
  {
    name: 'Customized Coffee Mugs',
    tag: 'Drinkware',
    image: '/images/products/custom-mug.jpg',
    desc: 'Matte & ceramic mugs with crisp logo printing.',
  },
  {
    name: 'Customized Water Bottles',
    tag: 'Insulated Steel',
    image: '/frames/merchandise/ezgif-frame-001.jpg',
    desc: 'Laser-engraved & UV-printed executive bottles.',
  },
  {
    name: 'Promotional Pens',
    tag: 'Desk Essentials',
    image: '/images/products/visiting-cards.jpg',
    desc: 'Branded metal & matte corporate writing pens.',
  },
  {
    name: 'Executive Diaries',
    tag: 'Institutional',
    image: '/images/products/brochures.jpg',
    desc: 'Custom-bound leatherette & hardcover diaries.',
  },
  {
    name: 'Corporate Gift Boxes',
    tag: 'Luxury Sets',
    image: '/frames/golden/ezgif-frame-045.jpg',
    desc: 'Curated hampers with keyrings, mugs & notebooks.',
  },
  {
    name: 'Printed T-Shirts',
    tag: 'Apparel Merch',
    image: '/images/products/printed-tshirt.jpg',
    desc: 'Full-color DTF & screen-printed cotton tees.',
  },
];

export default function MerchandiseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        if (!track) return;

        const scrollDistance = Math.max(360, track.scrollWidth - track.parentElement!.clientWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=160%',
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.5,
            onUpdate: (self) => {
              progressRef.current = self.progress;
            },
          },
        });

        tl.to(track, {
          x: -scrollDistance,
          ease: 'none',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="merchandise-showcase"
      className="relative w-full min-h-[92svh] lg:min-h-[100svh] bg-[#181520] text-[#F7F4F0] py-16 lg:py-14 flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-[1500px] w-full mx-auto px-6 sm:px-10 lg:px-14 space-y-8">
        {/* Top Row: Heading + Contained 36-frame Merchandise Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-8 h-[2px] bg-[#FF6838]" />
              <span className="type-label text-[#FF6838]">03 // Corporate Gifting &amp; Merchandise</span>
            </div>
            <h2 className="type-h2 text-[#F7F4F0]">
              Tactile Merchandise Built For Everyday Recall
            </h2>
            <p className="type-body text-[#B8B2C1]">
              Scroll to rotate our merchandise composition and glide through mugs, bottles, pens, diaries, gift boxes, and custom apparel.
            </p>
            <BrandButton href="/products?cat=Corporate%20Gifting" variant="primary" size="sm">
              Browse All Merch
            </BrandButton>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl p-2 bg-[#100E18] border border-[#393340] shadow-2xl">
              <div className="relative w-full aspect-video max-h-[38vh] rounded-2xl overflow-hidden bg-[#181520]">
                <FrameSequenceCanvas
                  frames={FRAME_SEQUENCES.merchandise}
                  width={1280}
                  height={720}
                  mode="external"
                  progressRef={progressRef}
                  fit="contain"
                  alt="Marketing Karwao Custom Merchandise Composition"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Spatial Horizontal Gifting Track */}
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:flex gap-5 will-change-transform"
          >
            {GIFTING_ITEMS.map((item, idx) => (
              <div
                key={item.name}
                className="lg:w-[300px] shrink-0 editorial-card rounded-2xl overflow-hidden bg-[#100E18] border border-[#393340] hover:border-[#FF6838]/60"
                style={{ transform: `rotate(${idx % 2 === 0 ? '-0.6deg' : '0.6deg'})` }}
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#181520]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF6838]">
                    {item.tag}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#F7F4F0] mt-0.5">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#B8B2C1] mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
