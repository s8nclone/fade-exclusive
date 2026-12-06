"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Scissors,
  Copy,
  Check,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { usePublicBanners } from "@/services/banners/banners.hooks";
import { useProductsInfinite } from "@/services/products/products.hooks";
import { useCollectionsInfinite } from "@/services/collections/collections.hooks";
import { usePublicPress } from "@/services/content/content.hooks";
import { useCartStore } from "@/stores/cart.store";
import { useUiStore } from "@/stores/ui.store";
import { BannerBar } from "@/components/modules/BannerBar";
import { ProductGrid } from "@/components/modules/ProductGrid";
import type { QuickAddPayload } from "@/components/molecules/ProductCard";
import { CollectionCard } from "@/components/molecules/CollectionCard";
import { PressCard } from "@/components/molecules/PressCard";
import { AtelierFaqSection } from "@/components/modules/AtelierFaqSection";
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

const HERITAGE_PROVERBS = [
  {
    quote: "Aṣọ tó bá yẹ ọba, ọwọ́ ọ̀jọ̀gbọ́n ló ń rán an.",
    translation: "A robe worthy of royalty is tailored by master hands.",
    origin: "YORÙBÁ ATELIER ETHOS",
  },
  {
    quote: "True luxury never shouts; it is recognized in the weight of the weave.",
    translation: "Hand-loomed Aso-Oke & superfine wool from our Abuja studio.",
    origin: "ABUJA, NIGERIA",
  },
  {
    quote: "Crafted for generations, proportioned for the contemporary world.",
    translation: "Zero third-party vendors — 100% Fadé Exclusives in-house.",
    origin: "FADÉ 2026 SIGNATURE",
  },
];

const COMMISSION_STEPS = [
  {
    step: "0 · 1",
    title: "Select or Submit Fit",
    detail:
      "Choose a 2026 Ready-to-Wear piece or submit your bespoke measurements and event details through our Custom Fit studio.",
  },
  {
    step: "0 · 2",
    title: "50% Atelier Deposit",
    detail:
      "Reserve stock for 48 hours or initiate Made-to-Order production with a 50% direct bank transfer and instant order code.",
  },
  {
    step: "0 · 3",
    title: "Hand-Looming & Fittings",
    detail:
      "Our Abuja master cutters chalk, embroider, and finish your silhouette with milestone updates and mid-production checks.",
  },
  {
    step: "0 · 4",
    title: "White-Glove Dispatch",
    detail:
      "Delivered via Abuja White-Glove Courier or insured global DHL Express, backed by complimentary 14-day fit adjustments.",
  },
];

const MARQUEE_PILLARS = [
  "ABUJA, NIGERIA ATELIER",
  "HAND-LOOMED ASO-OKE",
  "50% BESPOKE DEPOSIT",
  "ARCHITECTURAL AGBADAS",
  "ZARI HAND EMBROIDERY",
  "ZERO THIRD-PARTY VENDORS",
  "WORLDWIDE DHL DISPATCH",
];

