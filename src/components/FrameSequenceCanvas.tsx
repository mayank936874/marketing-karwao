'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FrameSequenceCanvasProps {
  frames: readonly string[];
  width: number;
  height: number;
  mode?: 'loop' | 'scroll' | 'external';
  fps?: number;
  fit?: 'contain' | 'cover';
  scrollTriggerEl?: string;
  scrollStart?: string;
  scrollEnd?: string;
  progressRef?: React.MutableRefObject<number>;
  className?: string;
  alt?: string;
}

export default function FrameSequenceCanvas({
  frames,
  width,
  height,
  mode = 'scroll',
  fps = 16,
  fit = 'contain',
  scrollTriggerEl,
  scrollStart = 'top bottom',
  scrollEnd = 'bottom top',
  progressRef,
  className = '',
  alt = 'Animated visual sequence',
}: FrameSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastDrawnRef = useRef<number>(-1);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || frames.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isMounted = true;

    const drawImageToCanvas = (img: HTMLImageElement) => {
      ctx.clearRect(0, 0, width, height);
      const scale =
        fit === 'contain'
          ? Math.min(width / img.naturalWidth, height / img.naturalHeight)
          : Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const offsetX = (width - drawW) / 2;
      const offsetY = (height - drawH) / 2;
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    const drawFrame = (index: number) => {
      const target = Math.max(0, Math.min(frames.length - 1, Math.round(index)));
      const img = imagesRef.current[target];
      if (img && img.complete && img.naturalWidth > 0) {
        if (lastDrawnRef.current !== target) {
          lastDrawnRef.current = target;
          drawImageToCanvas(img);
        }
        return;
      }

      // Fallback to nearest already-loaded frame to prevent blank flickering
      for (let offset = 1; offset < frames.length; offset++) {
        const prev = target - offset;
        if (prev >= 0 && imagesRef.current[prev]?.complete && imagesRef.current[prev].naturalWidth > 0) {
          drawImageToCanvas(imagesRef.current[prev]);
          return;
        }
        const next = target + offset;
        if (next < frames.length && imagesRef.current[next]?.complete && imagesRef.current[next].naturalWidth > 0) {
          drawImageToCanvas(imagesRef.current[next]);
          return;
        }
      }
    };

    // Preload all frames cleanly
    imagesRef.current = frames.map((src, idx) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      if (idx === 0) {
        img.onload = () => {
          if (isMounted) {
            drawFrame(0);
            ScrollTrigger.refresh();
          }
        };
      }
      return img;
    });

    if (prefersReducedMotion) {
      return () => {
        isMounted = false;
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    let rafId = 0;
    let st: ScrollTrigger | null = null;

    if (mode === 'loop') {
      let lastTime = performance.now();
      let frameIdx = 0;
      const interval = 1000 / fps;
      const tick = (now: number) => {
        if (!isMounted) return;
        if (isVisibleRef.current && now - lastTime >= interval) {
          lastTime = now;
          frameIdx = (frameIdx + 1) % frames.length;
          drawFrame(frameIdx);
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    } else if (mode === 'external' && progressRef) {
      const tick = () => {
        if (!isMounted) return;
        if (isVisibleRef.current) {
          const p = Math.max(0, Math.min(1, progressRef.current));
          drawFrame(p * (frames.length - 1));
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    } else if (mode === 'scroll') {
      const targetEl = scrollTriggerEl ? document.querySelector(scrollTriggerEl) : canvas;
      st = ScrollTrigger.create({
        trigger: targetEl || canvas,
        start: scrollStart,
        end: scrollEnd,
        scrub: 0.4,
        onUpdate: (self) => {
          drawFrame(self.progress * (frames.length - 1));
        },
      });
    }

    return () => {
      isMounted = false;
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (st) st.kill();
    };
  }, [frames, width, height, mode, fps, fit, scrollTriggerEl, scrollStart, scrollEnd, progressRef]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      aria-label={alt}
      className={`frame-canvas ${className}`}
    />
  );
}
