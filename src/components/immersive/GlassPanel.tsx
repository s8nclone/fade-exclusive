"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** how far the panel drifts toward the cursor, in px */
  drift?: number;
  /** tilt in degrees */
  tilt?: number;
  /** let visitors fling the panel; it springs back */
  throwable?: boolean;
  /** layout classes for the perspective wrapper (grid span, sticky, etc.) */
  outerClassName?: string;
}

const EASE = 0.07;
const STIFFNESS = 0.09;
const DAMPING = 0.82;

/**
 * Frosted panel that floats at depth: it drifts and tilts against the cursor
 * (eased 7% a frame) and, when throwable, springs back after being flung.
 */
export function GlassPanel({
  drift = 14,
  tilt = 3,
  throwable = true,
  outerClassName,
  className,
  children,
  ...rest
}: GlassPanelProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let tx = 0, ty = 0; // cursor target (-1..1)
    let cx = 0, cy = 0; // eased cursor
    let ox = 0, oy = 0, vx = 0, vy = 0; // throw offset + velocity
    let dragging = false;
    let lastX = 0, lastY = 0;
    let raf = 0;
    let visible = true;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const down = (e: PointerEvent) => {
      if (!throwable) return;
      const t = e.target as HTMLElement;
      if (t.closest("button, a, input, select, textarea, [role=button]")) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      el.setPointerCapture(e.pointerId);
    };
    const drag = (e: PointerEvent) => {
      if (!dragging) return;
      vx = e.clientX - lastX;
      vy = e.clientY - lastY;
      ox += vx;
      oy += vy;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const up = () => {
      dragging = false;
    };

    const tick = () => {
      if (visible) {
        cx += (tx - cx) * EASE;
        cy += (ty - cy) * EASE;
        if (!dragging) {
          vx = (vx - ox * STIFFNESS) * DAMPING;
          vy = (vy - oy * STIFFNESS) * DAMPING;
          ox += vx;
          oy += vy;
        }
        const x = cx * drift + ox;
        const y = cy * drift + oy;
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotateX(${(-cy * tilt).toFixed(2)}deg) rotateY(${(cx * tilt).toFixed(2)}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([en]) => {
      visible = !!en?.isIntersecting;
    });
    io.observe(el);
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", drag);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", drag);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.style.transform = "";
    };
  }, [drift, tilt, throwable]);

  return (
    <div style={{ perspective: 900 }} className={outerClassName}>
      <div
        ref={ref}
        {...rest}
        className={cn(
          "border border-white/60 bg-white/60 shadow-[0_24px_60px_-28px_rgb(21_20_19/0.35)] backdrop-blur-xl will-change-transform",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
