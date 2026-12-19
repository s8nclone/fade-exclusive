"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText);

const SKIP = "[data-no-fx], .rw, .rw *";
const skip = (el: Element) => !!el.closest("[data-no-fx], .rw");

/**
 * Site-wide motion engine.
 *  - Lenis smooth scrolling wired into GSAP ScrollTrigger
 *  - split-line headline reveals on every h1/h2
 *  - batched fade-rise for copy, list rows and [data-reveal]
 *  - [data-parallax] depth drift, [data-clip] image wipe + zoom
 *  - magnetic [data-magnetic] controls and a blend-mode cursor
 *  - top scroll-progress line
 */
export function ImmersiveLayer() {
  const pathname = usePathname();
  const lenisRef = React.useRef<Lenis | null>(null);
  const barRef = React.useRef<HTMLDivElement | null>(null);
  const dotRef = React.useRef<HTMLDivElement | null>(null);
  const ringRef = React.useRef<HTMLDivElement | null>(null);

  // smooth scroll + progress + cursor + magnetics (once)
  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const bar = barRef.current;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    lenis.on("scroll", onScroll);

    // cursor
    const fine = window.matchMedia("(pointer: fine)").matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    let removeCursor = () => {};
    if (fine && dot && ring) {
      const rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
      const ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
      const dx = gsap.quickTo(dot, "x", { duration: 0.08 });
      const dy = gsap.quickTo(dot, "y", { duration: 0.08 });
      const move = (e: PointerEvent) => {
        rx(e.clientX);
        ry(e.clientY);
        dx(e.clientX);
        dy(e.clientY);
        const t = e.target as HTMLElement | null;
        const overRunway = !!t?.closest(".rw__stage");
        const hot = !!t?.closest("a, button, [role=button], select, input, textarea, [data-magnetic]");
        ring.dataset.hot = hot ? "1" : "0";
        ring.style.opacity = overRunway ? "0" : "1";
        dot.style.opacity = overRunway ? "0" : "1";
      };
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.classList.add("has-fx-cursor");
      removeCursor = () => {
        window.removeEventListener("pointermove", move);
        document.documentElement.classList.remove("has-fx-cursor");
      };

      // magnetic controls
      const mag = (e: PointerEvent) => {
        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
          const r = el.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
          const reach = Math.max(r.width, r.height) * 0.9 + 30;
          if (dist < reach) {
            gsap.to(el, { x: (e.clientX - cx) * 0.28, y: (e.clientY - cy) * 0.28, duration: 0.4, ease: "power3.out", overwrite: "auto" });
            el.dataset.pulled = "1";
          } else if (el.dataset.pulled) {
            delete el.dataset.pulled;
            gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)", overwrite: "auto" });
          }
        });
      };
      window.addEventListener("pointermove", mag, { passive: true });
      const prev = removeCursor;
      removeCursor = () => {
        prev();
        window.removeEventListener("pointermove", mag);
      };
    }

    return () => {
      removeCursor();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // per-route scroll effects, re-armed whenever the DOM changes
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenisRef.current?.scrollTo(0, { immediate: true });
    const ctx = gsap.context(() => {});
    const splits: SplitText[] = [];

    const arm = () => {
      ctx.add(() => {
        // headlines: masked line rise
        document.querySelectorAll<HTMLElement>("main h1, main h2").forEach((el) => {
          if (el.dataset.fx || skip(el) || !el.textContent?.trim()) return;
          el.dataset.fx = "1";
          const split = new SplitText(el, { type: "lines", mask: "lines", linesClass: "fx-line" });
          splits.push(split);
          gsap.from(split.lines, {
            yPercent: 115,
            rotate: 2.5,
            duration: 1.15,
            ease: "expo.out",
            stagger: 0.09,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        // copy, rows, explicit reveals: batched rise
        const rise = Array.from(
          document.querySelectorAll<HTMLElement>(
            "main section p, main section li, main section dl > div, main [data-reveal], main section h3",
          ),
        ).filter((el) => !el.dataset.fx && !skip(el) && !el.closest("h1,h2") && !el.closest("[data-no-reveal]"));
        rise.forEach((el) => (el.dataset.fx = "1"));
        if (rise.length) {
          gsap.set(rise, { y: 46, opacity: 0 });
          ScrollTrigger.batch(rise, {
            start: "top 92%",
            once: true,
            onEnter: (b) =>
              gsap.to(b, { y: 0, opacity: 1, duration: 1.0, ease: "power3.out", stagger: 0.07, overwrite: true }),
          });
        }

        // image wipe + settle
        document.querySelectorAll<HTMLElement>("[data-clip]").forEach((el) => {
          if (el.dataset.fx) return;
          el.dataset.fx = "1";
          const img = el.querySelector("img");
          gsap.fromTo(
            el,
            { clipPath: "inset(14% 14% 14% 14%)", opacity: 0.4 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 1.4,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
          if (img)
            gsap.fromTo(
              img,
              { scale: 1.25 },
              { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
            );
        });

        // depth parallax
        document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          if (el.dataset.px) return;
          el.dataset.px = "1";
          const amt = parseFloat(el.dataset.parallax || "0.15");
          gsap.fromTo(
            el,
            { y: () => -amt * 220 },
            {
              y: () => amt * 220,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 },
            },
          );
        });
      });
    };

    let timer = 0;
    const mo = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        arm();
        ScrollTrigger.refresh();
      }, 140);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    document.fonts?.ready.then(arm);
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 900);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(refresh);
      mo.disconnect();
      splits.forEach((s) => s.revert());
      ctx.revert();
      document.querySelectorAll<HTMLElement>("[data-fx],[data-px]").forEach((el) => {
        delete el.dataset.fx;
        delete el.dataset.px;
      });
    };
  }, [pathname]);

  return (
    <>
      <div
        ref={barRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left scale-x-0 bg-accent"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        data-hot="0"
        className="fx-ring pointer-events-none fixed left-0 top-0 z-[80] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white mix-blend-difference md:block"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[80] hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference md:block"
      />
    </>
  );
}
void SKIP;
