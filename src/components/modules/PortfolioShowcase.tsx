"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Logo } from "@/components/atoms/Logo";
import {
  EditorialReveal,
  LUXURY_EASE,
  ScrollWordReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/EditorialMotion";
import {
  GsapMarquee,
  GsapParallaxFrame,
} from "@/components/motion/GsapScrollEffects";
import { AtelierFabricCanvas } from "@/components/motion/AtelierFabricCanvas";
import { AfricanHeritageBackdrop } from "@/components/motion/AfricanHeritageBackdrop";
import { cn } from "@/lib/utils";

interface SignatureArchetype {
  id: string;
  number: string;
  label: string;
  tagline: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  ctaLabel: string;
  href: string;
}

const FADE_SIGNATURES: SignatureArchetype[] = [
  {
    id: "agbada",
    number: "01",
    label: "THE AGBADA",
    tagline: "Monumental Ceremonial Presence",
    description:
      "Our flagship three-piece ceremonial silhouette—drafted in Abuja, Nigeria from heavyweight cashmere-wool suiting and hand-loomed Aso-Oke, crowned with geometric hand-guided Zari embroidery that commands every room without excess.",
    highlights: [
      "Full 3-piece architectural drape (Buba, Sokoto & Outer Agbada)",
      "Up to 36 hours of hand-guided geometric metallic embroidery",
      "Available Ready-to-Wear or Made-to-Order with 50% deposit",
    ],
    imageUrl: "/images/garments/agbada-sovereign-ochre.jpg",
    imageAlt: "Fadé Exclusives Golden-Ochre Ceremonial Agbada Ensemble",
    ctaLabel: "Explore The Agbada Collection",
    href: "/shop?category=the-agbada",
  },
  {
    id: "modern-set",
    number: "02",
    label: "THE MODERN SET",
    tagline: "Architectural Senator & Kaftan Tailoring",
    description:
      "Refined contemporary tunics and structured Senator sets engineered for global luxury living—combining crisp shoulder lines, hidden placket precision, and breathable natural weaves that transition effortlessly from boardrooms to evening receptions.",
    highlights: [
      "Precision collar stand & minimalist tonal geometric piping",
      "Tailored tapered trousers with clean sartorial break",
      "Crafted in superfine merino wool, linen-silk & sand weaves",
    ],
    imageUrl: "/images/garments/modern-set-sand-tunic.jpg",
    imageAlt: "Fadé Exclusives Contemporary Sand-Textured Modern Senator Set",
    ctaLabel: "Shop The Modern Set",
    href: "/shop?category=the-modern-set",
  },
  {
    id: "fila",
    number: "03",
    label: "THE FILA",
    tagline: "Sculpted Yorùbá Heritage Crowns",
    description:
      "Hand-woven traditional Yorùbá caps crafted from heirloom Aso-Oke and structured brocade—balanced to hold a regal tilt while echoing the metallic and earth-tone palette of your Agbada or Senator ensemble.",
    highlights: [
      "Authentic strip-woven heritage Aso-Oke & antique-gold threads",
      "Reinforced internal lining for effortless sculptural tilt",
      "Custom head-circumference sizing available on request",
    ],
    imageUrl: "/images/garments/fila-aso-oke-crown.jpg",
    imageAlt: "Fadé Exclusives Hand-Woven Charcoal and Gold Aso-Oke Fila Cap",
    ctaLabel: "Shop The Fila Archive",
    href: "/shop?category=the-fila",
  },
  {
    id: "detail",
    number: "04",
    label: "THE DETAIL",
    tagline: "Hand-Guided Zari & Textile Provenance",
    description:
      "True luxury reveals itself at arm's length. Every Fadé garment is finished with custom-dyed silk threads, hand-knotted button closures, clean French interior seams, and multi-stage steam architecture before leaving our Abuja studio.",
    highlights: [
      "Signature geometric motif vocabulary unique to Fadé Exclusives",
      "100% in-house quality control—zero third-party contractors",
      "Delivered in archival presentation garment packaging",
    ],
    imageUrl: "/images/garments/agbada-royal-alabaster.jpg",
    imageAlt: "Close detail of Royal Alabaster and Gold Hand-Embroidered Agbada",
    ctaLabel: "View 2026 Signature Lookbook",
    href: "/collections/signature-edit-2026",
  },
  {
    id: "silhouette",
    number: "05",
    label: "THE SILHOUETTE",
    tagline: "Bespoke Proportion & Occasion Architecture",
    description:
      "From evening jacquard mandarin-collar dinner jackets to bespoke bridal and diplomatic commissions, every pattern is chalked to your exact anatomy—balancing generous African cultural drape with sharp contemporary poise.",
    highlights: [
      "14-point anatomical measurement intake (cm or inches)",
      "Mid-production basted fitting in Abuja or via live video",
      "Complimentary 14-day post-delivery fit refinements",
    ],
    imageUrl: "/images/garments/occasion-emerald-jacket.jpg",
    imageAlt: "Fadé Exclusives Bespoke Jacquard Mandarin-Collar Evening Jacket",
    ctaLabel: "Commission Custom Fit",
    href: "/custom-fit",
  },
];

const ATELIER_MARQUEE = [
  "FASHION • CULTURE • IMPACT",
  "ABUJA, NIGERIA ATELIER",
  "AFRICAN LUXURY • CONTEMPORARY EXPRESSION",
  "100% IN-HOUSE PRODUCTION",
  "HERITAGE CRAFT • MODERN ARCHITECTURE",
];

/**
 * Interactive editorial presentation of the "FADÉ EXCLUSIVES — BRAND & GROWTH PORTFOLIO 2026".
 */
export function PortfolioShowcase({ className }: { className?: string }) {
  const [activeSigId, setActiveSigId] = React.useState<string>(
    FADE_SIGNATURES[0]!.id,
  );
  const activeSignature =
    FADE_SIGNATURES.find((s) => s.id === activeSigId) ?? FADE_SIGNATURES[0]!;

  return (
    <div className={cn("space-y-0", className)}>
      {/* PAGE 01 / 08 COVER — BRAND & GROWTH PORTFOLIO 2026 */}
      <section className="relative overflow-hidden bg-obsidian px-6 py-16 text-obsidian-foreground md:px-14 md:py-24">
        <AtelierFabricCanvas intensity={0.26} />
        <AfricanHeritageBackdrop variant="royal-benin" tone="dark" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="flex items-start justify-between border-b border-obsidian-foreground/20 pb-8">
            <Logo variant="mark" markClassName="h-14 text-obsidian-foreground" />
            <div className="text-right text-[11px] font-medium uppercase tracking-[0.28em] text-obsidian-foreground/80">
              <p>BRAND &amp; GROWTH</p>
              <p>PORTFOLIO</p>
              <p className="mt-2 text-accent">2026</p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: LUXURY_EASE }}
              className="lg:col-span-7 space-y-6"
            >
              <h1 className="font-serif text-6xl font-light tracking-[0.06em] sm:text-7xl md:text-8xl">
                FADÉ
              </h1>
              <p className="text-sm font-medium uppercase tracking-[0.42em] text-obsidian-foreground/90">
                E X C L U S I V E S
              </p>
              <div className="pt-2 font-serif text-xl italic leading-relaxed text-obsidian-foreground/90 sm:text-2xl">
                <p>African luxury.</p>
                <p>Contemporary expression.</p>
                <p>Commercial opportunity.</p>
              </div>
              <div className="h-px w-16 bg-accent" />
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/shop"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-accent px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                >
                  <span>Shop 2026 Collection</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/custom-fit"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-obsidian-foreground/40 px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian-foreground transition-all duration-200 hover:bg-obsidian-foreground hover:text-obsidian active:scale-[0.98]"
                >
                  Commission Custom Fit
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.14, ease: LUXURY_EASE }}
              className="lg:col-span-5"
            >
              <GsapParallaxFrame className="aspect-[4/5] w-full border border-obsidian-foreground/20 bg-surface shadow-2xl">
                <img
                  src="/images/garments/senator-obsidian-kaftan.jpg"
                  alt="Fadé Exclusives Obsidian Noir Kaftan Editorial Cover"
                  className="h-full w-full object-cover"
                />
              </GsapParallaxFrame>
            </motion.div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-obsidian-foreground/20 pt-6 text-[10px] font-semibold uppercase tracking-[0.28em] text-obsidian-foreground/70">
            <div className="flex gap-6">
              <span>FASHION</span>
              <span>CULTURE</span>
              <span>IMPACT</span>
            </div>
            <div>AFRICAN LUXURY • ABUJA, NIGERIA</div>
          </div>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION */}
      <div className="section-fade-obsidian-to-bg h-14 w-full" aria-hidden="true" />

      {/* GSAP INFINITE BRAND MARQUEE */}
      <div className="border-y border-border/60 bg-surface py-3.5">
        <GsapMarquee
          items={ATELIER_MARQUEE}
          speed={30}
          itemClassName="text-[11px] font-semibold uppercase tracking-[0.26em] text-foreground/80"
        />
      </div>

      {/* SCROLL-REVEAL VISION & MISSION STATEMENT */}
      <section className="relative overflow-hidden bg-background px-6 py-20 md:px-14 md:py-28">
        <AfricanHeritageBackdrop variant="nok-earth" tone="light" />
        <div className="relative z-10 mx-auto max-w-5xl space-y-6">
          <EditorialReveal className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            <span>VISION &amp; MISSION • ABUJA, NIGERIA</span>
          </EditorialReveal>
          <ScrollWordReveal
            text="Our mission is to craft African luxury from Abuja, Nigeria that stands effortlessly on the global stage—uniting ancestral hand-loomed textiles, architectural precision, and timeless cultural poise for a new generation."
            accentWords={["African", "luxury", "Abuja,", "Nigeria", "timeless"]}
          />
        </div>
      </section>

      {/* SOFT TONAL TRANSITION */}
      <div className="section-fade-bg-to-surface h-12 w-full" aria-hidden="true" />

      {/* PAGE 02 — THE DESIGNER & POINT OF VIEW */}
      <section className="bg-surface px-6 py-16 text-foreground md:px-14 md:py-24">
        <div className="mx-auto max-w-6xl">
          <EditorialReveal className="flex items-center justify-between border-b border-border pb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            <span>02 — THE DESIGNER</span>
            <span>BRAND &amp; GROWTH PORTFOLIO</span>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <EditorialReveal className="lg:col-span-6 space-y-6">
              <h2 className="font-serif text-4xl font-light sm:text-5xl">
                The <span className="italic text-accent">Designer</span>
              </h2>
              <p className="font-serif text-2xl italic leading-relaxed text-foreground/90">
                Fadé creates fashion at the intersection of African identity,
                contemporary design and modern luxury.
              </p>

              <div className="pt-4 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent">
                  POINT OF VIEW
                </p>
                <div className="h-px w-12 bg-border" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  African fashion does not need to imitate global luxury to
                  participate in it.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Fadé&apos;s creative language draws from African visual culture
                  while translating it into silhouettes, materials and
                  experiences relevant to the contemporary luxury customer.
                </p>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.1} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-lg border border-border bg-obsidian">
                <GsapParallaxFrame className="aspect-[4/4]">
                  <img
                    src="/images/garments/agbada-royal-alabaster.jpg"
                    alt="Fadé Exclusives Royal Alabaster Agbada and Aso-Oke Fila Editorial"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </GsapParallaxFrame>
                <div className="absolute bottom-4 right-4 rounded-lg bg-obsidian/95 px-4 py-2 font-serif text-2xl italic text-obsidian-foreground">
                  Fadé
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* 3 Pillars on Dark Obsidian Band */}
          <StaggerContainer className="mt-12 grid grid-cols-1 gap-8 rounded-lg bg-obsidian p-8 text-obsidian-foreground md:grid-cols-3 md:p-12">
            <StaggerItem className="space-y-3 border-b border-obsidian-foreground/20 pb-6 md:border-b-0 md:border-r md:pb-0 md:pr-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                CREATIVE PHILOSOPHY
              </p>
              <p className="text-sm leading-relaxed text-obsidian-foreground/85">
                Fashion is more than clothing; it&apos;s a cultural expression, a
                form of storytelling and a vehicle for impact.
              </p>
            </StaggerItem>
            <StaggerItem className="space-y-3 border-b border-obsidian-foreground/20 pb-6 md:border-b-0 md:border-r md:pb-0 md:pr-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                DESIGN LANGUAGE
              </p>
              <p className="text-sm leading-relaxed text-obsidian-foreground/85">
                Bold silhouettes, rich textures, African references, refined
                details and a balance between tradition and modernity.
              </p>
            </StaggerItem>
            <StaggerItem className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                COMMERCIAL DISTINCTIVENESS
              </p>
              <p className="text-sm leading-relaxed text-obsidian-foreground/85">
                A unique position in the market — culturally authentic, globally
                relevant, and designed for the modern luxury customer.
              </p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION */}
      <div className="section-fade-surface-to-bg h-12 w-full" aria-hidden="true" />

      {/* PAGE 03 — THE PRODUCT & INTERACTIVE "THE FADÉ SIGNATURE" */}
      <section className="bg-background px-6 py-16 text-foreground md:px-14 md:py-24">
        <div className="mx-auto max-w-6xl">
          <EditorialReveal className="flex items-center justify-between border-b border-border pb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            <span>03 — THE PRODUCT</span>
            <span>TIMELESS PIECES. ENDLESS OCCASIONS.</span>
          </EditorialReveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-5 space-y-4">
              <h2 className="font-serif text-4xl font-light sm:text-5xl">
                The <span className="italic text-accent">Product</span>
              </h2>
              <p className="font-serif text-xl italic text-accent">
                Thoughtfully designed. Expertly crafted. Distinctively Fadé.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Each piece is a study in form, texture and cultural depth —
                crafted for the modern individual who values heritage, quality
                and timeless style.
              </p>
            </EditorialReveal>

            <StaggerContainer className="lg:col-span-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                {
                  num: "01",
                  title: "SILHOUETTE",
                  desc: "Distinctive proportions and occasion-led construction.",
                },
                {
                  num: "02",
                  title: "MATERIAL",
                  desc: "Premium textiles selected for texture, movement and visual presence.",
                },
                {
                  num: "03",
                  title: "DETAIL",
                  desc: "Hand-finished elements that create recognition and elevate the overall look.",
                },
                {
                  num: "04",
                  title: "IDENTITY",
                  desc: "African references translated through a contemporary luxury lens.",
                },
              ].map((pillar) => (
                <StaggerItem key={pillar.num}>
                  <div className="h-full rounded-lg border border-border bg-surface-elevated p-4 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60">
                    <p className="font-serif text-lg font-semibold text-accent">
                      {pillar.num} —
                    </p>
                    <h3 className="mt-2 text-xs font-semibold uppercase tracking-[0.2em]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {pillar.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* INTERACTIVE "THE FADÉ SIGNATURE" (DEFAULT OPEN: 01 THE AGBADA) */}
          <EditorialReveal className="mt-14 overflow-hidden rounded-lg border border-obsidian-foreground/15 bg-obsidian p-6 text-obsidian-foreground sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-obsidian-foreground/20 pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-accent">
                  INTERACTIVE ARCHETYPE EXPLORER
                </p>
                <h3 className="mt-1 font-serif text-2xl font-light sm:text-3xl">
                  The Fadé <span className="italic text-accent">Signature</span>
                </h3>
              </div>
              <span className="text-[10px] uppercase tracking-[0.24em] text-obsidian-foreground/70">
                SELECT A CATEGORY TO INSPECT
              </span>
            </div>

            {/* 5 Interactive Category Buttons (unified rounded-lg) */}
            <div
              role="tablist"
              aria-label="The Fadé Signature archetypes"
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5"
            >
              {FADE_SIGNATURES.map((sig) => {
                const isSelected = sig.id === activeSignature.id;
                return (
                  <button
                    key={sig.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveSigId(sig.id)}
                    className={cn(
                      "flex flex-col items-center justify-center rounded-lg border px-4 py-3.5 text-center transition-all duration-200 cursor-pointer active:scale-[0.98]",
                      isSelected
                        ? "border-accent bg-accent text-accent-foreground shadow-md"
                        : "border-obsidian-foreground/20 bg-obsidian/60 text-obsidian-foreground hover:border-accent/70 hover:text-accent",
                    )}
                  >
                    <span
                      className={cn(
                        "text-[10px] font-semibold tracking-[0.22em]",
                        isSelected
                          ? "text-accent-foreground/85"
                          : "text-accent",
                      )}
                    >
                      {sig.number}
                    </span>
                    <span className="mt-1 text-xs font-semibold uppercase tracking-[0.16em]">
                      {sig.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Animated Detail Panel with Authentic Native Attire Photo + Description + Shop CTA */}
            <div className="mt-8 border-t border-obsidian-foreground/15 pt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSignature.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.36, ease: LUXURY_EASE }}
                  className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-5">
                    <div className="aspect-[4/5] overflow-hidden rounded-lg border border-obsidian-foreground/20 bg-surface">
                      <img
                        src={activeSignature.imageUrl}
                        alt={activeSignature.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-5">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
                        SIGNATURE {activeSignature.number} • {activeSignature.label}
                      </p>
                      <h4 className="mt-2 font-serif text-3xl font-light sm:text-4xl">
                        {activeSignature.tagline}
                      </h4>
                    </div>

                    <p className="text-sm leading-relaxed text-obsidian-foreground/85 sm:text-base">
                      {activeSignature.description}
                    </p>

                    <ul className="space-y-2.5 pt-1">
                      {activeSignature.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-obsidian-foreground/85"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-3 pt-3">
                      <Link
                        href={activeSignature.href}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                      >
                        <span>{activeSignature.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/custom-fit"
                        className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-obsidian-foreground/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-obsidian-foreground transition-all duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
                      >
                        Book Bespoke Fitting
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION */}
      <div className="section-fade-bg-to-obsidian h-14 w-full" aria-hidden="true" />

      {/* PAGE 04 & 05 — CULTURAL ADVANTAGE & COMMUNITY PROOF */}
      <section className="relative overflow-hidden bg-obsidian px-6 py-16 text-obsidian-foreground md:px-14 md:py-24">
        <AtelierFabricCanvas intensity={0.18} />
        <AfricanHeritageBackdrop variant="ancestral-gallery" tone="dark" />
        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">
          <EditorialReveal className="space-y-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
              04 — THE MARKET
            </p>
            <h2 className="font-serif text-3xl font-light leading-tight sm:text-4xl">
              A cultural advantage in a{" "}
              <span className="italic text-accent">growing</span> luxury market.
            </h2>
            <div className="space-y-4 pt-2">
              {[
                {
                  title: "AFRICAN LUXURY",
                  desc: "Growing international interest in African designers and cultural expression.",
                },
                {
                  title: "DIASPORA",
                  desc: "A discerning global customer base seeking premium products that retain cultural relevance.",
                },
                {
                  title: "OCCASIONWEAR",
                  desc: "High-value purchases driven by weddings, milestone celebrations and social occasions.",
                },
                {
                  title: "GLOBAL CONTEMPORARY",
                  desc: "Opportunity to translate African design into a broader luxury fashion proposition.",
                },
              ].map((m) => (
                <div
                  key={m.title}
                  className="border-l-2 border-accent py-1 pl-4"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-[0.22em]">
                    {m.title}
                  </h3>
                  <p className="mt-1 text-xs text-obsidian-foreground/80">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </EditorialReveal>

          <EditorialReveal
            delay={0.12}
            className="space-y-6 rounded-lg border border-obsidian-foreground/20 bg-obsidian/70 p-8 backdrop-blur-sm"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
              05 — EXISTING CUSTOMERS &amp; PROOF
            </p>
            <h3 className="font-serif text-3xl font-light">
              People already want this.{" "}
              <span className="italic text-accent">
                Where&apos;s the evidence?
              </span>
            </h3>
            <p className="text-sm leading-relaxed text-obsidian-foreground/85">
              Fadé has built an engaged community around its distinctive approach
              to African occasionwear, with clients wearing the brand across
              weddings, diplomatic receptions, and cultural gatherings.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
              {[
                "CLIENT PHOTOS",
                "REPEAT ORDERS",
                "TESTIMONIALS",
                "EVENT APPEARANCES",
                "CULTURAL TASTEMAKERS",
                "EDITORIAL PRESS",
              ].map((proof) => (
                <div
                  key={proof}
                  className="rounded-lg border border-obsidian-foreground/20 px-3 py-3 text-center text-[10px] font-semibold uppercase tracking-[0.16em]"
                >
                  {proof}
                </div>
              ))}
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION */}
      <div className="section-fade-obsidian-to-bg h-14 w-full" aria-hidden="true" />

      {/* PAGE 06 — PRODUCTION CAPABILITY (BUILT FOR QUALITY. READY TO SCALE.) */}
      <section className="bg-background px-6 py-16 text-foreground md:px-14 md:py-24">
        <div className="mx-auto max-w-6xl">
          <EditorialReveal className="flex items-center justify-between border-b border-border pb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            <span>06 — PRODUCTION CAPABILITY</span>
            <span>ABUJA, NIGERIA IN-HOUSE ATELIER</span>
          </EditorialReveal>

          <EditorialReveal className="mt-8 max-w-2xl">
            <h2 className="font-serif text-4xl font-light sm:text-5xl">
              Built for quality.{" "}
              <span className="italic text-accent">Ready to scale.</span>
            </h2>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              TRADITIONAL CRAFT. MODERN SYSTEMS. PRODUCTION THAT GROWS WITH
              DEMAND.
            </p>
          </EditorialReveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "ATELIER / MANUFACTURING",
                desc: "Skilled tailors and production teams, equipped with modern machines and dedicated workspace.",
              },
              {
                title: "PATTERN CUTTING",
                desc: "Precision cutting for consistent fit, architectural structure and clean finish.",
              },
              {
                title: "FABRICS",
                desc: "Premium African and international textiles carefully sourced for quality, texture and durability.",
              },
              {
                title: "DESIGN & DEVELOPMENT",
                desc: "Continuous refinement of silhouettes and new seasonal capsules based on client feedback.",
              },
              {
                title: "FINISHED GARMENTS",
                desc: "Each piece is individually inspected, steam-pressed and prepared for delivery.",
              },
              {
                title: "PRESENTATION PACKAGING",
                desc: "Secure, elegant and brand-consistent presentation boxes for a luxury unboxing experience.",
              },
              {
                title: "STUDIO & WORKSPACE",
                desc: "Dedicated Abuja, Nigeria studio for design, prototyping, private fittings and small-batch production.",
              },
              {
                title: "QUALITY CONTROL",
                desc: "Multi-stage checks for stitching tension, embroidery alignment, fit and finishing.",
              },
            ].map((cap) => (
              <StaggerItem key={cap.title}>
                <div className="h-full rounded-lg border border-border bg-surface-elevated p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {cap.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION */}
      <div className="section-fade-bg-to-surface h-12 w-full" aria-hidden="true" />

      {/* PAGE 07 & 08 — GLOBAL GROWTH ROADMAP & WHY FADÉ / WHY NOW */}
      <section className="bg-surface px-6 py-16 text-foreground md:px-14 md:py-24">
        <div className="mx-auto max-w-6xl space-y-14">
          <EditorialReveal>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
              07 — GTM &amp; GLOBAL ROADMAP
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light sm:text-5xl">
              From designer label to{" "}
              <span className="italic text-accent">global fashion house.</span>
            </h2>

            <StaggerContainer className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                {
                  step: "01",
                  title: "DIGITAL COMMERCE",
                  points: [
                    "Direct-to-consumer flagship",
                    "International shipping",
                    "Bespoke concierge",
                  ],
                },
                {
                  step: "02",
                  title: "RETAIL",
                  points: [
                    "Selective boutiques",
                    "Luxury retailers",
                    "Curated pop-ups",
                  ],
                },
                {
                  step: "03",
                  title: "ASIA / CHINA",
                  points: [
                    "Strategic market entry",
                    "Local partnerships",
                    "Luxury distribution",
                  ],
                },
                {
                  step: "04",
                  title: "COLLABORATIONS",
                  points: [
                    "Designers & artists",
                    "Luxury houses",
                    "Cultural institutions",
                  ],
                },
                {
                  step: "05",
                  title: "WHOLESALE",
                  points: [
                    "Curated international stockists",
                    "Seasonal showroom appointments",
                  ],
                },
              ].map((pillar) => (
                <StaggerItem key={pillar.step}>
                  <div className="h-full rounded-lg border border-border bg-surface-elevated p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60">
                    <p className="font-serif text-3xl text-accent">
                      {pillar.step}
                    </p>
                    <h3 className="mt-2 text-xs font-semibold uppercase tracking-[0.18em]">
                      {pillar.title}
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                      {pillar.points.map((pt) => (
                        <li key={pt}>• {pt}</li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </EditorialReveal>

          <EditorialReveal className="grid grid-cols-1 gap-8 border-t border-border pt-12 md:grid-cols-3">
            <div>
              <h3 className="font-serif text-3xl font-light">Why Fadé.</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                A distinctive African creative voice with the potential to
                become a globally relevant luxury proposition.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-3xl font-light">Why Now.</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                African creativity is receiving unprecedented global attention.
                Consumers are increasingly seeking cultural authenticity,
                distinctive design and meaningful brand stories.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-3xl font-light">
                Fadé Exclusives.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                African luxury. Contemporary expression. Commercial opportunity.
              </p>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </div>
  );
}
