"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const FIGURES = [
  { src: "/images/cutouts/agbada-sovereign-ochre.webp", w: 429, h: 1055, x: -2.6, z: -6 },
  { src: "/images/cutouts/agbada-royal-alabaster.webp", w: 410, h: 1108, x: 2.9, z: -17 },
  { src: "/images/cutouts/senator-obsidian-kaftan.webp", w: 322, h: 1101, x: -3.0, z: -28 },
  { src: "/images/cutouts/modern-set-sand-tunic.webp", w: 509, h: 1106, x: 2.7, z: -39 },
  { src: "/images/cutouts/occasion-emerald-jacket.webp", w: 447, h: 1083, x: -2.4, z: -50 },
] as const;

const CHAPTERS = [
  { at: 0.0, k: "01", t: "Step inside the house." },
  { at: 0.22, k: "02", t: "Cut by hand, thread by thread." },
  { at: 0.46, k: "03", t: "Woven in Aso-Oke and gold." },
  { at: 0.7, k: "04", t: "Fitted to the person wearing it." },
] as const;

const WAVE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  varying vec2 vUv;
  varying float vLift;
  void main() {
    vUv = uv;
    vec3 p = position;
    float w = sin(p.y * 1.3 + uTime * 1.2) * 0.35 + sin(p.y * 2.9 - uTime * 0.8 + p.x) * 0.12;
    p.z += w * uAmp * (0.4 + uv.y);
    vLift = w;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

// Aso-Oke strip weave: vertical bands of ink, ochre and bone with a thread highlight
const WAVE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  varying vec2 vUv;
  varying float vLift;
  void main() {
    float band = floor(vUv.x * 9.0);
    float m = mod(band, 3.0);
    vec3 col = m < 1.0 ? uA : (m < 2.0 ? uB : uC);
    float thread = sin(vUv.y * 260.0) * 0.5 + 0.5;
    float weft = sin(vUv.x * 520.0) * 0.5 + 0.5;
    col *= 0.86 + 0.14 * thread * weft;
    col += vLift * 0.35;
    float edge = smoothstep(0.0, 0.03, vUv.x) * smoothstep(1.0, 0.97, vUv.x);
    gl_FragColor = vec4(col, edge);
  }
`;

/** Pinned WebGL chapter: the camera flies through the house, scroll drives the dolly. */
export function DepthTunnel() {
  const section = React.useRef<HTMLElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const captionRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = React.useRef<HTMLSpanElement | null>(null);

  React.useEffect(() => {
    const el = section.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
    renderer.setClearColor(0x100f0e, 1);
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x100f0e, 8, 36);
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 80);
    camera.position.set(0, 0.2, 6);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(o: T) => {
      disposables.push(o);
      return o;
    };

    // lights are implied: figures are unlit sprites, fabric is shader-lit
    // figures
    const loader = new THREE.TextureLoader();
    const figs: THREE.Mesh[] = [];
    FIGURES.forEach((f, i) => {
      const h = 7.2;
      const w = (h * f.w) / f.h;
      const tex = track(loader.load(f.src));
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      const mat = track(new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: true, alphaTest: 0.02 }));
      const mesh = new THREE.Mesh(track(new THREE.PlaneGeometry(w, h)), mat);
      mesh.position.set(f.x, -0.2, f.z);
      mesh.rotation.y = f.x > 0 ? -0.22 : 0.22;
      mesh.userData = { base: f.x, i };
      scene.add(mesh);
      figs.push(mesh);

      // floor glow disc under each figure
      const disc = new THREE.Mesh(
        track(new THREE.CircleGeometry(w * 0.7, 40)),
        track(new THREE.MeshBasicMaterial({ color: 0x8a5a2b, transparent: true, opacity: 0.22, fog: true })),
      );
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(f.x, -3.78, f.z);
      scene.add(disc);
    });

    // hanging Aso-Oke cloth either side of the corridor
    const clothMats: THREE.ShaderMaterial[] = [];
    const palettes: [number, number, number][] = [
      [0x1b1917, 0x8a5a2b, 0xe8dfd0],
      [0x2a1f17, 0xb98a3e, 0xf1ece2],
    ];
    for (let k = 0; k < 8; k++) {
      const pal = palettes[k % 2]!;
      const mat = track(
        new THREE.ShaderMaterial({
          vertexShader: WAVE_VERT,
          fragmentShader: WAVE_FRAG,
          transparent: true,
          side: THREE.DoubleSide,
          fog: false,
          uniforms: {
            uTime: { value: 0 },
            uAmp: { value: 1 },
            uA: { value: new THREE.Color(pal[0]) },
            uB: { value: new THREE.Color(pal[1]) },
            uC: { value: new THREE.Color(pal[2]) },
          },
        }),
      );
      clothMats.push(mat);
      const g = track(new THREE.PlaneGeometry(1.5, 11, 24, 64));
      const m = new THREE.Mesh(g, mat);
      const side = k % 2 === 0 ? -1 : 1;
      m.position.set(side * (6.2 + (k % 3) * 0.5), 2.4, -4 - k * 7.4);
      m.rotation.y = -side * 0.55;
      scene.add(m);
    }

    // gold motes
    const N = small ? 220 : 520;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = 8 - Math.random() * 66;
    }
    const pg = track(new THREE.BufferGeometry());
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dot = document.createElement("canvas");
    dot.width = dot.height = 32;
    const dc = dot.getContext("2d")!;
    dc.fillStyle = "#fff";
    dc.beginPath();
    dc.arc(16, 16, 14, 0, Math.PI * 2);
    dc.fill();
    const ptex = track(new THREE.CanvasTexture(dot));
    const points = new THREE.Points(
      pg,
      track(new THREE.PointsMaterial({ map: ptex, size: 0.09, color: 0xd9a95b, transparent: true, opacity: 0.85, depthWrite: false, alphaTest: 0.1 })),
    );
    scene.add(points);

    // floor (reflective feel via dark plane)
    const floor = new THREE.Mesh(
      track(new THREE.PlaneGeometry(40, 90)),
      track(new THREE.MeshBasicMaterial({ color: 0x171513 })),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -3.8, -30);
    scene.add(floor);

    const resize = () => {
      const w = el.clientWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w / h < 0.8 ? 66 : 50;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let progress = 0;
    let shown = 0;
    let mx = 0;
    let my = 0;
    let cmx = 0;
    let cmy = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = false;
    const io = new IntersectionObserver(([en]) => (visible = !!en?.isIntersecting), { rootMargin: "20% 0px" });
    io.observe(el);

    const clock = new THREE.Clock();
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = clock.getElapsedTime();
      shown += (progress - shown) * 0.075;
      cmx += (mx - cmx) * 0.05;
      cmy += (my - cmy) * 0.05;

      // dolly through the corridor; gentle S-curve sway; cursor looks around
      const z = 6 - shown * 62;
      camera.position.set(Math.sin(shown * 6.28) * 0.9 + cmx * 1.6, 0.2 - cmy * 0.7 + Math.sin(t * 0.6) * 0.04, z);
      camera.rotation.set(cmy * 0.07, -cmx * 0.2 - Math.sin(shown * 6.28) * 0.05, Math.sin(shown * 3.14) * 0.015);

      figs.forEach((m, i) => {
        // each figure turns to face the lens as it approaches
        const dz = camera.position.z - m.position.z;
        const near = THREE.MathUtils.clamp(1 - Math.abs(dz - 8) / 9, 0, 1);
        const base = (m.userData.base as number) > 0 ? -0.22 : 0.22;
        m.rotation.y = THREE.MathUtils.lerp(m.rotation.y, base * (1 - near * 0.9), 0.06);
        m.position.y = -0.2 + Math.sin(t * 0.8 + i) * 0.05;
      });
      clothMats.forEach((m) => (m.uniforms.uTime!.value = t));
      points.rotation.y = t * 0.012;
      renderer.render(scene, camera);

      // captions by progress
      CHAPTERS.forEach((c, i) => {
        const node = captionRefs.current[i];
        if (!node) return;
        const next = CHAPTERS[i + 1]?.at ?? 1.01;
        const inside = shown >= c.at && shown < next;
        const local = inside ? (shown - c.at) / (next - c.at) : 0;
        const op = inside ? Math.min(1, local * 5, (1 - local) * 5) : 0;
        node.style.opacity = String(op);
        node.style.transform = `translate3d(0, ${(1 - op) * 24}px, 0)`;
      });
      if (counterRef.current) counterRef.current.textContent = String(Math.round(shown * 100)).padStart(2, "0");
    };
    let raf = requestAnimationFrame(frame);

    let st: ScrollTrigger | null = null;
    if (reduce) {
      progress = shown = 0.35;
    } else {
      st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=420%",
        pin: true,
        scrub: true,
        onUpdate: (self) => (progress = self.progress),
      });
    }

    return () => {
      cancelAnimationFrame(raf);
      st?.kill();
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <section
      ref={section}
      data-no-fx
      aria-label="A walk through the house"
      className="relative h-[100svh] w-full overflow-hidden bg-foreground text-background"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between px-5 pt-8 text-xs text-background/60 sm:px-10">
        <span>The house, in 3D</span>
        <span className="tabular">
          <span ref={counterRef}>00</span> / 100
        </span>
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-end justify-start px-5 pb-32 sm:px-10 sm:pb-24">
        <div className="relative h-[34vh] w-full max-w-5xl">
          {CHAPTERS.map((c, i) => (
            <div
              key={c.k}
              ref={(n) => {
                captionRefs.current[i] = n;
              }}
              className="absolute inset-x-0 bottom-0 opacity-0 will-change-transform"
            >
              <span className="tabular text-sm text-accent">{c.k}</span>
              <p className="mt-2 max-w-[14ch] text-5xl font-normal leading-[0.98] tracking-[-0.04em] sm:text-8xl">
                {c.t}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-5 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex items-center justify-end gap-6 text-xs text-background/60 sm:inset-x-auto sm:bottom-7 sm:right-24">
        <span className="hidden sm:inline">Scroll to walk · move to look around</span>
        <Link href="/services" className="cta cta-light pointer-events-auto !min-h-12 w-full sm:w-auto">
          The atelier
        </Link>
      </div>
    </section>
  );
}
