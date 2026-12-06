"use client";

import * as React from "react";
import Link from "next/link";
import {
  Scissors,
  Sparkles,
  Users,
  ShieldCheck,
  Calendar,
  MapPin,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  EditorialReveal,
  StaggerContainer,
  StaggerItem,
  StickyDeckCard,
} from "@/components/motion/EditorialMotion";
import { GsapParallaxFrame } from "@/components/motion/GsapScrollEffects";
import { AtelierFabricCanvas } from "@/components/motion/AtelierFabricCanvas";
import { AfricanHeritageBackdrop } from "@/components/motion/AfricanHeritageBackdrop";
import { AtelierFaqSection } from "@/components/modules/AtelierFaqSection";

const ATELIER_SERVICES = [
  {
    number: "01",
    tag: "BESPOKE TAILORING",
    title: "Custom-Fit & Ceremonial Commissions",
    description:
      "Individually drafted patterns for landmark weddings, state ceremonies, and black-tie galas. Crafted from hand-loomed Aso-Oke, superfine merino wool, and raw silk with a structured 50% deposit milestone.",
    deliverables: [
      "Individual 14-point anatomical pattern drafting",
      "Curated textile & embroidery thread swatch consultation",
      "Mid-production basted fitting (in-person or live video)",
      "Complimentary 14-day post-delivery fit adjustments",
    ],
    ctaLabel: "Start Custom Commission",
    ctaHref: "/custom-fit",
    icon: Scissors,
    imageUrl:
      "/images/garments/agbada-royal-alabaster.jpg",
  },
  {
    number: "02",
    tag: "PRIVATE APPOINTMENTS",
    title: "Abuja Flagship Atelier Styling & Visits",
    description:
      "Experience our Abuja, Nigeria Flagship Atelier by private appointment. Walk through our fabric archive, inspect live hand-guided Zari embroidery, and be measured directly by our senior master tailor.",
    deliverables: [
      "Private 1-on-1 salon consultation in Abuja, Nigeria",
      "Direct access to unreleased seasonal archive weaves",
      "Full wardrobe architecture & Fila proportion pairing",
      "Dedicated client profile saved for effortless future orders",
    ],
    ctaLabel: "Book Atelier Visit",
    ctaHref: "/contact",
    icon: Calendar,
    imageUrl:
      "/images/garments/senator-obsidian-kaftan.jpg",
  },
  {
    number: "03",
    tag: "GROUP & ROYAL WARDROBES",
    title: "Groomsmen, Bridal Family & Executive Ensembles",
    description:
      "Structured multi-garment production for wedding parties, royal entourages, and cultural delegations—featuring custom-dyed batch-matched textiles and guaranteed synchronized delivery schedules.",
    deliverables: [
      "Batch-matched custom loom runs for 5 to 40+ guests",
      "Individualized measurement intake per party member",
      "Consolidated group invoicing & milestone tracking",
      "Coordinated nationwide or diaspora DHL dispatch",
    ],
    ctaLabel: "Request Group Quote",
    ctaHref: "/custom-fit",
    icon: Users,
    imageUrl:
      "/images/garments/fila-aso-oke-crown.jpg",
  },
  {
    number: "04",
    tag: "GARMENT CARE & PRESERVATION",
    title: "Atelier Alteration, Pressing & Heirloom Care",
    description:
      "Every Fadé Exclusives piece is built to become a generational heirloom. We provide specialist steam architecture, embroidery restoration, and tailored resizing exclusively for authentic Fadé garments.",
    deliverables: [
      "Complimentary fit refinement within 14 days of receipt",
      "Specialist Zari & Aso-Oke steam pressing and storage boxes",
      "Silhouette resizing for archived Fadé pieces",
      "Verified authenticity record linked to your order code",
    ],
    ctaLabel: "Contact Atelier Care",
    ctaHref: "/contact",
    icon: ShieldCheck,
    imageUrl:
      "/images/garments/modern-set-sand-tunic.jpg",
  },
];

const PRODUCTION_UNITS = [
  {
    code: "UNIT 01",
    name: "Heritage Textile & Loom Vault",
    detail:
      "Curated hand-loomed Aso-Oke, heavyweight cashmere-wool suiting, and architectural brocades sourced directly from master weavers—zero middlemen.",
  },
  {
    code: "UNIT 02",
    name: "Pattern Architecture & Cutting Floor",
    detail:
      "Every Agbada drape, Senator collar, and trouser break is hand-chalked and cut to millimeter precision inside our Abuja studio.",
  },
  {
    code: "UNIT 03",
    name: "Hand-Guided Zari Embroidery Room",
    detail:
      "Dedicated artisans execute geometric heritage motifs with metallic silk and tone-on-tone threads, taking up to 36 hours per ceremonial piece.",
  },
  {
    code: "UNIT 04",
    name: "Quality Inspection & Private Vault",
    detail:
      "Multi-point seam, drape, and steam inspection followed by signature garment-bag packaging and insured Abuja White-Glove or global DHL dispatch.",
  },
];

