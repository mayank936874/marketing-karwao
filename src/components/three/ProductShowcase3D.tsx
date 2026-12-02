'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ProductShowcase3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  totalItems?: number;
}

export default function ProductShowcase3D({
  scrollProgressRef,
  totalItems = 8,
}: ProductShowcase3DProps) {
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
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 360;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0.4, 5.4);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xf7f4f0, 0.75);
    scene.add(ambient);

    const key = new THREE.DirectionalLight(0xff6838, 2.4);
    key.position.set(3, 4, 4);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x7954c8, 1.9);
    rim.position.set(-4, -1, 3);
    scene.add(rim);

    // 8 distinct lightweight 3D product silhouettes
    const geometries: THREE.BufferGeometry[] = [
      new THREE.BoxGeometry(2.1, 1.25, 0.16), // 1. Visiting Cards stack
      new THREE.CylinderGeometry(0.95, 1.1, 1.7, 6), // 2. Apparel / T-Shirt prism
      new THREE.CylinderGeometry(0.85, 0.8, 1.45, 28), // 3. Coffee Mug
      new THREE.CylinderGeometry(0.42, 0.52, 2.25, 24), // 4. Water Bottle
      new THREE.TorusGeometry(1.1, 0.22, 16, 48), // 5. LED Sign Ring
      new THREE.BoxGeometry(1.6, 2.1, 0.12), // 6. Brochure
      new THREE.BoxGeometry(1.45, 1.95, 0.36), // 7. School Diary
      new THREE.BoxGeometry(1.65, 1.15, 1.35), // 8. Corporate Gift Box
    ];

    const colors = [
      0x100e18, 0xff6838, 0x25172f, 0x7954c8,
      0xff6838, 0x181520, 0x7954c8, 0x100e18,
    ];

    const meshes: THREE.Mesh[] = geometries.map((geo, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: colors[idx],
        roughness: 0.28,
        metalness: 0.45,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = idx === 0;
      scene.add(mesh);
      return mesh;
    });

    // Subtle pedestal ring
    const ringGeo = new THREE.TorusGeometry(1.55, 0.03, 12, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff6838,
      transparent: true,
      opacity: 0.45,
    });
    const pedestal = new THREE.Mesh(ringGeo, ringMat);
    pedestal.rotation.x = Math.PI / 2;
    pedestal.position.y = -1.25;
    scene.add(pedestal);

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
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const p = Math.max(0, Math.min(0.9999, scrollProgressRef.current));
      const scaled = p * totalItems;
      const activeIdx = Math.min(totalItems - 1, Math.floor(scaled));
      const localP = scaled - activeIdx; // 0..1 within current item

      meshes.forEach((mesh, idx) => {
        const active = idx === activeIdx;
        mesh.visible = active;
        if (active) {
          // Rotate cleanly on its own axis driven directly by scroll progress
          mesh.rotation.y = localP * Math.PI * 2 + idx * 0.6;
          mesh.rotation.x = 0.22 + Math.sin(localP * Math.PI) * 0.18;
          const enterScale = 0.82 + Math.sin(localP * Math.PI) * 0.24;
          mesh.scale.setScalar(enterScale);
        }
      });

      pedestal.rotation.z = p * Math.PI * 4;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      geometries.forEach((g) => g.dispose());
      meshes.forEach((m) => (m.material as THREE.Material).dispose());
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef, totalItems]);

  return (
    <div
      ref={containerRef}
      aria-label="3D Product Category Showcase"
      className="w-full h-[260px] sm:h-[320px] rounded-2xl bg-[#100E18] border border-[#393340] overflow-hidden"
    />
  );
}
