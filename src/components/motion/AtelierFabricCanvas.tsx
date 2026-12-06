"use client";

import * as React from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

/**
 * Subtle Three.js woven silk & antique-gold thread ambient canvas.
 * Renders a gently undulating luxury loom mesh with bronze-gold filaments
 * that responds softly to pointer movement. Automatically disables animation
 * for `prefers-reduced-motion` and cleans up WebGL resources on unmount.
 */
export function AtelierFabricCanvas({
  className,
  intensity = 0.28,
}: {
  className?: string;
  intensity?: number;
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 5.2);

    // Woven silk wireframe plane
    const planeGeo = new THREE.PlaneGeometry(11, 7, 42, 26);
    const planeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#9e7344"),
      wireframe: true,
      transparent: true,
      opacity: intensity,
    });
    const fabricMesh = new THREE.Mesh(planeGeo, planeMat);
    fabricMesh.rotation.x = -0.58;
    fabricMesh.position.y = -0.35;
    scene.add(fabricMesh);

    // Subtle floating gold-thread dust particles
    const particleCount = 70;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: new THREE.Color("#d4b483"),
      size: 0.032,
      transparent: true,
      opacity: Math.min(0.55, intensity + 0.18),
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
    const baseZ = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      baseZ[i] = posAttr.getZ(i);
    }

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.6;
      pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      if (!prefersReducedMotion) {
        for (let i = 0; i < posAttr.count; i++) {
          const x = posAttr.getX(i);
          const y = posAttr.getY(i);
          const wave =
            Math.sin(x * 0.72 + t * 0.65) * 0.22 +
            Math.cos(y * 0.9 + t * 0.48) * 0.16;
          posAttr.setZ(i, (baseZ[i] ?? 0) + wave);
        }
        posAttr.needsUpdate = true;

        fabricMesh.rotation.z = pointer.x * 0.18;
        fabricMesh.rotation.x = -0.58 + pointer.y * 0.12;
        particles.rotation.y = t * 0.03 + pointer.x * 0.12;
      }

      renderer?.render(scene, camera);
      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      planeGeo.dispose();
      planeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [intensity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    />
  );
}
