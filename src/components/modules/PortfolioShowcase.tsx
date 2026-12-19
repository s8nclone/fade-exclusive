"use client";

import Link from "next/link";
import { ScrollWordReveal } from "@/components/motion/EditorialMotion";
import { GsapMarquee } from "@/components/motion/GsapScrollEffects";

const MARQUEE = [
  "Fashion · Culture · Impact",
  "Abuja, Nigeria atelier",
  "African luxury, contemporary expression",
  "100% in-house production",
  "Heritage craft, modern architecture",
];

const PILLARS = [
  ["Creative philosophy", "Clothing as culture and storytelling."],
  ["Design language", "Bold shapes. Rich textures. Tradition, made modern."],
  ["Distinctiveness", "Rooted in Africa. Made for the world."],
] as const;

const CRAFT = [
  ["Atelier", "Skilled tailors, modern machines."],
  ["Pattern cutting", "Precise cuts. Clean fit."],
  ["Fabrics", "Premium fabrics, chosen with care."],
  ["Design", "New seasons, shaped by client feedback."],
  ["Finishing", "Inspected and pressed, piece by piece."],
  ["Packaging", "Gift-ready boxes."],
  ["Studio", "Our Abuja studio. Design, fittings, small batches."],
  ["Quality control", "Checked at every stage."],
] as const;

const ROADMAP = [
  ["01", "Digital commerce", "Online flagship, global shipping."],
  ["02", "Retail", "Boutiques and pop-ups."],
  ["03", "Asia", "New markets, local partners."],
  ["04", "Collaborations", "Artists, designers, institutions."],
  ["05", "Wholesale", "Selected stockists worldwide."],
] as const;

export function PortfolioShowcase({ className }: { className?: string }) {
  return (
    <div className={className}>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-6 px-5 pt-8 sm:px-10 sm:pt-24 lg:grid-cols-12">
          <div className="pb-8 lg:col-span-7 lg:pb-24">
            <p className="text-sm text-muted-foreground">The house</p>
            <h1 className="mt-4 text-6xl font-normal leading-[0.95] tracking-[-0.04em] sm:text-9xl">
              Fadé
            </h1>
            <p className="mt-8 max-w-md text-xl leading-snug tracking-[-0.01em] sm:text-2xl">
              African luxury. Contemporary expression. Made by hand in Abuja.
            </p>
            <div className="cta-row mt-10">
              <Link href="/shop" className="cta cta-solid">Shop the collection</Link>
              <Link href="/custom-fit" className="cta">Commission a custom fit</Link>
            </div>
          </div>
          <div className="relative flex h-[64vh] items-end justify-center lg:col-span-5 lg:h-[82vh]">
            <span aria-hidden="true" className="absolute bottom-[6%] left-1/2 aspect-square w-[96%] -translate-x-1/2 rounded-full bg-surface" />
            <img
              src="/images/cutouts/senator-obsidian-kaftan.webp"
              alt="Model in a black chevron-seamed kaftan"
              data-parallax="0.06"
              className="relative max-h-full w-auto object-contain"
            />
          </div>
        </div>
      </section>

      <div className="border-y border-border py-4">
        <GsapMarquee items={MARQUEE} speed={30} itemClassName="text-[11px] font-medium uppercase tracking-[0.22em]" />
      </div>

      <section className="bg-surface">
        <div className="mx-auto max-w-[1100px] px-5 py-24 sm:px-10 sm:py-36">
          <ScrollWordReveal
            text="African luxury needs no imitation. We turn African culture into modern clothes."
            accentWords={["African", "luxury"]}
          />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <h2 className="max-w-[14ch] text-4xl font-normal leading-[1.02] tracking-[-0.03em] sm:text-6xl" data-reveal>
            The designer&apos;s point of view
          </h2>
          <div className="mt-14 grid grid-cols-1 border-t border-border md:grid-cols-3">
            {PILLARS.map(([t, d]) => (
              <div key={t} data-reveal className="border-b border-border py-8 md:border-b-0 md:pr-10">
                <h3 className="text-lg font-normal tracking-[-0.01em]">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <h2 className="max-w-[14ch] text-4xl font-normal leading-[1.02] tracking-[-0.03em] sm:text-6xl" data-reveal>
            Built for quality
          </h2>
          <p className="mt-5 max-w-lg text-base text-muted-foreground" data-reveal>
            Traditional craft. Modern systems.
          </p>
          <div className="mt-14 grid grid-cols-1 border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {CRAFT.map(([t, d]) => (
              <div key={t} data-reveal className="border-b border-border py-7 sm:pr-8">
                <h3 className="text-base font-medium">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <h2 className="max-w-[16ch] text-4xl font-normal leading-[1.02] tracking-[-0.03em] sm:text-6xl" data-reveal>
            From designer label to global house
          </h2>
          <ol className="mt-14 border-t border-border">
            {ROADMAP.map(([n, t, d]) => (
              <li key={n} data-reveal className="grid grid-cols-12 gap-4 border-b border-border py-6">
                <span className="tabular col-span-2 text-sm text-accent sm:col-span-1">{n}</span>
                <h3 className="col-span-10 text-xl font-normal tracking-[-0.01em] sm:col-span-4">{t}</h3>
                <p className="col-span-12 text-sm text-muted-foreground sm:col-span-7 sm:col-start-6">{d}</p>
              </li>
            ))}
          </ol>
          <Link href="/contact" className="cta mt-12">Talk to the atelier</Link>
        </div>
      </section>
    </div>
  );
}