export function HomeContainer() {
  const { data: banners = [] } = usePublicBanners();
  const {
    data: productsData,
    isLoading: productsLoading,
    isError: productsError,
  } = useProductsInfinite({
    limit: 6,
  });
  const { data: collectionsData } = useCollectionsInfinite({ limit: 3 });
  const { data: pressItems = [] } = usePublicPress();

  const heroBanner = banners.find((b) => b.type === "hero_banner");
  const promoStrip = banners.find((b) => b.type === "promo_strip");
  const featuredProducts = productsData?.pages.flatMap((p) => p.items) ?? [];
  const collections = collectionsData?.pages.flatMap((p) => p.items) ?? [];

  const addItem = useCartStore((s) => s.addItem);
  const favoriteProductIds = useCartStore((s) => s.favoriteProductIds);
  const toggleFavorite = useCartStore((s) => s.toggleFavorite);
  const setCartDrawerOpen = useUiStore((s) => s.setCartDrawerOpen);

  const [proverbIndex, setProverbIndex] = React.useState(0);
  const [activeStepIndex, setActiveStepIndex] = React.useState(0);
  const [copiedCode, setCopiedCode] = React.useState(false);
  const lookbookTrackRef = React.useRef<HTMLDivElement | null>(null);

  const scrollLookbooks = (direction: "prev" | "next") => {
    const el = lookbookTrackRef.current;
    if (!el) return;
    const step = Math.min(540, Math.round(el.clientWidth * 0.8));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setProverbIndex((prev) => (prev + 1) % HERITAGE_PROVERBS.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyPrivilegeCode = () => {
    navigator.clipboard?.writeText("FADE10").catch(() => undefined);
    setCopiedCode(true);
    toast.success("Privilege code FADE10 copied — apply at checkout for 10% off.");
    window.setTimeout(() => setCopiedCode(false), 2200);
  };

  const handleQuickAdd = (payload: QuickAddPayload) => {
    addItem({
      variantId: payload.variantId,
      productId: payload.productId,
      qty: 1,
      productNameHint: payload.productName,
      productSlugHint: payload.productSlug,
      variantLabelHint: payload.variantLabel,
      imageUrlHint: payload.imageUrl,
    });
    toast.success(
      `Added ${payload.productName} (${payload.variantLabel}) to your shopping bag.`,
    );
    setCartDrawerOpen(true);
  };

  const handleToggleFavorite = (productId: string, productName: string) => {
    const added = toggleFavorite(productId);
    toast.success(
      added
        ? `Saved ${productName} to your Atelier favorites.`
        : `Removed ${productName} from favorites.`,
    );
  };

  const activeProverb = HERITAGE_PROVERBS[proverbIndex] ?? HERITAGE_PROVERBS[0]!;

  return (
    <div className="space-y-0">
      {/* EDITORIAL HERO SECTION WITH THREE.JS WOVEN SILK + BENIN & ROYAL BEAD HERITAGE */}
      <section className="relative overflow-hidden bg-obsidian text-obsidian-foreground">
        <AtelierFabricCanvas intensity={0.26} />
        <AfricanHeritageBackdrop variant="royal-benin" tone="dark" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: LUXURY_EASE }}
                className="inline-flex items-center gap-2 rounded-lg border border-obsidian-foreground/20 bg-obsidian/70 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent"
              >
                <Sparkles className="h-3 w-3" />
                <span>BRAND &amp; GROWTH PORTFOLIO 2026</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08, ease: LUXURY_EASE }}
                className="font-serif text-4xl font-light leading-[1.04] tracking-[-0.015em] sm:text-6xl lg:text-7xl"
              >
                {heroBanner?.title ? (
                  heroBanner.title
                ) : (
                  <>
                    African luxury,{" "}
                    <span className="italic text-accent">thoughtfully</span>{" "}
                    tailored in Abuja.
                  </>
                )}
              </motion.h1>

              {/* Rotating Cultural Heritage Proverb (inspired by usefarmx.com) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.16, ease: LUXURY_EASE }}
                className="min-h-[76px] max-w-xl"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={proverbIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: LUXURY_EASE }}
                    className="space-y-1"
                  >
                    <p className="font-serif text-xl italic leading-relaxed text-obsidian-foreground/90 sm:text-2xl">
                      “{activeProverb.quote}”
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-accent/90">
                      — {activeProverb.origin}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.24, ease: LUXURY_EASE }}
                className="flex flex-wrap gap-3.5 pt-2"
              >
                <Link
                  href={heroBanner?.ctaUrl || "/shop"}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                >
                  <span>{heroBanner?.ctaLabel || "Explore 2026 Pieces"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/custom-fit"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg border border-obsidian-foreground/35 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian-foreground transition-all duration-200 hover:bg-obsidian-foreground hover:text-obsidian active:scale-[0.98]"
                >
                  Commission Custom Fit
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.34, ease: LUXURY_EASE }}
                className="grid grid-cols-3 gap-4 border-t border-obsidian-foreground/15 pt-8 text-xs"
              >
                <div>
                  <p className="font-serif text-2xl text-accent">01</p>
                  <p className="mt-1 font-semibold uppercase tracking-[0.16em]">
                    The Agbada
                  </p>
                  <p className="mt-0.5 text-obsidian-foreground/70">
                    Hand-loomed Aso-Oke &amp; Zari
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-accent">02</p>
                  <p className="mt-1 font-semibold uppercase tracking-[0.16em]">
                    The Modern Set
                  </p>
                  <p className="mt-0.5 text-obsidian-foreground/70">
                    Architectural Senator Sets
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-accent">03</p>
                  <p className="mt-1 font-semibold uppercase tracking-[0.16em]">
                    The Fila
                  </p>
                  <p className="mt-0.5 text-obsidian-foreground/70">
                    Sculpted Yorùbá Crowns
                  </p>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.16, ease: LUXURY_EASE }}
              className="lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-lg border border-obsidian-foreground/20 bg-surface shadow-2xl">
                <GsapParallaxFrame className="aspect-[4/5] w-full">
                  <img
                    src="/images/garments/agbada-royal-alabaster.jpg"
                    alt="Fadé Exclusives Royal Alabaster & Gold Hand-Woven Agbada"
                    className="h-full w-full object-cover"
                  />
                </GsapParallaxFrame>
                <div className="absolute inset-x-0 bottom-0 border-t border-obsidian-foreground/15 bg-obsidian/92 p-5 backdrop-blur-sm">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
                    ATELIER SIGNATURE PIECE
                  </p>
                  <p className="mt-1 font-serif text-lg text-obsidian-foreground">
                    The Royal Alabaster &amp; Gold Agbada
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION: OBSIDIAN -> WARM ALABASTER */}
      <div className="section-fade-obsidian-to-bg h-16 w-full" aria-hidden="true" />

      {/* NEKO HEALTH-INSPIRED 3-COLUMN HAIRLINE METRICS STRIP */}
      <section className="bg-background py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <EditorialReveal className="grid grid-cols-1 divide-y divide-border/70 rounded-lg border border-border/70 bg-surface-elevated sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-6 py-5 text-center">
              <p className="font-serif text-2xl font-normal text-foreground">
                Abuja, Nigeria
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                100% In-House Flagship Atelier
              </p>
            </div>
            <div className="px-6 py-5 text-center">
              <p className="font-serif text-2xl font-normal text-foreground">
                50% Deposit
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Made-to-Order &amp; Bespoke Commissions
              </p>
            </div>
            <div className="px-6 py-5 text-center">
              <p className="font-serif text-2xl font-normal text-foreground">
                48-Hour Hold
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Verified Transfer &amp; Signed Receipts
              </p>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* DYNAMIC PROMO STRIP BANNER (IF ACTIVE) */}
      {promoStrip && <BannerBar banner={promoStrip} />}

      {/* GSAP INFINITE CRAFTSMANSHIP MARQUEE */}
      <div className="border-y border-border/60 bg-surface py-3.5">
        <GsapMarquee
          items={MARQUEE_PILLARS}
          speed={30}
          itemClassName="text-[11px] font-semibold uppercase tracking-[0.26em] text-foreground/80"
        />
      </div>

      {/* FEATURED 2026 PIECES */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <EditorialReveal className="flex flex-wrap items-end justify-between gap-4 border-b border-border/70 pb-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
                CURATED READY-TO-WEAR &amp; MADE-TO-ORDER
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light sm:text-5xl">
                2026 <span className="italic text-accent">Signature</span> Pieces
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-border bg-surface-elevated px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition-all duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
            >
              <span>View Full Collection</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </EditorialReveal>

          <div className="mt-10">
            <ProductGrid
              items={featuredProducts}
              isLoading={productsLoading}
              isError={productsError}
              favoriteProductIds={favoriteProductIds}
              onToggleFavorite={handleToggleFavorite}
              onQuickAdd={handleQuickAdd}
            />
          </div>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION: BACKGROUND -> WARM STONE SURFACE */}
      <div className="section-fade-bg-to-surface h-14 w-full" aria-hidden="true" />

      {/* AIRFORM-INSPIRED WORD-BY-WORD SCROLL MANIFESTO + NOK & CALABASH HERITAGE */}
      <section className="relative overflow-hidden bg-surface py-20 sm:py-28">
        <AfricanHeritageBackdrop variant="nok-earth" tone="light" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-8">
          <EditorialReveal className="mb-6 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
            <MapPin className="h-3.5 w-3.5" />
            <span>THE ATELIER MANIFESTO • ZERO THIRD-PARTY AGGREGATION</span>
          </EditorialReveal>
          <ScrollWordReveal
            text="African fashion does not need to imitate global luxury to belong to it. Every Agbada, Senator set, and Fila is cut, embroidered, and pressed in-house at our Abuja, Nigeria Atelier—turning heritage craft into modern architecture."
            accentWords={["luxury", "Abuja,", "Abuja", "architecture."]}
          />
          <EditorialReveal delay={0.12} className="mt-10 flex flex-wrap gap-3.5">
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-all duration-200 hover:bg-accent active:scale-[0.98]"
            >
              <span>Explore Atelier Services</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface-elevated px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition-all duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
            >
              <span>Read Brand Portfolio</span>
            </Link>
          </EditorialReveal>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION: SURFACE -> BACKGROUND */}
      <div className="section-fade-surface-to-bg h-14 w-full" aria-hidden="true" />

      {/* USEFARMX-INSPIRED INTERACTIVE 4-STEP COMMISSIONING PROCESS + TALKING DRUM & MASK HERITAGE */}
      <section className="relative overflow-hidden bg-background py-16 sm:py-24">
        <AfricanHeritageBackdrop variant="rhythms-craft" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <EditorialReveal className="lg:col-span-5 space-y-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
                HOW COMMISSIONING WORKS
              </p>
              <h2 className="font-serif text-3xl font-light leading-[1.08] sm:text-5xl">
                From Abuja loom to{" "}
                <span className="italic text-accent">your wardrobe.</span>
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Clear milestones, transparent manual bank transfers, and
                dedicated Atelier guidance at every stage.
              </p>

              {/* Click-to-copy Privilege Strip (UseFarmX pattern) */}
              <div className="rounded-lg border border-border bg-surface-elevated p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
                    FIRST COMMISSION PRIVILEGE
                  </span>
                  <span className="text-xs font-semibold text-foreground">
                    10% Off Ready-to-Wear
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPrivilegeCode}
                  className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-dashed border-accent/60 bg-background px-4 py-3 text-left transition-colors hover:border-accent"
                >
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Click to copy code
                    </span>
                    <span className="font-mono text-sm font-bold tracking-[0.18em] text-foreground">
                      FADE10
                    </span>
                  </div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    {copiedCode ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </span>
                </button>
              </div>
            </EditorialReveal>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {COMMISSION_STEPS.map((item, idx) => {
                const isActive = activeStepIndex === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={cn(
                      "flex flex-col justify-between rounded-lg border p-6 text-left transition-all duration-300 cursor-pointer",
                      isActive
                        ? "border-accent bg-obsidian text-obsidian-foreground shadow-md"
                        : "border-border bg-surface-elevated text-foreground hover:border-accent/50",
                    )}
                  >
                    <div>
                      <span
                        className={cn(
                          "inline-block rounded-lg px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em]",
                          isActive
                            ? "bg-accent text-accent-foreground"
                            : "bg-surface text-accent",
                        )}
                      >
                        {item.step}
                      </span>
                      <h3 className="mt-4 font-serif text-2xl font-normal">
                        {item.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-2 text-xs leading-relaxed",
                          isActive
                            ? "text-obsidian-foreground/80"
                            : "text-muted-foreground",
                        )}
                      >
                        {item.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION: BACKGROUND -> SURFACE */}
      <div className="section-fade-bg-to-surface h-14 w-full" aria-hidden="true" />

      {/* BRAND PILLARS BAND */}
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <StaggerItem>
              <div className="h-full rounded-lg border border-border bg-surface-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60">
                <Sparkles className="h-5 w-5 text-accent" />
                <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.2em]">
                  African Heritage Luxury
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Hand-loomed Aso-Oke, superfine merino wool, and architectural
                  tailoring crafted in our Abuja Flagship Atelier.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-lg border border-border bg-surface-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60">
                <Scissors className="h-5 w-5 text-accent" />
                <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.2em]">
                  Made-to-Order &amp; Bespoke Deposits
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Commission Made-to-Order garments with a 50% Atelier deposit
                  and dedicated production milestones.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-lg border border-border bg-surface-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60">
                <ShieldCheck className="h-5 w-5 text-accent" />
                <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.2em]">
                  Direct Transfer &amp; Verified Receipts
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Instant order reference codes, 48-hour stock reservation, and
                  cryptographically signed receipts via WhatsApp &amp; Email.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION: SURFACE -> BACKGROUND */}
      <div className="section-fade-surface-to-bg h-14 w-full" aria-hidden="true" />

      {/* LOOKBOOKS / COLLECTIONS — SMOOTH HORIZONTAL EDITORIAL SCROLL */}
      {collections.length > 0 && (
        <section className="relative overflow-hidden bg-background py-16 sm:py-24">
          <AfricanHeritageBackdrop variant="ancestral-gallery" tone="light" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
            <EditorialReveal className="flex flex-wrap items-end justify-between gap-4 border-b border-border/70 pb-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
                  SEASONAL ARCHIVES • HORIZONTAL REEL
                </p>
                <h2 className="mt-2 font-serif text-3xl font-light sm:text-5xl">
                  Editorial <span className="italic text-accent">Lookbooks</span>
                </h2>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollLookbooks("prev")}
                  aria-label="Scroll lookbooks left"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface-elevated text-foreground transition-all duration-200 hover:border-accent hover:text-accent active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollLookbooks("next")}
                  aria-label="Scroll lookbooks right"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface-elevated text-foreground transition-all duration-200 hover:border-accent hover:text-accent active:scale-95"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/collections"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-border bg-surface-elevated px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition-all duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
                >
                  <span>All Lookbooks</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </EditorialReveal>

            <div
              ref={lookbookTrackRef}
              className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-luxury"
            >
              {collections.map((col, idx) => (
                <motion.div
                  key={col.id}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: Math.min(idx * 0.08, 0.24),
                    ease: LUXURY_EASE,
                  }}
                  className="w-[86vw] shrink-0 snap-start sm:w-[460px] lg:w-[520px]"
                >
                  <CollectionCard {...col} className="h-full" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SOFT TONAL TRANSITION: BACKGROUND -> SURFACE */}
      <div className="section-fade-bg-to-surface h-14 w-full" aria-hidden="true" />

      {/* PRESS & RECOGNITION */}
      {pressItems.length > 0 && (
        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <EditorialReveal className="flex flex-wrap items-end justify-between gap-4 border-b border-border/70 pb-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
                  CULTURAL IMPACT
                </p>
                <h2 className="mt-2 font-serif text-3xl font-light sm:text-4xl">
                  In The <span className="italic text-accent">Press</span>
                </h2>
              </div>
              <Link
                href="/press"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-border bg-surface-elevated px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition-all duration-200 hover:border-accent hover:text-accent"
              >
                View Press Archive
              </Link>
            </EditorialReveal>

            <StaggerContainer className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {pressItems.slice(0, 3).map((item) => (
                <StaggerItem key={item.id}>
                  <PressCard {...item} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* SOFT TONAL TRANSITION: SURFACE -> BACKGROUND */}
      <div className="section-fade-surface-to-bg h-14 w-full" aria-hidden="true" />

      {/* CAPE FARMS & SOL INSPIRED FAQ SECTION */}
      <AtelierFaqSection />

      {/* SOFT TONAL TRANSITION: BACKGROUND -> OBSIDIAN FOOTER */}
      <div className="section-fade-bg-to-obsidian h-16 w-full" aria-hidden="true" />
    </div>
  );
}
