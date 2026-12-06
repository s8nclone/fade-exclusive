"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Minus, MessageCircle, Mail, ArrowRight } from "lucide-react";
import { EditorialReveal, LUXURY_EASE } from "@/components/motion/EditorialMotion";
import { cn } from "@/lib/utils";

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export const DEFAULT_ATELIER_FAQS: FaqItem[] = [
  {
    category: "Atelier & Authenticity",
    question: "Where are Fadé Exclusives garments crafted, and do you use third-party vendors?",
    answer:
      "Every garment is cut, embroidered, and finished 100% in-house at our flagship Abuja, Nigeria Atelier (Abuja, Nigeria). We operate with zero third-party marketplace aggregation—giving you direct traceability from hand-loomed Aso-Oke textiles to final pressing.",
  },
  {
    category: "Deposits & Payments",
    question: "How does the 50% Made-to-Order deposit and manual bank transfer work?",
    answer:
      "Ready-to-wear pieces require full payment within 48 hours to hold your reserved stock. Made-to-Order and Custom-Fit commissions can be initiated with a 50% Atelier deposit via direct Nigerian bank transfer. Once confirmed, you receive a cryptographically signed digital receipt and production timeline.",
  },
  {
    category: "Lead Times",
    question: "How long does a Made-to-Order Agbada or Custom-Fit commission take?",
    answer:
      "Standard Made-to-Order pieces require 10–14 atelier working days depending on embroidery intricacy. Fully bespoke bridal, royal, or ceremonial commissions typically require 2–3 weeks, including a mid-production fitting or video silhouette check for international clients.",
  },
  {
    category: "Measurements & Fit",
    question: "Can I commission Custom Fit if I live outside Abuja or abroad?",
    answer:
      "Yes. You can submit your measurements directly through our Custom Fit page (in cm or inches) or schedule a 15-minute live WhatsApp measurement walkthrough with our head cutter. Every commission also includes complimentary fit adjustments within 14 days of delivery.",
  },
  {
    category: "Delivery",
    question: "Do you offer white-glove delivery across Nigeria and internationally?",
    answer:
      "We offer Abuja White-Glove Courier delivery (same or next day within FCT), insured nationwide express dispatch to Lagos, Port Harcourt, and major Nigerian cities, and DHL Express worldwide shipping to the UK, US, Europe, and across Africa.",
  },
  {
    category: "Group Commissions",
    question: "Can the Atelier dress groomsmen, wedding families, or executive groups?",
    answer:
      "Yes. Our Abuja Atelier accepts scheduled group commissions for weddings, chieftaincy ceremonies, and private galas—offering coordinated custom-dyed fabrics, individual measurements for every guest, and unified delivery dates.",
  },
];

export function AtelierFaqSection({
  items = DEFAULT_ATELIER_FAQS,
  title = "Before you",
  accentWord = "commission.",
  eyebrow = "ATELIER CONCIERGE & FAQ",
  className,
}: {
  items?: FaqItem[];
  title?: string;
  accentWord?: string;
  eyebrow?: string;
  className?: string;
}) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section className={cn("bg-background py-20 sm:py-24", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Editorial Header + Direct Concierge Card (Cape Farms / Sol pattern) */}
          <EditorialReveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
              {eyebrow}
            </p>
            <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-[-0.015em] text-foreground sm:text-5xl">
              {title} <span className="italic text-accent">{accentWord}</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Transparent answers on our Abuja, Nigeria Atelier craftsmanship,
              50% bespoke deposits, measurements, and worldwide dispatch.
            </p>

            <div className="rounded-lg border border-border bg-surface-elevated p-6 space-y-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
                DIRECT ATELIER CONCIERGE
              </p>
              <p className="font-serif text-xl text-foreground">
                Still have a specific sizing or event deadline question?
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Speak directly with our Abuja Atelier client advisors—no bots,
                no third-party brokers.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-all duration-200 hover:bg-accent active:scale-[0.98]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Contact Concierge</span>
                </Link>
                <Link
                  href="/custom-fit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-foreground transition-all duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Book Fitting</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </EditorialReveal>

          {/* Right Expandable Accordion List */}
          <div className="lg:col-span-7 space-y-3">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <EditorialReveal
                  key={item.question}
                  delay={idx * 0.04}
                  y={16}
                  className={cn(
                    "overflow-hidden rounded-lg border transition-colors duration-200",
                    isOpen
                      ? "border-accent/60 bg-surface-elevated"
                      : "border-border bg-surface-elevated/70 hover:border-foreground/30",
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div className="space-y-1">
                      {item.category && (
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                          {item.category}
                        </span>
                      )}
                      <span className="block font-serif text-xl font-normal leading-snug text-foreground">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200",
                        isOpen
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border bg-background text-foreground",
                      )}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border/60 px-6 pb-6 pt-4 text-sm leading-relaxed text-muted-foreground">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
