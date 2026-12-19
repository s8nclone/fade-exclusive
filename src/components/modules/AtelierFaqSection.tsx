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
    question: "Where is everything made?",
    answer:
      "In our Abuja atelier. Cut, embroidered and finished in-house, with no third-party vendors.",
  },
  {
    category: "Deposits & Payments",
    question: "How do deposits work?",
    answer:
      "Ready-to-wear: pay in full within 48 hours. Made-to-order: pay 50% by bank transfer to start. You get a receipt and timeline.",
  },
  {
    category: "Lead Times",
    question: "How long does it take?",
    answer:
      "Made-to-order: 10–14 working days. Fully bespoke: 2–3 weeks, with a mid-way fitting or video check.",
  },
  {
    category: "Measurements & Fit",
    question: "Can I order from abroad?",
    answer:
      "Yes. Send measurements online, or book a 15-minute WhatsApp walkthrough. Free fit tweaks for 14 days.",
  },
  {
    category: "Delivery",
    question: "Do you deliver worldwide?",
    answer:
      "Yes. Same or next day in Abuja, insured express across Nigeria, and DHL worldwide.",
  },
  {
    category: "Group Commissions",
    question: "Do you dress groups?",
    answer:
      "Yes. Weddings, ceremonies and galas: matched fabric, individual measurements, one delivery date.",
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
            <p className="text-[10px] font-semibold tracking-[0.01em] text-accent">
              {eyebrow}
            </p>
            <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-[-0.015em] text-foreground sm:text-5xl">
              {title} <span className="italic text-accent">{accentWord}</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Transparent answers on our Abuja, Nigeria Atelier craftsmanship,
              50% bespoke deposits, measurements, and worldwide dispatch.
            </p>

            <div className="border-t border-foreground pt-6 space-y-4">
              <p className="text-[10px] font-semibold tracking-[0.01em] text-accent">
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
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold tracking-[0.01em] text-primary-foreground transition-all duration-200 hover:bg-accent active:scale-[0.98]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Contact Concierge</span>
                </Link>
                <Link
                  href="/custom-fit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-xs font-semibold tracking-[0.01em] text-foreground transition-all duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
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
                        <span className="block text-[10px] font-semibold tracking-[0.01em] text-accent">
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
