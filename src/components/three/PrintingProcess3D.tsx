'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface PrintingProcess3DProps {
  progressRef?: React.MutableRefObject<number>;
}

export default function PrintingProcess3D({ progressRef }: PrintingProcess3DProps) {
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
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 380;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 6.2);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xff6838, 2.3);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x7954c8, 1.9);
    fillLight.position.set(-4, -2, 3);
    scene.add(fillLight);

    const layerConfigs = [
      { color: 0x00d4ff, z: -0.9 },
      { color: 0xff3d8a, z: -0.3 },
      { color: 0xffd23f, z: 0.3 },
      { color: 0xff6838, z: 0.9 },
    ];

    const plates: THREE.Mesh[] = [];
    const plateGeo = new THREE.BoxGeometry(2.4, 1.55, 0.05);

    layerConfigs.forEach((cfg) => {
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        roughness: 0.25,
        metalness: 0.2,
        transparent: true,
        opacity: 0.82,
      });
      const mesh = new THREE.Mesh(plateGeo, mat);
      mesh.position.set(0, 0, cfg.z);
      scene.add(mesh);
      plates.push(mesh);
    });

    const dropletGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const droplets: { mesh: THREE.Mesh; basePos: [number, number, number] }[] = [];
    const dropletPositions: [number, number, number, number][] = [
      [-1.7, 1.1, 0.4, 0x00d4ff],
      [1.75, 0.95, -0.2, 0xff3d8a],
      [-1.55, -1.05, 0.2, 0xffd23f],
      [1.65, -0.9, 0.6, 0xff6838],
      [0.0, 1.35, -0.4, 0x7954c8],
      [0.2, -1.35, 0.5, 0xf7f4f0],
    ];

    dropletPositions.forEach(([x, y, z, col]) => {
      const mat = new THREE.MeshStandardMaterial({
        color: col,
        roughness: 0.15,
        metalness: 0.4,
      });
      const mesh = new THREE.Mesh(dropletGeo, mat);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      droplets.push({ mesh, basePos: [x, y, z] });
    });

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
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const progress = progressRef ? progressRef.current : 0.5;
      // Plates separate in middle stages and lock together cleanly at final stage
      const spread = Math.sin(progress * Math.PI);

      plates.forEach((plate, i) => {
        const offset = (i - 1.5) * (0.08 + spread * 0.65);
        plate.position.z = offset;
        plate.position.x = (i - 1.5) * 0.25 * spread;
        plate.rotation.y = -0.35 + progress * 0.7;
        plate.rotation.x = 0.22 - progress * 0.15;
      });

      droplets.forEach(({ mesh, basePos }, i) => {
        mesh.position.x = basePos[0] * (1 + spread * 0.22);
        mesh.position.y = basePos[1] + Math.sin(progress * Math.PI * 2 + i) * 0.18;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      plateGeo.dispose();
      plates.forEach((p) => (p.material as THREE.Material).dispose());
      dropletGeo.dispose();
      droplets.forEach((d) => (d.mesh.material as THREE.Material).dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressRef]);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D CMYK Printing Layer Alignment"
      className="w-full h-[280px] sm:h-[340px] rounded-3xl bg-[#100E18]/80 border border-[#393340] overflow-hidden"
    />
  );
}
