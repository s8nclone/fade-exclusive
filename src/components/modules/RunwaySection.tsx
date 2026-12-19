"use client";

import * as React from "react";
import Link from "next/link";
import { formatMinorCurrency } from "@/lib/format/money";
import type {
  ProductCardViewProps,
  QuickAddPayload,
} from "@/components/molecules/ProductCard";

/* -------------------------------------------------------------------------- */
/*  Data: six looks, each styled from the house's own pieces                   */
/* -------------------------------------------------------------------------- */

const HOUSE_SLUGS = [
  "oba-sovereign-ochre-agbada",
  "viceroy-ivory-dinner-jacket",
  "alabaster-heritage-senator-set",
  "obsidian-noir-kaftan-set",
  "bronze-espresso-aso-oke-fila",
  "eko-artisanal-knit-polo",
] as const;

/** Transparent cut-outs of the house models; they stand straight on the page. */
const LOOK_META = [
  {
    name: "The Sovereign",
    image: "/images/cutouts/agbada-sovereign-ochre.webp",
    w: 429,
    h: 1055,
    cropped: false,
    alt: "Model in a golden-ochre embroidered agbada ensemble",
    pieces: [0],
  },
  {
    name: "Alabaster Court",
    image: "/images/cutouts/agbada-royal-alabaster.webp",
    w: 410,
    h: 1108,
    cropped: false,
    alt: "Model in a cream agbada with gold geometric embroidery and matching cap",
    pieces: [1],
  },
  {
    name: "Sand Morning",
    image: "/images/cutouts/modern-set-sand-tunic.webp",
    w: 509,
    h: 1106,
    cropped: true,
    alt: "Model in a sand-toned senator tunic set",
    pieces: [2],
  },
  {
    name: "Obsidian Noir",
    image: "/images/cutouts/senator-obsidian-kaftan.webp",
    w: 322,
    h: 1101,
    cropped: false,
    alt: "Model in a black chevron-seamed kaftan with tailored trousers",
    pieces: [3],
  },
  {
    name: "Emerald Evening",
    image: "/images/cutouts/occasion-emerald-jacket.webp",
    w: 447,
    h: 1083,
    cropped: true,
    alt: "Model in a tailored evening jacket with a mandarin collar",
    pieces: [5],
  },
] as const;

const LOOKS = LOOK_META.map((meta) => ({
  ...meta,
  slugs: meta.pieces.map((i) => HOUSE_SLUGS[i]!),
}));

const N_LOOKS = LOOKS.length;
const N_BODIES = 10; // five looks, cloned once, around the ring
const AR = 0.46; // average cut-out proportion, used for culling and mobile fit
const FS = 1.08; // front plate stands 8% taller
const SPRING_K = 95;
const SPRING_C = 2 * Math.sqrt(SPRING_K);
const AUTOPLAY_MS = 5000;
const START_OFFSET = 1.15;

const mod = (n: number, m: number) => ((n % m) + m) % m;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Signed shortest rank of body `a` relative to look position `pos` on a 12-ring. */
function ringRank(a: number, pos: number): number {
  let k = mod(a - pos, N_BODIES);
  if (k > N_BODIES / 2) k -= N_BODIES;
  return k;
}

type Piece = {
  slug: string;
  product: ProductCardViewProps | undefined;
};

export interface RunwaySectionProps {
  products: ProductCardViewProps[];
  isLoading?: boolean;
  onAddItems: (items: QuickAddPayload[]) => void;
}

