'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroStudioSceneProps {
  scrollProgressRef?: React.MutableRefObject<number>;
}

export default function HeroStudioScene({ scrollProgressRef }: HeroStudioSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 800;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 9);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    // Atmospheric orange & violet studio lights
    const ambient = new THREE.AmbientLight(0xf7f4f0, 0.45);
    scene.add(ambient);

    const orangeLight = new THREE.PointLight(0xff6838, 35, 25);
    orangeLight.position.set(-4, 2.5, 4);
    scene.add(orangeLight);

    const violetLight = new THREE.PointLight(0x7954c8, 30, 25);
    violetLight.position.set(4.5, -2, 3.5);
    scene.add(violetLight);

    // Sculptural group
    const group = new THREE.Group();
    scene.add(group);

    // 1. Primary Orange Geometric Ring
    const ringGeo = new THREE.TorusGeometry(2.15, 0.08, 20, 90);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xff6838,
      roughness: 0.3,
      metalness: 0.55,
      emissive: 0xff6838,
      emissiveIntensity: 0.18,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(-2.2, 0.1, -1.2);
    group.add(ring);

    // 2. Violet Wireframe Icosahedron (studio depth)
    const icoGeo = new THREE.IcosahedronGeometry(1.45, 0);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x7954c8,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(3.2, 1.6, -2.5);
    group.add(ico);

    // 3. Floating Printed Sheet / Card Planes (CMYK-inspired)
    const sheetColors = [0xff6838, 0x7954c8, 0xf7f4f0];
    const sheets: THREE.Mesh[] = [];
    sheetColors.forEach((col, i) => {
      const planeGeo = new THREE.BoxGeometry(1.15, 0.72, 0.02);
      const planeMat = new THREE.MeshStandardMaterial({
        color: col,
        roughness: 0.4,
        metalness: 0.15,
        transparent: true,
        opacity: 0.25,
      });
      const mesh = new THREE.Mesh(planeGeo, planeMat);
      mesh.position.set(2.4 + i * 0.45, -1.5 + i * 0.6, -1.6 - i * 0.4);
      mesh.rotation.set(0.3 * i, -0.4, 0.15 * i);
      group.add(mesh);
      sheets.push(mesh);
    });

    // Pointer subtle influence
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 800;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const scrollP = scrollProgressRef?.current ?? 0;

      // Scroll-driven controlled transformations
      ring.rotation.x = 0.35 + scrollP * 1.4 + pointer.y * 0.12;
      ring.rotation.y = -0.25 + scrollP * 1.8 + pointer.x * 0.15;
      ico.rotation.y = scrollP * 2.1 + pointer.x * 0.2;
      ico.rotation.x = scrollP * 1.1;

      sheets.forEach((sheet, idx) => {
        sheet.rotation.z = 0.15 * idx + scrollP * (0.6 + idx * 0.25);
        sheet.position.y = -1.5 + idx * 0.6 + scrollP * (0.8 + idx * 0.3);
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      ringGeo.dispose();
      ringMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      sheets.forEach((s) => {
        s.geometry.dispose();
        (s.material as THREE.Material).dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-85"
    />
  );
}
