"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles, Layers, Scissors } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  useCollectionDetail,
  useCollectionsInfinite,
} from "@/services/collections/collections.hooks";
import type { ProductCardDTO } from "@/services/products/products.types";
import { useCartStore } from "@/stores/cart.store";
import { useUiStore } from "@/stores/ui.store";
import { ProductGrid } from "@/components/modules/ProductGrid";
import type { QuickAddPayload } from "@/components/molecules/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/atoms/ErrorState";
import { AtelierFaqSection } from "@/components/modules/AtelierFaqSection";
import {
  EditorialReveal,
  LUXURY_EASE,
  StaggerContainer,
  StaggerItem,
  StickyDeckCard,
} from "@/components/motion/EditorialMotion";
import {
  GsapMarquee,
  GsapParallaxFrame,
} from "@/components/motion/GsapScrollEffects";
import { AtelierFabricCanvas } from "@/components/motion/AtelierFabricCanvas";
import { AfricanHeritageBackdrop } from "@/components/motion/AfricanHeritageBackdrop";

const ARCHIVE_MARQUEE = [
  "SEASONAL EDITORIAL LOOKBOOKS",
  "ABUJA, NIGERIA ATELIER",
  "HAND-LOOMED ASO-OKE",
  "CEREMONIAL AGBADA ARCHIVE",
  "CONTEMPORARY SENATOR SILHOUETTES",
  "SCULPTED FILA CROWNS",
];

