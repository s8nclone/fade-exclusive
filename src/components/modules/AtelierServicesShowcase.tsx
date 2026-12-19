"use client";

import Link from "next/link";
import { AtelierFaqSection } from "@/components/modules/AtelierFaqSection";

const ATELIER_SERVICES = [
  {
    number: "01",
    tag: "BESPOKE TAILORING",
    title: "Custom-Fit & Ceremonial Commissions",
    description:
      "Patterns drawn for you. Weddings, ceremonies, galas.",
    deliverables: [
      "14-point pattern drafting",
      "Fabric and thread swatches",
      "Mid-way fitting, in person or video",
      "Free fit tweaks for 14 days",
    ],
    ctaLabel: "Start Custom Commission",
    ctaHref: "/custom-fit",
    imageUrl: "/images/cutouts/agbada-royal-alabaster.webp",
  },
  {
    number: "02",
    tag: "PRIVATE APPOINTMENTS",
    title: "Abuja Flagship Atelier Styling & Visits",
    description:
      "Visit the Abuja atelier. See the fabrics. Get measured.",
    deliverables: [
      "Private one-to-one visit",
      "First look at new weaves",
      "Full outfit and fila pairing",
      "Your sizes saved for next time",
    ],
    ctaLabel: "Book Atelier Visit",
    ctaHref: "/contact",
    imageUrl: "/images/cutouts/senator-obsidian-kaftan.webp",
  },
  {
    number: "03",
    tag: "GROUP & ROYAL WARDROBES",
    title: "Groomsmen, Bridal Family & Executive Ensembles",
    description:
      "Matching outfits for wedding parties and delegations.",
    deliverables: [
      "Matched fabric for 5 to 40+ people",
      "Measurements for each person",
      "One invoice, one tracker",
      "Delivery timed together",
    ],
    ctaLabel: "Request Group Quote",
    ctaHref: "/custom-fit",
    imageUrl: "/images/cutouts/agbada-sovereign-ochre.webp",
  },
  {
    number: "04",
    tag: "GARMENT CARE & PRESERVATION",
    title: "Atelier Alteration, Pressing & Heirloom Care",
    description:
      "Pressing, repairs and resizing for your Fadé pieces.",
    deliverables: [
      "Free fit tweaks for 14 days",
      "Steam pressing and storage boxes",
      "Resizing for older pieces",
      "Authenticity record with your order",
    ],
    ctaLabel: "Contact Atelier Care",
    ctaHref: "/contact",
    imageUrl: "/images/cutouts/modern-set-sand-tunic.webp",
  },
];

const PRODUCTION_UNITS = [
  {
    code: "UNIT 01",
    name: "Heritage Textile & Loom Vault",
    detail:
      "Aso-Oke and fine suiting, bought direct from weavers.",
  },
  {
    code: "UNIT 02",
    name: "Pattern Architecture & Cutting Floor",
    detail:
      "Every piece is chalked and cut by hand.",
  },
  {
    code: "UNIT 03",
    name: "Hand-Guided Zari Embroidery Room",
    detail:
      "Up to 36 hours of hand embroidery per piece.",
  },
  {
    code: "UNIT 04",
    name: "Quality Inspection & Private Vault",
    detail:
      "Final checks, then insured delivery.",
  },
];

export function AtelierServicesShowcase() {
  return (
    <div>
      <section className="relative">
        <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-10 sm:px-10 sm:pb-24 sm:pt-28">
          <p className="text-sm text-muted-foreground">Atelier services</p>
          <h1 className="mt-4 max-w-[16ch] text-[2.75rem] font-normal leading-[0.98] tracking-[-0.035em] sm:text-8xl">
            Beyond ready-to-wear.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
            One commission or a whole wedding party. All made in-house.
          </p>
          <dl className="mt-10 grid max-w-2xl grid-cols-3 border-t border-border">
            {[
              ["14–21", "days to deliver"],
              ["50%", "deposit to begin"],
              ["100%", "made in-house"],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-border py-4 pr-3 sm:py-5">
                <dt className="text-2xl font-normal tracking-[-0.03em] sm:text-4xl">{k}</dt>
                <dd className="mt-1 text-[11px] leading-snug text-muted-foreground sm:text-xs">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="cta-row mt-10">
            <Link href="/custom-fit" className="cta cta-solid">Commission a custom fit</Link>
            <Link href="/about" className="cta">About the atelier</Link>
          </div>
        </div>
      </section>

      {ATELIER_SERVICES.map((service, idx) => (
        <section key={service.number} className={idx % 2 === 0 ? "bg-surface" : "bg-background"}>
          <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-0 px-5 sm:px-10 lg:grid-cols-12 lg:gap-10">
            <span aria-hidden="true" className="pointer-events-none absolute right-3 top-2 select-none text-[42vw] font-normal leading-none tracking-[-0.06em] text-foreground/[0.05] lg:hidden">{service.number}</span>
            <div className={`order-2 pb-14 pt-8 sm:py-24 lg:col-span-7 ${idx % 2 === 0 ? "lg:order-1" : "lg:order-2 lg:pl-12"}`} data-reveal>
              <span className="tabular text-sm text-accent">{service.number}</span>
              <h2 className="mt-3 max-w-[18ch] text-3xl font-normal leading-[1.05] tracking-[-0.03em] sm:text-5xl">
                {service.title}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <ul className="mt-8 max-w-xl border-t border-border">
                {service.deliverables.map((item) => (
                  <li key={item} className="border-b border-border py-3 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
              <Link href={service.ctaHref} className="cta mt-8">{service.ctaLabel}</Link>
            </div>
            <div className={`relative order-1 flex h-[54vh] items-end justify-center overflow-hidden pt-10 lg:col-span-5 lg:h-[78vh] ${idx % 2 === 0 ? "lg:order-2" : "lg:order-1"}`}>
              <img
                src={service.imageUrl}
                alt=""
                loading="lazy"
                data-parallax="0.08"
                className="max-h-[92%] w-auto object-contain"
              />
            </div>
          </div>
        </section>
      ))}

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <h2 className="max-w-[16ch] text-4xl font-normal leading-[1.02] tracking-[-0.03em] sm:text-6xl" data-reveal>
            Inside the atelier
          </h2>
          <div className="mt-14 grid grid-cols-1 border-t border-border md:grid-cols-2">
            {PRODUCTION_UNITS.map((u) => (
              <div key={u.code} data-reveal className="border-b border-border py-8 md:pr-12">
                <p className="tabular text-sm text-accent">{u.code}</p>
                <h3 className="mt-2 text-xl font-normal tracking-[-0.01em]">{u.name}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{u.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AtelierFaqSection />
    </div>
  );
}
