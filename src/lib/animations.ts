import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function revealOnScroll(
  targets: gsap.TweenTarget,
  triggerEl: Element | string,
  options?: {
    y?: number;
    stagger?: number;
    duration?: number;
    start?: string;
  }
) {
  if (prefersReducedMotion()) return null;

  return gsap.from(targets, {
    y: options?.y ?? 36,
    opacity: 0,
    duration: options?.duration ?? 0.75,
    stagger: options?.stagger ?? 0.1,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: triggerEl,
      start: options?.start ?? 'top 82%',
      toggleActions: 'play none none reverse',
    },
  });
}