export function AtelierServicesShowcase() {
  return (
    <div className="space-y-0">
      {/* HERO SECTION WITH THREE.JS WOVEN CANVAS */}
      <section className="relative overflow-hidden bg-obsidian text-obsidian-foreground">
        <AtelierFabricCanvas intensity={0.24} />
        <AfricanHeritageBackdrop variant="rhythms-craft" tone="dark" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
          <EditorialReveal className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-lg border border-obsidian-foreground/20 bg-obsidian/80 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              <span>ATELIER SERVICES &amp; BESPOKE CAPABILITIES</span>
            </div>
            <h1 className="font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] sm:text-6xl lg:text-7xl">
              Beyond ready-to-wear:{" "}
              <span className="italic text-accent">bespoke</span> Abuja
              craftsmanship.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-obsidian-foreground/80 sm:text-lg">
              From single ceremonial commissions to full royal wedding parties
              and private Abuja Atelier visits, every service is executed
              100% in-house with complete traceability.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/custom-fit"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-accent px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              >
                <span>Commission Custom Fit</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-obsidian-foreground/30 px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-obsidian-foreground transition-all duration-200 hover:bg-obsidian-foreground hover:text-obsidian active:scale-[0.98]"
              >
                <MapPin className="h-4 w-4" />
                <span>Explore Our Atelier</span>
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION: OBSIDIAN -> BACKGROUND */}
      <div className="section-fade-obsidian-to-bg h-16 w-full" aria-hidden="true" />

      {/* 4 CORE SERVICES (CAPE FARMS SERVICES ARCHITECTURE + NEKO STICKY CARDS) */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <EditorialReveal className="max-w-2xl space-y-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
              HOW WE SERVE OUR CLIENTS
            </p>
            <h2 className="font-serif text-3xl font-light sm:text-5xl">
              Four pillars of <span className="italic text-accent">tailored</span>{" "}
              service.
            </h2>
          </EditorialReveal>

          <div className="mt-12 space-y-8">
            {ATELIER_SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <StickyDeckCard
                  key={service.number}
                  index={idx}
                  className="overflow-hidden p-6 sm:p-8 lg:p-10"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7 space-y-5">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-obsidian text-accent">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-accent">
                            {service.number} • {service.tag}
                          </p>
                          <h3 className="font-serif text-2xl font-normal text-foreground sm:text-3xl">
                            {service.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>

                      <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/90"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2">
                        <Link
                          href={service.ctaHref}
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-all duration-200 hover:bg-accent active:scale-[0.98]"
                        >
                          <span>{service.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <GsapParallaxFrame className="aspect-[4/3] w-full border border-border bg-surface">
                        <img
                          src={service.imageUrl}
                          alt={service.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </GsapParallaxFrame>
                    </div>
                  </div>
                </StickyDeckCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION: BACKGROUND -> SURFACE */}
      <div className="section-fade-bg-to-surface h-14 w-full" aria-hidden="true" />

      {/* OUR ATELIER PRODUCTION UNITS (INSPIRED BY CAPE FARMS "OUR FARMS" TRACEABILITY) */}
      <section className="relative overflow-hidden bg-surface py-16 sm:py-24">
        <AfricanHeritageBackdrop variant="nok-earth" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <EditorialReveal className="flex flex-wrap items-end justify-between gap-6 border-b border-border/70 pb-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
                100% IN-HOUSE • ZERO THIRD-PARTY AGGREGATION
              </p>
              <h2 className="font-serif text-3xl font-light sm:text-5xl">
                Inside our Abuja <span className="italic text-accent">Atelier</span>{" "}
                units.
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
              Every garment passes through four dedicated in-house craft units
              in Abuja, Nigeria.
            </p>
          </EditorialReveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTION_UNITS.map((unit) => (
              <StaggerItem key={unit.code}>
                <div className="flex h-full flex-col justify-between rounded-lg border border-border bg-surface-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60">
                  <div className="space-y-3">
                    <span className="inline-block rounded-lg bg-surface px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                      {unit.code}
                    </span>
                    <h3 className="font-serif text-xl font-normal text-foreground">
                      {unit.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {unit.detail}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION: SURFACE -> BACKGROUND */}
      <div className="section-fade-surface-to-bg h-14 w-full" aria-hidden="true" />

      {/* FAQ SECTION */}
      <AtelierFaqSection />
    </div>
  );
}