export function RunwaySection({
  products,
  isLoading = false,
  onAddItems,
}: RunwaySectionProps) {
  const rootRef = React.useRef<HTMLElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const bodiesRef = React.useRef<(HTMLDivElement | null)[]>([]);
  const cursorRef = React.useRef<HTMLSpanElement | null>(null);
  const closeRef = React.useRef<HTMLButtonElement | null>(null);

  const [index, setIndexState] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [runKey, setRunKey] = React.useState(0);
  const [zoom, setZoom] = React.useState(false);
  const [hot, setHot] = React.useState<number | null>(null);
  const [revealed, setRevealed] = React.useState(false);
  const [armed, setArmed] = React.useState(false);

  // per-piece UI state, keyed `${look}:${slug}`
  const [selected, setSelected] = React.useState<Record<string, string>>({});
  const [, setTouched] = React.useState<Record<string, boolean>>({});
  const [added, setAdded] = React.useState<Record<string, boolean>>({});
  const [message, setMessage] = React.useState("");
  const [sweepKey, setSweepKey] = React.useState(0);

  const st = React.useRef({
    cur: -START_OFFSET,
    target: 0,
    vel: 0,
    W: 0,
    H: 0,
    modelH: 520,
    raf: 0,
    last: 0,
    dragging: false,
    visible: false,
    still: false,
    panelHover: false,
    engaged: false,
    reduced: false,
    zoom: false,
    index: 0,
    lastBlur: [] as number[],
  });

  /* ------------------------------ ring render ------------------------------ */

  const renderAll = React.useCallback(() => {
    const s = st.current;
    if (!s.W || !s.H) return;
    const mobile = s.W < 560;
    const cx = 0.5 * s.W;
    const R = (mobile ? 0.72 : 0.62) * s.W;
    const P = (mobile ? 1.9 : 1.65) * s.W;
    const floor = s.H - 26;
    const horizon = 0.36 * s.H;
    const step = (Math.PI * 2) / N_BODIES;
    const w = s.modelH * AR;

    for (let a = 0; a < N_BODIES; a++) {
      const el = bodiesRef.current[a];
      if (!el) continue;
      let phi = mod((a - s.cur) * step, Math.PI * 2);
      if (phi > Math.PI) phi -= Math.PI * 2;
      const z = R * (1 - Math.cos(phi));
      const persp = P / (P + z);
      const sl = Math.abs(phi) / step;
      const scale = persp * (1 + (FS - 1) * clamp(1 - sl, 0, 1));
      const x = cx + R * Math.sin(phi) * persp;
      const feet = horizon + (floor - horizon) * persp;
      const bottom = s.H - feet;
      const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
      let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
      if (x + (w * scale) / 2 < -4 || x - (w * scale) / 2 > s.W + 4) opacity = 0;

      el.style.transform = `translate3d(${x.toFixed(2)}px, ${-bottom.toFixed(2)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(scale * 1000));
      el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
      el.style.pointerEvents = opacity < 0.5 ? "none" : "auto";
      const b = Math.round(blur * 10) / 10;
      if (s.lastBlur[a] !== b) {
        s.lastBlur[a] = b;
        el.style.filter = b > 0.05 ? `blur(${b}px)` : "";
      }
    }
  }, []);

  const loop = React.useCallback(
    (t: number) => {
      const s = st.current;
      s.raf = 0;
      if (!s.visible || document.hidden) return;
      const dt = s.last ? Math.min(0.034, (t - s.last) / 1000) : 1 / 60;
      s.last = t;
      if (s.reduced) {
        s.cur = s.target;
        s.vel = 0;
      } else {
        const h = dt / 3;
        for (let i = 0; i < 3; i++) {
          const acc = -SPRING_K * (s.cur - s.target) - SPRING_C * s.vel;
          s.vel += acc * h;
          s.cur += s.vel * h;
        }
      }
      const settled =
        Math.abs(s.cur - s.target) <= 0.0005 && Math.abs(s.vel) <= 0.0005;
      if (settled) {
        s.cur = s.target;
        s.vel = 0;
      }
      renderAll();
      if (!settled || s.dragging) {
        s.raf = requestAnimationFrame(loop);
      } else {
        s.last = 0;
      }
    },
    [renderAll],
  );

  const kick = React.useCallback(() => {
    const s = st.current;
    if (!s.raf && s.visible) s.raf = requestAnimationFrame(loop);
  }, [loop]);

  const setIndex = React.useCallback((i: number) => {
    const s = st.current;
    if (s.index === i) return;
    s.index = i;
    setIndexState(i);
    setZoom(false);
    setHot(null);
    setMessage("");
    setRunKey((k) => k + 1);
    if (!s.reduced) setSweepKey((k) => k + 1);
  }, []);

  const moveTo = React.useCallback(
    (T: number) => {
      const s = st.current;
      s.target = T;
      setIndex(mod(T, N_LOOKS));
      kick();
    },
    [kick, setIndex],
  );

  const next = React.useCallback(
    () => moveTo(Math.round(st.current.target) + 1),
    [moveTo],
  );
  const prev = React.useCallback(
    () => moveTo(Math.round(st.current.target) - 1),
    [moveTo],
  );
  const go = React.useCallback(
    (i: number) => {
      const s = st.current;
      let d = mod(i - s.index, N_LOOKS);
      if (d > N_LOOKS / 2) d -= N_LOOKS;
      moveTo(Math.round(s.target) + d);
    },
    [moveTo],
  );

  const engage = React.useCallback(() => {
    st.current.engaged = true;
    setPlaying(false);
  }, []);

  /* ------------------------------- lifecycle ------------------------------- */

  React.useLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isReduced = mq.matches;
    st.current.reduced = isReduced;
    if (isReduced) st.current.cur = 0;
    setArmed(true);
    if (isReduced) setRevealed(true);
    else setPlaying(true);
  }, []);

  React.useEffect(() => {
    const stage = stageRef.current;
    const root = rootRef.current;
    if (!stage || !root) return;
    const s = st.current;

    const measure = () => {
      if (window.innerWidth >= 750) {
        const top = root.getBoundingClientRect().top + window.scrollY;
        root.style.setProperty(
          "--rw-frame-h",
          `${Math.max(620, window.innerHeight - top)}px`,
        );
      } else {
        root.style.removeProperty("--rw-frame-h");
      }
      const r = stage.getBoundingClientRect();
      s.W = r.width;
      s.H = r.height;
      s.modelH = Math.max(200, Math.round((s.H - 26 - 18) / FS));
      if (s.W < 560) s.modelH = Math.min(s.modelH, Math.round((s.W * 0.62) / AR));
      stage.style.setProperty("--rw-model-h", `${s.modelH}px`);
      renderAll();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(document.body);

    const visIO = new IntersectionObserver(
      ([e]) => {
        s.visible = !!e?.isIntersecting;
        if (s.visible) kick();
      },
      { threshold: 0 },
    );
    visIO.observe(root);

    const revealIO = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        revealIO.disconnect();
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            setRevealed(true);
            s.cur = s.reduced ? 0 : -START_OFFSET;
            s.target = 0;
            kick();
          }),
        );
      },
      { threshold: 0, rootMargin: "0px 0px -22% 0px" },
    );
    revealIO.observe(root);

    const onVis = () => {
      if (!document.hidden) kick();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      ro.disconnect();
      visIO.disconnect();
      revealIO.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [kick, renderAll]);

  // autoplay: one timer per look; every manual change restarts it
  React.useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      const s = st.current;
      if (
        s.visible &&
        !s.dragging &&
        !document.hidden &&
        !s.panelHover &&
        !s.zoom &&
        !s.engaged
      ) {
        next();
      } else {
        setRunKey((k) => k + 1);
      }
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [playing, runKey, index, next]);

  React.useEffect(() => {
    st.current.zoom = zoom;
    if (zoom) closeRef.current?.focus();
  }, [zoom]);

  /* ------------------------------ pointer input ----------------------------- */

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const s = st.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cursor = cursorRef.current;

    let down: null | {
      x: number;
      y: number;
      t: number;
      id: number;
      samples: { x: number; time: number }[];
    } = null;
    let suppressClick = 0;
    let wheelAcc = 0;
    let wheelLock = 0;

    const unit = () => Math.max(120, s.W * 0.3);

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      down = {
        x: e.clientX,
        y: e.clientY,
        t: s.target,
        id: e.pointerId,
        samples: [{ x: e.clientX, time: performance.now() }],
      };
    };
    const onMove = (e: PointerEvent) => {
      if (fine && cursor && e.pointerType === "mouse") moveCursor(e);
      if (!down) return;
      const dx = e.clientX - down.x;
      const dy = e.clientY - down.y;
      if (!s.dragging) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          down = null;
          return;
        }
        if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
          s.dragging = true;
          rootRef.current?.classList.add("is-dragging");
          try {
            stage.setPointerCapture(down.id);
          } catch {
            /* pointer may already be gone */
          }
        } else return;
      }
      if (e.pointerType === "mouse" && e.buttons === 0) {
        onUp(e);
        return;
      }
      down.samples.push({ x: e.clientX, time: performance.now() });
      if (down.samples.length > 6) down.samples.shift();
      s.target = down.t - dx / unit();
      s.last = 0;
      kick();
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      const d = down;
      down = null;
      if (!s.dragging) return;
      s.dragging = false;
      rootRef.current?.classList.remove("is-dragging");
      suppressClick = performance.now() + 60;
      const dx = e.clientX - d.x;
      const first = d.samples[0]!;
      const last = d.samples[d.samples.length - 1]!;
      const vx =
        last.time > first.time ? (last.x - first.x) / (last.time - first.time) : 0;
      const from = Math.round(d.t);
      const coarse = e.pointerType !== "mouse";
      engage();
      if (coarse) {
        if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
          moveTo(from + (dx > 0 ? -1 : 1));
        } else moveTo(from);
      } else {
        let i = Math.round(s.target - (vx * 160) / unit());
        if (i === from && Math.abs(vx) > 0.3) i = from + (vx > 0 ? -1 : 1);
        moveTo(clamp(i, from - 2, from + 2));
      }
    };
    const onClickCapture = (e: MouseEvent) => {
      if (performance.now() < suppressClick) {
        e.stopPropagation();
        e.preventDefault();
      }
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (performance.now() < wheelLock) return;
      wheelAcc += e.deltaX;
      if (Math.abs(wheelAcc) > 45) {
        engage();
        if (wheelAcc > 0) next();
        else prev();
        wheelAcc = 0;
        wheelLock = performance.now() + 520;
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        engage();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        engage();
        prev();
      }
    };

    // custom cursor with inertia
    let cx = 0;
    let cy = 0;
    let tx = 0;
    let ty = 0;
    let craf = 0;
    let cursorOn = false;
    const tick = () => {
      craf = 0;
      const k = s.reduced ? 1 : 0.18;
      cx += (tx - cx) * k;
      cy += (ty - cy) * k;
      if (cursor) cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2)
        craf = requestAnimationFrame(tick);
    };
    function moveCursor(e: PointerEvent) {
      if (!cursor) return;
      const r = stage!.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!cursorOn) {
        cursorOn = true;
        cx = tx;
        cy = ty;
        cursor.classList.add("is-on");
      }
      const hit = (e.target as HTMLElement).closest<HTMLElement>("[data-a]");
      let view = false;
      let link = false;
      if (hit && !s.dragging) {
        const k = ringRank(Number(hit.dataset.a), Math.round(s.target));
        if (k === 0) view = true;
        else link = true;
      }
      cursor.classList.toggle("is-view", view);
      cursor.classList.toggle("is-link", link);
      if (!craf) craf = requestAnimationFrame(tick);
    }
    const onLeave = () => {
      cursorOn = false;
      cursor?.classList.remove("is-on", "is-link", "is-view");
    };

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("click", onClickCapture, true);
    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("keydown", onKey);
    return () => {
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("click", onClickCapture, true);
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("keydown", onKey);
      cancelAnimationFrame(craf);
    };
  }, [engage, kick, moveTo, next, prev]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && st.current.zoom) setZoom(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  /* --------------------------------- pieces -------------------------------- */

  const bySlug = React.useMemo(() => {
    const m = new Map<string, ProductCardViewProps>();
    products.forEach((p) => m.set(p.slug, p));
    return m;
  }, [products]);

  const piecesFor = React.useCallback(
    (look: number): Piece[] =>
      LOOKS[look]!.slugs.map((slug) => ({ slug, product: bySlug.get(slug) })),
    [bySlug],
  );

  const keyOf = (look: number, slug: string) => `${look}:${slug}`;

  const variantFor = (look: number, p: ProductCardViewProps) => {
    const k = keyOf(look, p.slug);
    const id = selected[k];
    return (
      p.variants?.find((v) => v.id === id) ??
      p.variants?.find((v) => v.availability !== "out_of_stock") ??
      p.variants?.[0]
    );
  };

  const toPayload = (look: number, p: ProductCardViewProps): QuickAddPayload | null => {
    const v = variantFor(look, p);
    if (!v) return null;
    return {
      productId: p.id,
      productName: p.name,
      productSlug: p.slug,
      variantId: v.id,
      variantLabel: v.label,
      imageUrl: p.primaryImage.url,
    };
  };

  const addFullLook = (look: number) => {
    engage();
    setMessage("");
    const pieces = piecesFor(look).filter((x) => x.product);
    const todo = pieces.filter((x) => !added[keyOf(look, x.slug)]);
    if (!todo.length) return;
    const ready = todo;
    if (ready.length) {
      const payloads = ready
        .map((x) => toPayload(look, x.product!))
        .filter((x): x is QuickAddPayload => !!x);
      setAdded((a) => {
        const n = { ...a };
        ready.forEach((x) => (n[keyOf(look, x.slug)] = true));
        return n;
      });
      onAddItems(payloads);
    }
  };

  /* --------------------------------- render -------------------------------- */

  const look = LOOKS[index]!;
  const pieces = piecesFor(index);
  const resolved = pieces.filter((p) => p.product);
  const totalMinor = resolved.reduce(
    (sum, p) => sum + (p.product?.effectivePriceMinor ?? 0),
    0,
  );
  const currency = resolved[0]?.product?.currency ?? "NGN";
  const complete =
    resolved.length >= 2 && resolved.every((p) => added[keyOf(index, p.slug)]);
  const heroPiece = pieces[0]!;

  const hotRow = (n: number | null) => setHot(n);

  return (
    <section
      ref={rootRef}
      aria-labelledby="runway-title"
      className={[
        "rw",
        armed ? "rw--js" : "",
        revealed ? "is-revealed" : "",
        zoom ? "rw--zoom" : "",
        playing ? "is-playing" : "",
      ].join(" ")}
      style={{ "--rw-speed": `${AUTOPLAY_MS}ms`, "--rw-progress": (index + 1) / N_LOOKS } as React.CSSProperties}
    >
      <div className="rw__grid">
        <div className="rw__left">
          <header className="rw__head">
            <div className="rw__intro">
              <h1 id="runway-title" className="rw__title">
                Try the Look.
              </h1>
              <p className="rw__sub">
                Five looks. Drag the ring, pick one, add it to your bag.
              </p>
            </div>
            <span className="rw__sr" aria-live="polite" aria-atomic="true">
              {`Look ${index + 1}: ${look.name}`}
            </span>
          </header>

          <div
            ref={stageRef}
            className={`rw__stage${sweepKey ? " is-sweep" : ""}`}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Try the Look. Use arrow keys or swipe to change look"
          >
            <div className="rw__actors">
              {Array.from({ length: N_BODIES }, (_, a) => {
                const li = a % N_LOOKS;
                const k = ringRank(a, index);
                const near = k !== 0 && Math.abs(k) <= 2;
                const front = k === 0;
                return (
                  <div
                    key={a}
                    ref={(el) => {
                      bodiesRef.current[a] = el;
                    }}
                    data-a={a}
                    className="rw__model"
                    aria-hidden={front || near ? undefined : true}
                  >
                    <div
                      className={`rw__figure${LOOKS[li]!.cropped ? " is-cropped" : ""}`}
                      style={{ aspectRatio: `${LOOKS[li]!.w} / ${LOOKS[li]!.h}` }}
                    >
                      <span className="rw__shadow" aria-hidden="true" />
                      <img
                        src={LOOKS[li]!.image}
                        alt={LOOKS[li]!.alt}
                        width={LOOKS[li]!.w}
                        height={LOOKS[li]!.h}
                        loading={a < N_LOOKS ? "eager" : "lazy"}
                        decoding="async"
                        draggable={false}
                      />
                      <button
                        type="button"
                        className="rw__hit"
                        tabIndex={front || near ? 0 : -1}
                        aria-label={
                          front
                            ? `View look ${li + 1}: ${LOOKS[li]!.name}`
                            : `Show look ${li + 1}: ${LOOKS[li]!.name}`
                        }
                        onClick={() => {
                          engage();
                          if (front) {
                            setZoom(true);
                          } else if (Math.abs(k) < N_LOOKS) {
                            moveTo(Math.round(st.current.target) + k);
                          }
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <span className="rw__sweep" key={sweepKey} aria-hidden="true" />

            <span ref={cursorRef} className="rw__cursor" aria-hidden="true">
              <span className="rw__cursor-in">
                <span className="rw__cursor-label rw__cursor-drag">Drag</span>
                <span className="rw__cursor-label rw__cursor-view">View</span>
              </span>
            </span>

            <span className="rw__walk" aria-hidden="true">
              <span className="rw__walk-line" />
            </span>
          </div>

          <div className="rw__controls">
            <button
              type="button"
              className="rw__icon rw__icon--prev"
              aria-label="Previous look"
              onClick={() => {
                engage();
                prev();
              }}
            >
              <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M25 7H1M7 1L1 7l6 6" />
              </svg>
            </button>

            <div className="rw__ticks">
              {LOOKS.map((l, i) => (
                <button
                  key={i}
                  type="button"
                  className={`rw__tick${i < index ? " is-past" : ""}${i === index && playing ? " is-run" : ""}`}
                  aria-current={i === index}
                  aria-label={`Look ${i + 1}: ${l.name}`}
                  onClick={() => {
                    engage();
                    go(i);
                  }}
                >
                  <span className="rw__tick-bar">
                    <span
                      className="rw__tick-fill"
                      key={i === index ? `${i}-${runKey}` : i}
                    />
                  </span>
                  <span className="rw__tick-label">
                    {String(i + 1).padStart(2, "0")}
                    <span className="rw__tick-name">&nbsp;&nbsp;{l.name}</span>
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`rw__icon rw__auto${playing ? " is-playing" : ""}`}
              aria-pressed={playing}
              aria-label={playing ? "Pause autoplay" : "Play autoplay"}
              onClick={() => {
                if (!playing) st.current.engaged = false;
                setPlaying((p) => !p);
                setRunKey((k) => k + 1);
              }}
            >
              <svg className="rw__i-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15l12.5-7.5z" />
              </svg>
              <svg className="rw__i-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z" />
              </svg>
            </button>

            <button
              type="button"
              className="rw__icon rw__icon--next"
              aria-label="Next look"
              onClick={() => {
                engage();
                next();
              }}
            >
              <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M1 7h24M19 1l6 6-6 6" />
              </svg>
            </button>
          </div>

          {/* View-look popup */}
          <div
            className="rw__lb"
            role="region"
            aria-label="View look"
            aria-hidden={!zoom}
            onClick={(e) => {
              if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.lbStage !== undefined)
                setZoom(false);
            }}
          >
            <div className="rw__lb-stage" data-lb-stage>
                <div
                  className={`rw__lb-model${look.cropped ? " is-cropped" : ""}`}
                  style={{ aspectRatio: `${look.w} / ${look.h}` }}
                >
                  <span className="rw__shadow" aria-hidden="true" />
                  <img src={look.image} alt={look.alt} draggable={false} />
                  <button
                    type="button"
                    className={`rw__pin${hot === 1 ? " is-hot" : ""}`}
                    style={{ left: "50%", top: "38%", "--pi": 1 } as React.CSSProperties}
                    tabIndex={zoom ? 0 : -1}
                    data-tip={heroPiece.product?.name ?? "The look"}
                    aria-label={`1: ${heroPiece.product?.name ?? "The look"}`}
                    onClick={() => {
                      engage();
                      setHot(1);
                      setZoom(false);
                    }}
                  >
                    <span className="rw__pin-dot">1</span>
                  </button>
                </div>
            </div>
            <div className="rw__lb-top">
              <p className="rw__lb-cap">
                <span className="rw__lb-kicker tabular">
                  Look {String(index + 1).padStart(2, "0")}
                </span>
                <span className="rw__lb-name">{look.name}</span>
              </p>
              <button
                ref={closeRef}
                type="button"
                className="rw__lb-close"
                aria-label="Close"
                tabIndex={zoom ? 0 : -1}
                onClick={() => setZoom(false)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 5l14 14M19 5L5 19" />
                </svg>
              </button>
            </div>
            <p className="rw__lb-hint">Tap the dot to shop the piece</p>
          </div>
        </div>

        {/* Panel */}
        <aside
          className="rw__panel"
          aria-label="In this look"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") st.current.panelHover = true;
          }}
          onPointerLeave={() => {
            st.current.panelHover = false;
            setRunKey((k) => k + 1);
          }}
        >
          <div className="rw__panel-inner">
            <div className="rw__panel-head">
              <h2 className="rw__panel-title">In this look</h2>
              <span className="rw__label" key={`c${index}`}>
                The piece
              </span>
            </div>

            <div className="rw__look-panel is-in" key={index}>
              <div className="rw__mhead">
                <span className="rw__mhead-title">{look.name}</span>
                <span className="rw__label">The piece</span>
              </div>

              <ul className="rw__items" role="list">
                {pieces.map((piece, n) => {
                  const p = piece.product;
                  const k = keyOf(index, piece.slug);
                                    const isAdded = !!added[k];
                  const num = n + 1;
                  if (!p) {
                    return (
                      <li key={piece.slug} className="rw__item rw__item--ghost" style={{ "--i": num } as React.CSSProperties}>
                        <span className="rw__media rw__media--ghost" />
                        <span className="rw__info">
                          <span className="rw__ghost-line" />
                          <span className="rw__ghost-line rw__ghost-line--s" />
                        </span>
                        <span />
                        <span className="rw__sr">{isLoading ? "Loading piece" : "Piece unavailable"}</span>
                      </li>
                    );
                  }
                  const v = variantFor(index, p);
                  const pickerId = `runway-picker-${index}-${p.slug}`;
                  return (
                    <li
                      key={piece.slug}
                      data-card={num}
                      className={`rw__item${hot === num ? " is-hot" : ""}${isAdded ? " is-added" : ""}`}
                      style={{ "--i": num } as React.CSSProperties}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") hotRow(num);
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType === "mouse") hotRow(null);
                      }}
                    >
                      <Link
                        href={`/shop/${p.slug}`}
                        className="rw__media"
                        tabIndex={-1}
                        aria-hidden="true"
                      >
                        <img
                          src={p.primaryImage.url}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          width={400}
                          height={500}
                        />
                        <span className="rw__num tabular">{num}</span>
                      </Link>
                      <div className="rw__info">
                        <span className="rw__type">{p.categoryName}</span>
                        <Link href={`/shop/${p.slug}`} className="rw__name">
                          {p.name}
                        </Link>
                        <span className="rw__price tabular">
                          <span>
                            {formatMinorCurrency(p.effectivePriceMinor, p.currency)}
                          </span>
                          {p.type === "made_to_order" && p.leadTimeDays ? (
                            <span className="rw__lead">Made to order</span>
                          ) : null}
                        </span>
                      </div>
                      {!isAdded ? (
                        <div className="rw__picker" id={pickerId}>
                          <fieldset className="rw__opt">
                            <legend className="rw__opt-name">Size</legend>
                            <div className="rw__opt-values">
                              {(p.variants ?? []).map((variant) => {
                                const out = variant.availability === "out_of_stock";
                                return (
                                  <label
                                    key={variant.id}
                                    className={`rw__pill${out ? " is-unavailable" : ""}`}
                                  >
                                    <input
                                      type="radio"
                                      name={`size-${pickerId}`}
                                      value={variant.id}
                                      disabled={out}
                                      checked={v?.id === variant.id}
                                      onChange={() => {
                                        engage();
                                        setSelected((s) => ({ ...s, [k]: variant.id }));
                                        setTouched((t) => ({ ...t, [k]: true }));
                                      }}
                                    />
                                    <span className="rw__pill-label">
                                      {variant.label.replace(/\s*\(.*\)$/, "")}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          </fieldset>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>

              <div className={`rw__bundle${complete ? " is-complete" : ""}`}>
                <p className="rw__msg" role="status" aria-live="polite">
                  {message}
                </p>
                <div className="rw__bundle-row">
                  <div className="rw__bundle-copy">
                    <span className="rw__bundle-title">Total</span>
                    <span className="rw__bundle-note">One piece, one fitting</span>
                  </div>
                  <div className="rw__bundle-price tabular">
                    <strong>
                      {resolved.length ? formatMinorCurrency(totalMinor, currency) : "—"}
                    </strong>
                  </div>
                </div>
                <button
                  type="button"
                  className="rw__cta"
                  disabled={complete || resolved.length === 0}
                  onClick={() => addFullLook(index)}
                >
                  <span className="rw__cta-add">Add to bag</span>
                  <span className="rw__cta-done">In your bag</span>
                  <svg className="rw__cta-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M1 7h24M19 1l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
