"use client";

import * as React from "react";
import { motion, useScroll, useTransform, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface EditorialRevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  duration?: number;
  y?: number;
  once?: boolean;
}

/**
 * Restrained luxury entrance animation triggered as elements enter the viewport.
 */
export function EditorialReveal({
  children,
  className,
  delay = 0,
  duration = 0.72,
  y = 24,
  once = true,
  ...props
}: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15 }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container for grids, KPI cards, and lists (storefront & admin).
 */
export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.08,
  delayChildren = 0.04,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: LUXURY_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function RevealWord({
  word,
  progress,
  range,
  isAccent,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
  isAccent?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={cn(
        "mr-[0.26em] inline-block transition-colors",
        isAccent && "italic text-accent",
      )}
    >
      {word}
    </motion.span>
  );
}

/**
 * Airform-inspired word-by-word scroll-linked manifesto reveal.
 */
export function ScrollWordReveal({
  text,
  accentWords = [],
  className,
}: {
  text: string;
  accentWords?: string[];
  className?: string;
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = React.useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const accentSet = React.useMemo(
    () => new Set(accentWords.map((w) => w.toLowerCase())),
    [accentWords],
  );

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <p className="font-serif text-3xl font-light leading-[1.22] tracking-[-0.01em] sm:text-4xl lg:text-5xl">
        {words.map((word, index) => {
          const start = index / words.length;
          const end = Math.min(1, start + 1 / words.length);
          const clean = word.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase();
          return (
            <RevealWord
              key={`${word}-${index}`}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
              isAccent={accentSet.has(clean)}
            />
          );
        })}
      </p>
    </div>
  );
}

/**
 * Neko Health-inspired sticky stacking card for pillar/storytelling decks.
 */
export function StickyDeckCard({
  index,
  children,
  className,
}: {
  index: number;
  children: React.ReactNode;
  className?: string;
}) {
  const topOffset = 92 + index * 20;
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: LUXURY_EASE }}
      style={{ top: `${topOffset}px` }}
      className={cn(
        "sticky rounded-lg border border-border bg-surface-elevated shadow-sm transition-shadow duration-300 hover:shadow-md",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
