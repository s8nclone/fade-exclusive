"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassPanel } from "@/components/immersive/GlassPanel";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    n: "01",
    title: "Measured",
    body: "We take your measurements in Abuja or by video.",
    short: "Taken in Abuja or by video.",
    image: "/images/cutouts/senator-obsidian-kaftan.webp",
  },
  {
    n: "02",
    title: "Cut & embroidered",
    body: "Cut by hand, embroidered thread by thread.",
    short: "Hand-cut, thread by thread.",
    image: "/images/cutouts/agbada-royal-alabaster.webp",
  },
  {
    n: "03",
    title: "Fitted to you",
    body: "A final fitting, then pressed and delivered.",
    short: "Fitted, pressed, delivered.",
    image: "/images/cutouts/agbada-sovereign-ochre.webp",
  },
] as const;

/** Pinned, scroll-scrubbed journey: the stage stays while the figures and chapters change. */
export function AtelierJourney() {
  const root = React.useRef<HTMLElement | null>(null);
  const rail = React.useRef<HTMLUListElement | null>(null);
  const [railIndex, setRailIndex] = React.useState(0);
  const onRailScroll = () => {
    const el = rail.current;
    if (!el) return;
    const card = el.children[0] as HTMLElement | undefined;
    const step = (card?.offsetWidth ?? 300) + 12;
    setRailIndex(Math.min(CHAPTERS.length - 1, Math.round(el.scrollLeft / step)));
  };

  // one gentle nudge so people see the row moves
  React.useEffect(() => {
    const el = rail.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let done = false;
    const io = new IntersectionObserver(
      ([en]) => {
        if (!en?.isIntersecting || done || el.scrollLeft > 0) return;
        done = true;
        el.style.scrollSnapType = "none";
        el.scrollTo({ left: 90, behavior: "smooth" });
        window.setTimeout(() => {
          el.scrollTo({ left: 0, behavior: "smooth" });
          window.setTimeout(() => (el.style.scrollSnapType = ""), 500);
        }, 700);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-static");
      return;
    }
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const figs = gsap.utils.toArray<HTMLElement>("[data-fig]", el);
      const chs = gsap.utils.toArray<HTMLElement>("[data-chapter]", el);
      gsap.set(figs.slice(1), { xPercent: 40, opacity: 0, scale: 0.92 });
      gsap.set(chs.slice(1), { y: 40, opacity: 0 });
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "+=240%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });
      for (let i = 1; i < figs.length; i++) {
        tl.to(figs[i - 1]!, { xPercent: -40, opacity: 0, scale: 0.92, duration: 1 }, i)
          .to(chs[i - 1]!, { y: -40, opacity: 0, duration: 0.6 }, i)
          .to(figs[i]!, { xPercent: 0, opacity: 1, scale: 1, duration: 1 }, i)
          .to(chs[i]!, { y: 0, opacity: 1, duration: 0.8 }, i + 0.2);
      }
      tl.to(
        "[data-bar]",
        { scaleX: 1, ease: "none", duration: figs.length - 1 + 1 },
        0,
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-label="How a piece is made"
      className="group/j relative overflow-hidden bg-surface lg:box-border lg:h-screen lg:pt-[88px]"
    >
      <div className="mx-auto hidden h-full max-w-[1440px] grid-cols-12 items-center gap-10 px-10 lg:grid">
        <div className="relative z-10 lg:col-span-5">
          <p className="mb-6 text-xs text-muted-foreground">The atelier, in three movements</p>
          <div className="relative lg:min-h-[260px]">
            {CHAPTERS.map((c, i) => (
              <div
                key={c.n}
                data-chapter
                className={`${i === 0 ? "" : "mt-12 lg:absolute lg:inset-x-0 lg:top-0 lg:mt-0"}`}
              >
                <span className="tabular text-sm text-accent">{c.n}</span>
                <h2 className="mt-2 text-4xl font-normal leading-[1.02] tracking-[-0.03em] sm:text-6xl">
                  {c.title}
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
                  {c.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 hidden h-px w-full max-w-md bg-border lg:block">
            <div data-bar className="h-px origin-left scale-x-0 bg-foreground" />
          </div>
          <Link href="/services" className="cta mt-10">
            Commission a piece
          </Link>
        </div>

        <div className="relative h-[70vh] lg:col-span-7 lg:h-[82vh]">
          {CHAPTERS.map((c, i) => (
            <div
              key={c.n}
              data-fig
              className={`flex h-full items-end justify-center ${i === 0 ? "" : "max-lg:mt-10 lg:absolute lg:inset-0"}`}
            >
              <img
                src={c.image}
                alt=""
                loading="lazy"
                className="max-h-full w-auto object-contain"
              />
            </div>
          ))}
          <GlassPanel
            outerClassName="absolute bottom-6 right-0 hidden w-56 sm:block lg:right-4"
            className="p-5"
            drift={22}
            tilt={5}
          >
            <p className="text-xs text-muted-foreground">Typical timeline</p>
            <p className="mt-1 text-2xl tracking-[-0.02em]">14–21 days</p>
            <p className="mt-2 text-xs text-muted-foreground">
              50% deposit starts the cut. Drag me, I spring back.
            </p>
          </GlassPanel>
        </div>
      </div>

      {/* mobile: a swipeable rail, one card per movement */}
      <div className="lg:hidden">
        <div className="px-5 pb-5 pt-16 sm:px-10">
          <p className="text-sm text-muted-foreground">The atelier</p>
          <h2 className="mt-3 max-w-[12ch] text-4xl font-normal leading-[1.02] tracking-[-0.035em]">
            How a piece is made
          </h2>
          <div className="mt-6 inline-flex items-center gap-3 bg-foreground px-4 py-2.5 text-sm font-medium text-background">
            Swipe left
            <span className="swipe-arrows flex" aria-hidden="true">
              <span>→</span>
              <span>→</span>
              <span>→</span>
            </span>
          </div>
        </div>
        <ul
          ref={rail}
          onScroll={onRailScroll}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-10 [&::-webkit-scrollbar]:hidden"
          data-no-reveal
        >
          {CHAPTERS.map((c) => (
            <li
              key={c.n}
              data-no-reveal
              className="relative w-[78vw] max-w-[400px] shrink-0 snap-center overflow-hidden bg-background"
            >
              <div className="relative flex h-[50vh] items-end justify-center overflow-hidden bg-surface">
                <span
                  aria-hidden="true"
                  className="absolute -left-2 -top-6 select-none text-[46vw] font-normal leading-none tracking-[-0.06em] text-foreground/[0.06]"
                >
                  {c.n}
                </span>
                <img src={c.image} alt="" loading="lazy" className="relative max-h-[92%] w-auto object-contain" />
              </div>
              <div className="p-6">
                <h3 className="text-3xl font-normal tracking-[-0.03em]">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-snug text-muted-foreground">{c.short}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between px-5 pb-16 pt-3 sm:px-10">
          <div className="flex items-center gap-2" aria-hidden="true">
            {CHAPTERS.map((c, i) => (
              <span
                key={c.n}
                className={`h-1.5 transition-all duration-300 ${i === railIndex ? "w-8 bg-foreground" : "w-1.5 bg-foreground/25"}`}
              />
            ))}
          </div>
          <span className="tabular text-sm text-muted-foreground">
            {railIndex + 1} / {CHAPTERS.length}
          </span>
        </div>
        <div className="px-5 pb-20 sm:px-10">
          <Link href="/services" className="cta cta-solid w-full justify-between sm:w-auto">
            Commission a piece
          </Link>
        </div>
      </div>
    </section>
  );
}
