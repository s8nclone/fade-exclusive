"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * GSAP ScrollTrigger scrubbed parallax frame for editorial lookbook & hero photography.
 */
export function GsapParallaxFrame({
  children,
  className,
  yPercent = 10,
}: {
  children: React.ReactNode;
  className?: string;
  yPercent?: number;
}) {
  const wrapperRef = React.useRef<HTMLDivElement | null>(null);
  const innerRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { yPercent: -yPercent / 2, scale: 1.08 },
        {
          yPercent: yPercent / 2,
          scale: 1.0,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, wrapper);

    return () => ctx.revert();
  }, [yPercent]);

  return (
    <div ref={wrapperRef} className={cn("overflow-hidden rounded-lg", className)}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

/**
 * GSAP continuous seamless horizontal marquee (inspired by usefarmx.com & nekohealth.com).
 */
export function GsapMarquee({
  items,
  speed = 28,
  reverse = false,
  className,
  itemClassName,
}: {
  items: string[];
  speed?: number;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
}) {
  const trackRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        {
          xPercent: reverse ? 0 : -50,
          duration: speed,
          ease: "none",
          repeat: -1,
        },
      );
    }, track);

    return () => ctx.revert();
  }, [speed, reverse]);

  const doubled = React.useMemo(() => [...items, ...items], [items]);

  return (
    <div className={cn("overflow-hidden select-none", className)}>
      <div ref={trackRef} className="flex w-max items-center gap-6 will-change-transform">
        {doubled.map((item, idx) => (
          <div key={`${item}-${idx}`} className={cn("flex items-center gap-6", itemClassName)}>
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent/70" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * GSAP animated numeric counter for KPI metrics (used in Storefront & Admin Dashboard).
 */
export function GsapCounter({
  value,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const elRef = React.useRef<HTMLSpanElement | null>(null);

  React.useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = `${prefix}${value.toLocaleString()}${suffix}`;
      return;
    }

    const obj = { current: 0 };
    const tween = gsap.to(obj, {
      current: value,
      duration: 1.05,
      ease: "power3.out",
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(obj.current).toLocaleString()}${suffix}`;
      },
    });

    return () => {
      tween.kill();
    };
  }, [value, prefix, suffix]);

  return (
    <span ref={elRef} className={className}>
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}
