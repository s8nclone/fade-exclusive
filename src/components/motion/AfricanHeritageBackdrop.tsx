"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export type HeritageVariant =
  | "royal-benin"
  | "nok-earth"
  | "rhythms-craft"
  | "ancestral-gallery"
  | "atelier-admin";

export interface AfricanHeritageBackdropProps {
  variant?: HeritageVariant;
  tone?: "dark" | "light";
  className?: string;
}

interface ArtifactLayer {
  src: string;
  alt: string;
  positionClass: string;
  sizeClass: string;
  parallaxY: number;
  floatDuration: number;
  rotateRange: [number, number];
}

const VARIANT_LAYERS: Record<HeritageVariant, ArtifactLayer[]> = {
  "royal-benin": [
    {
      src: "/images/heritage/benin-bronze-queen-idia.jpg",
      alt: "Benin Royal Bronze Queen Idia mask heritage motif",
      positionClass: "-right-10 top-6 sm:right-4 lg:right-[6%]",
      sizeClass: "h-64 w-64 sm:h-80 sm:w-80 lg:h-[420px] lg:w-[420px]",
      parallaxY: -45,
      floatDuration: 12,
      rotateRange: [-1.5, 1.5],
    },
    {
      src: "/images/heritage/royal-coral-beads.jpg",
      alt: "Benin and Igbo royal coral beads heritage motif",
      positionClass: "-left-12 bottom-0 sm:left-2 lg:left-[3%]",
      sizeClass: "h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80",
      parallaxY: 36,
      floatDuration: 14,
      rotateRange: [1.5, -1.5],
    },
  ],
  "nok-earth": [
    {
      src: "/images/heritage/nok-terracotta-sculpture.jpg",
      alt: "Ancient Nigerian Nok terracotta sculpture heritage motif",
      positionClass: "-left-10 top-4 sm:left-4 lg:left-[5%]",
      sizeClass: "h-60 w-60 sm:h-72 sm:w-72 lg:h-96 lg:w-96",
      parallaxY: -38,
      floatDuration: 13,
      rotateRange: [-1.2, 1.2],
    },
    {
      src: "/images/heritage/carved-calabash-gourd.jpg",
      alt: "Hand-carved Nigerian ceremonial calabash heritage motif",
      positionClass: "-right-10 bottom-2 sm:right-6 lg:right-[6%]",
      sizeClass: "h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80",
      parallaxY: 42,
      floatDuration: 15,
      rotateRange: [1.8, -1.2],
    },
  ],
  "rhythms-craft": [
    {
      src: "/images/heritage/yoruba-talking-drum.jpg",
      alt: "Yoruba Gángan talking drum heritage motif",
      positionClass: "-right-8 top-4 sm:right-6 lg:right-[7%]",
      sizeClass: "h-60 w-60 sm:h-72 sm:w-72 lg:h-96 lg:w-96",
      parallaxY: -42,
      floatDuration: 11,
      rotateRange: [-2, 1.5],
    },
    {
      src: "/images/heritage/ancestral-ebony-mask.jpg",
      alt: "Igbo and Cross River ancestral mask heritage motif",
      positionClass: "-left-10 bottom-4 sm:left-4 lg:left-[5%]",
      sizeClass: "h-56 w-56 sm:h-68 sm:w-68 lg:h-80 lg:w-80",
      parallaxY: 34,
      floatDuration: 14,
      rotateRange: [1.2, -1.6],
    },
  ],
  "ancestral-gallery": [
    {
      src: "/images/heritage/ancestral-ebony-mask.jpg",
      alt: "Nigerian ancestral carved mask motif",
      positionClass: "-right-10 top-6 sm:right-6 lg:right-[5%]",
      sizeClass: "h-56 w-56 sm:h-72 sm:w-72 lg:h-88 lg:w-88",
      parallaxY: -40,
      floatDuration: 13,
      rotateRange: [-1.5, 1.5],
    },
    {
      src: "/images/heritage/yoruba-talking-drum.jpg",
      alt: "Yoruba talking drum motif",
      positionClass: "left-1/3 -bottom-8 hidden lg:block",
      sizeClass: "h-52 w-52 lg:h-64 lg:w-64",
      parallaxY: 28,
      floatDuration: 16,
      rotateRange: [-1, 1],
    },
    {
      src: "/images/heritage/nok-terracotta-sculpture.jpg",
      alt: "Nok terracotta motif",
      positionClass: "-left-10 top-10 sm:left-4",
      sizeClass: "h-52 w-52 sm:h-64 sm:w-64 lg:h-72 lg:w-72",
      parallaxY: 36,
      floatDuration: 14,
      rotateRange: [1.5, -1.5],
    },
  ],
  "atelier-admin": [
    {
      src: "/images/heritage/benin-bronze-queen-idia.jpg",
      alt: "Benin Royal Bronze Queen Idia motif",
      positionClass: "-right-6 -top-4 sm:right-4",
      sizeClass: "h-48 w-48 sm:h-64 sm:w-64",
      parallaxY: -20,
      floatDuration: 14,
      rotateRange: [-1, 1],
    },
    {
      src: "/images/heritage/royal-coral-beads.jpg",
      alt: "Royal coral beads motif",
      positionClass: "-left-8 -bottom-6 hidden sm:block",
      sizeClass: "h-44 w-44 sm:h-56 sm:w-56",
      parallaxY: 18,
      floatDuration: 16,
      rotateRange: [1, -1],
    },
  ],
};

function BeadStrandSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 18 C 68 96, 152 96, 208 18"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="3 5"
      />
      <path
        d="M28 10 C 78 74, 142 74, 192 10"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      {[
        [34, 42, 4.5],
        [56, 61, 5.5],
        [82, 72, 6.2],
        [110, 76, 7],
        [138, 72, 6.2],
        [164, 61, 5.5],
        [186, 42, 4.5],
      ].map(([cx, cy, r], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.18"
        />
      ))}
    </svg>
  );
}

function TalkingDrumSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 160"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="60" cy="24" rx="34" ry="11" stroke="currentColor" strokeWidth="1.1" />
      <ellipse cx="60" cy="136" rx="34" ry="11" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M26 24 C 46 66, 46 94, 26 136"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M94 24 C 74 66, 74 94, 94 136"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      {/* Tension cords */}
      <line x1="36" y1="32" x2="36" y2="128" stroke="currentColor" strokeWidth="0.65" strokeDasharray="2 3" />
      <line x1="48" y1="34" x2="48" y2="126" stroke="currentColor" strokeWidth="0.65" />
      <line x1="60" y1="35" x2="60" y2="125" stroke="currentColor" strokeWidth="0.65" />
      <line x1="72" y1="34" x2="72" y2="126" stroke="currentColor" strokeWidth="0.65" />
      <line x1="84" y1="32" x2="84" y2="128" stroke="currentColor" strokeWidth="0.65" strokeDasharray="2 3" />
    </svg>
  );
}

function CalabashMandalaSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="90" cy="90" r="76" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 4" />
      <circle cx="90" cy="90" r="56" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="90" cy="90" r="32" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 3" />
      <polygon
        points="90,22 106,74 158,90 106,106 90,158 74,106 22,90 74,74"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <circle cx="90" cy="90" r="7" fill="currentColor" fillOpacity="0.28" />
    </svg>
  );
}

/**
 * Fuses Nigerian & Benin royal ancestral artifacts (Benin Bronze, Nok Terracotta,
 * Royal Coral Beads, Yoruba Talking Drum, Carved Calabash, Ancestral Masks)
 * with GSAP ScrollTrigger parallax and restrained Motion breathing drift.
 */
export function AfricanHeritageBackdrop({
  variant = "royal-benin",
  tone = "dark",
  className,
}: AfricanHeritageBackdropProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const layers = VARIANT_LAYERS[variant];

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const nodes = root.querySelectorAll<HTMLElement>("[data-heritage-parallax]");
      nodes.forEach((node) => {
        const distance = Number(node.dataset.heritageParallax || 30);
        gsap.fromTo(
          node,
          { y: -distance / 2 },
          {
            y: distance / 2,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, [variant]);

  const isDark = tone === "dark";

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none",
        className,
      )}
    >
      {/* Floating Ancestral Artifact Imagery Layers */}
      {layers.map((layer) => (
        <div
          key={`${variant}-${layer.src}`}
          data-heritage-parallax={layer.parallaxY}
          className={cn("absolute will-change-transform", layer.positionClass)}
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: [layer.rotateRange[0], layer.rotateRange[1], layer.rotateRange[0]],
            }}
            transition={{
              duration: layer.floatDuration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={cn("heritage-artifact-mask overflow-hidden", layer.sizeClass)}
          >
            <img
              src={layer.src}
              alt={layer.alt}
              loading="lazy"
              className={cn(
                "h-full w-full object-cover",
                isDark
                  ? "opacity-[0.22] mix-blend-lighten contrast-110"
                  : "opacity-[0.075] grayscale sepia-[0.35] contrast-125 mix-blend-multiply",
              )}
            />
          </motion.div>
        </div>
      ))}

      {/* Subtle Animated Ancestral SVG Line-Art (Beads, Talking Drum, Carved Calabash) */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className={cn(
          "absolute -right-12 bottom-6 h-44 w-44 sm:h-56 sm:w-56",
          isDark ? "text-accent/20" : "text-accent/18",
        )}
      >
        <CalabashMandalaSvg className="h-full w-full" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "absolute left-6 top-6 hidden w-44 sm:block",
          isDark ? "text-accent/22" : "text-accent/20",
        )}
      >
        <BeadStrandSvg className="w-full" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "absolute bottom-8 left-[18%] hidden h-28 w-20 lg:block",
          isDark ? "text-accent/16" : "text-accent/15",
        )}
      >
        <TalkingDrumSvg className="h-full w-full" />
      </motion.div>
    </div>
  );
}