export function CollectionsListContainer() {
  const { data, isLoading } = useCollectionsInfinite({ limit: 12 });
  const collections = data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <div className="space-y-0">
      {/* LIVELY OBSIDIAN HERO WITH THREE.JS CANVAS (SERVICES / OUR FARMS ARCHITECTURE) */}
      <section className="relative overflow-hidden bg-obsidian text-obsidian-foreground">
        <AtelierFabricCanvas intensity={0.26} />
        <AfricanHeritageBackdrop variant="ancestral-gallery" tone="dark" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, ease: LUXURY_EASE }}
            className="max-w-3xl space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-lg border border-obsidian-foreground/20 bg-obsidian/75 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              <span>EDITORIAL ARCHIVES • ABUJA, NIGERIA</span>
            </div>
            <h1 className="font-serif text-4xl font-light leading-[1.05] tracking-[-0.015em] sm:text-6xl lg:text-7xl">
              Seasonal <span className="italic text-accent">Lookbooks</span> &amp;
              Living Archives.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-obsidian-foreground/80 sm:text-lg">
              Each seasonal capsule is an architectural study in African heritage
              tailoring—hand-loomed Aso-Oke, metallic Zari embroidery, and modern
              ceremonial proportion crafted in Abuja, Nigeria.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href="/shop"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-accent px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              >
                <span>Shop All Pieces</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/custom-fit"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-obsidian-foreground/35 px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-obsidian-foreground transition-all duration-200 hover:bg-obsidian-foreground hover:text-obsidian active:scale-[0.98]"
              >
                <Scissors className="h-4 w-4" />
                <span>Commission Custom Fit</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION */}
      <div className="section-fade-obsidian-to-bg h-14 w-full" aria-hidden="true" />

      {/* GSAP INFINITE ARCHIVE MARQUEE */}
      <div className="border-y border-border/60 bg-surface py-3.5">
        <GsapMarquee
          items={ARCHIVE_MARQUEE}
          speed={28}
          itemClassName="text-[11px] font-semibold uppercase tracking-[0.26em] text-foreground/80"
        />
      </div>

      {/* STICKY EDITORIAL LOOKBOOK DECK (INSPIRED BY SERVICES / OUR FARMS LAYOUT) */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <EditorialReveal className="flex flex-wrap items-end justify-between gap-6 border-b border-border/70 pb-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
                CURATED CAPSULE CHAPTERS
              </p>
              <h2 className="font-serif text-3xl font-light sm:text-5xl">
                Explore each <span className="italic text-accent">edition</span>{" "}
                in motion.
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
              Every lookbook pairs studio photography with direct access to the
              exact Agbada, Senator set, or Fila featured in the frame.
            </p>
          </EditorialReveal>

          {isLoading ? (
            <div className="mt-10 space-y-6">
              <Skeleton className="h-80 w-full rounded-lg" />
              <Skeleton className="h-80 w-full rounded-lg" />
            </div>
          ) : (
            <div className="mt-12 space-y-8">
              {collections.map((col, idx) => (
                <StickyDeckCard
                  key={col.id}
                  index={idx}
                  className="overflow-hidden p-6 sm:p-8 lg:p-10"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                    <div
                      className={
                        idx % 2 === 1
                          ? "lg:col-span-6 lg:order-2 space-y-5"
                          : "lg:col-span-6 space-y-5"
                      }
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-obsidian text-accent">
                          <Layers className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-accent">
                            CHAPTER 0{idx + 1} • {col.season}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {col.itemCount}{" "}
                            {col.itemCount === 1
                              ? "Curated Editorial Look"
                              : "Curated Editorial Looks"}
                          </p>
                        </div>
                      </div>

                      <h3 className="font-serif text-3xl font-normal text-foreground sm:text-4xl">
                        {col.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {col.story}
                      </p>

                      <div className="flex flex-wrap gap-3 pt-2">
                        <Link
                          href={`/collections/${col.slug}`}
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-all duration-200 hover:bg-accent active:scale-[0.98]"
                        >
                          <span>Open Lookbook</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href="/shop"
                          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border bg-background px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition-all duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
                        >
                          Shop Matching Pieces
                        </Link>
                      </div>
                    </div>

                    <div
                      className={
                        idx % 2 === 1
                          ? "lg:col-span-6 lg:order-1"
                          : "lg:col-span-6"
                      }
                    >
                      <Link
                        href={`/collections/${col.slug}`}
                        className="group block"
                      >
                        <GsapParallaxFrame className="aspect-[16/11] w-full border border-border bg-surface">
                          <img
                            src={col.coverUrl}
                            alt={col.coverAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </GsapParallaxFrame>
                      </Link>
                    </div>
                  </div>
                </StickyDeckCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SOFT TONAL TRANSITION */}
      <div className="section-fade-bg-to-surface h-14 w-full" aria-hidden="true" />

      <AtelierFaqSection
        eyebrow="ARCHIVE & COMMISSION FAQ"
        title="Questions about our"
        accentWord="collections?"
        className="bg-surface"
      />
    </div>
  );
}

export function CollectionDetailContainer({ slug }: { slug: string }) {
  const { data: collection, isLoading, isError, refetch } = useCollectionDetail(slug);
  const addItem = useCartStore((s) => s.addItem);
  const favoriteProductIds = useCartStore((s) => s.favoriteProductIds);
  const toggleFavorite = useCartStore((s) => s.toggleFavorite);
  const setCartDrawerOpen = useUiStore((s) => s.setCartDrawerOpen);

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

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 space-y-8">
        <Skeleton className="h-64 w-full rounded-lg" />
        <Skeleton className="h-96 w-full rounded-lg" />
      </div>
    );
  }

  if (isError || !collection) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <ErrorState
          title="Lookbook Not Found"
          message="This editorial archive is unavailable."
          onRetry={() => void refetch()}
        />
      </div>
    );
  }

  const linkedProducts: ProductCardDTO[] = collection.items
    .map((item) => item.linkedProduct)
    .filter((p): p is ProductCardDTO => p !== null);

  return (
    <div className="space-y-0 pb-20">
      <section className="relative overflow-hidden bg-obsidian px-4 py-16 text-obsidian-foreground sm:px-8">
        <AtelierFabricCanvas intensity={0.22} />
        <div className="relative z-10 mx-auto max-w-7xl">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 rounded-lg border border-obsidian-foreground/20 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian-foreground/85 transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Lookbooks</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: LUXURY_EASE }}
              className="lg:col-span-6 space-y-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent">
                {collection.season}
              </p>
              <h1 className="font-serif text-4xl font-light sm:text-5xl">
                {collection.title}
              </h1>
              <p className="text-sm leading-relaxed text-obsidian-foreground/80">
                {collection.story}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: LUXURY_EASE }}
              className="lg:col-span-6"
            >
              <GsapParallaxFrame className="aspect-[16/10] border border-obsidian-foreground/20 bg-surface">
                <img
                  src={collection.coverUrl}
                  alt={collection.coverAlt}
                  className="h-full w-full object-cover"
                />
              </GsapParallaxFrame>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="section-fade-obsidian-to-bg h-14 w-full" aria-hidden="true" />

      {/* EDITORIAL LOOKBOOK FRAMES & LINKED PIECES */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-8 space-y-14">
        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {collection.items.map((item) => (
            <StaggerItem key={item.id}>
              <figure className="overflow-hidden rounded-lg border border-border bg-surface-elevated p-4 space-y-3 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-md">
                <GsapParallaxFrame className="aspect-[4/5] bg-surface">
                  <img
                    src={item.imageUrl}
                    alt={item.altText}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </GsapParallaxFrame>
                <figcaption className="text-xs leading-relaxed text-muted-foreground">
                  {item.caption}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {linkedProducts.length > 0 && (
          <EditorialReveal>
            <h2 className="font-serif text-2xl font-light sm:text-4xl">
              Shop Pieces from{" "}
              <span className="italic text-accent">{collection.title}</span>
            </h2>
            <div className="mt-6">
              <ProductGrid
                items={linkedProducts}
                isLoading={false}
                isError={false}
                favoriteProductIds={favoriteProductIds}
                onToggleFavorite={handleToggleFavorite}
                onQuickAdd={handleQuickAdd}
              />
            </div>
          </EditorialReveal>
        )}
      </section>
    </div>
  );
}
