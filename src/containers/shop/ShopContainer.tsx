"use client";

import * as React from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Search, SlidersHorizontal, Sparkles, Tag, X } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useProductsInfinite } from "@/services/products/products.hooks";
import { useCartStore } from "@/stores/cart.store";
import { useUiStore } from "@/stores/ui.store";
import { useDebounce } from "@/hooks/use-debounce";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";
import { ProductGrid } from "@/components/modules/ProductGrid";
import type { QuickAddPayload } from "@/components/molecules/ProductCard";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { EditorialReveal, LUXURY_EASE } from "@/components/motion/EditorialMotion";
import { AtelierFabricCanvas } from "@/components/motion/AtelierFabricCanvas";
import { AfricanHeritageBackdrop } from "@/components/motion/AfricanHeritageBackdrop";
import { cn } from "@/lib/utils";

export function ShopContainer() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialCategory = searchParams.get("category") ?? undefined;
  const initialType = searchParams.get("type") as
    | "ready_to_wear"
    | "made_to_order"
    | null;
  const couponParam = searchParams.get("coupon");

  const [category, setCategory] = React.useState<string | undefined>(initialCategory);
  const [productType, setProductType] = React.useState<
    "ready_to_wear" | "made_to_order" | undefined
  >(initialType ?? undefined);
  const [sort, setSort] = React.useState<"newest" | "price_asc" | "price_desc">(
    "newest",
  );
  const [searchInput, setSearchInput] = React.useState("");
  const debouncedSearch = useDebounce(searchInput, 250);

  const setCouponCode = useCartStore((s) => s.setCouponCode);
  const activeCoupon = useCartStore((s) => s.couponCode);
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

  // Auto-apply shareable promo link (?coupon=CODE)
  React.useEffect(() => {
    if (couponParam && couponParam.trim()) {
      const normalized = couponParam.trim().toUpperCase();
      setCouponCode(normalized);
      toast.success(`Coupon code ${normalized} saved to your shopping bag.`);
    }
  }, [couponParam, setCouponCode]);

  // Sync URL category param changes
  React.useEffect(() => {
    const cat = searchParams.get("category") ?? undefined;
    setCategory(cat);
  }, [searchParams]);

  const {
    data,
    isLoading,
    isError,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useProductsInfinite({
    category,
    type: productType,
    sort,
    q: debouncedSearch || undefined,
    limit: 12,
  });

  const sentinelRef = useInfiniteScroll({
    hasNextPage: Boolean(hasNextPage),
    isFetchingNextPage,
    onLoadMore: () => {
      void fetchNextPage();
    },
  });

  const items = data?.pages.flatMap((p) => p.items) ?? [];
  const categories = data?.pages[0]?.categories ?? [];

  const handleCategoryChange = (slug: string | undefined) => {
    setCategory(slug);
    const params = new URLSearchParams(searchParams.toString());
    if (slug) {
      params.set("category", slug);
    } else {
      params.delete("category");
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <div className="space-y-0">
      {/* LIVELY EDITORIAL SHOP HERO WITH THREE.JS WOVEN FABRIC CANVAS */}
      <section className="relative overflow-hidden bg-obsidian text-obsidian-foreground">
        <AtelierFabricCanvas intensity={0.22} />
        <AfricanHeritageBackdrop variant="rhythms-craft" tone="dark" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: LUXURY_EASE }}
            className="max-w-3xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 rounded-lg border border-obsidian-foreground/20 bg-obsidian/70 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
              <Sparkles className="h-3 w-3" />
              <span>FADÉ EXCLUSIVES CATALOG • ABUJA, NIGERIA</span>
            </div>
            <h1 className="font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] sm:text-6xl">
              The 2026 <span className="italic text-accent">Signature</span>{" "}
              Collection
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-obsidian-foreground/80 sm:text-base">
              Explore ready-to-wear statement garments and made-to-order ceremonial
              pieces crafted in-house at our Abuja, Nigeria Atelier.
            </p>

            {activeCoupon && (
              <div className="inline-flex items-center gap-2 rounded-lg border border-accent bg-obsidian/80 px-3.5 py-2 text-xs text-obsidian-foreground">
                <Tag className="h-3.5 w-3.5 text-accent" />
                <span>
                  Active bag coupon:{" "}
                  <strong className="font-mono text-accent">{activeCoupon}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setCouponCode(null)}
                  aria-label="Remove coupon"
                  className="ml-1 rounded-lg p-0.5 text-obsidian-foreground/70 transition-colors hover:text-obsidian-foreground cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* SOFT TONAL TRANSITION */}
      <div className="section-fade-obsidian-to-bg h-14 w-full" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-8 sm:pb-24">
        {/* FILTER & SEARCH BAR (ALL BUTTONS & CONTROLS UNIFIED ROUNDED-LG) */}
        <EditorialReveal className="flex flex-col gap-4 rounded-lg border border-border bg-surface-elevated p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCategoryChange(undefined)}
              className={cn(
                "min-h-[40px] cursor-pointer rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-200 active:scale-[0.98]",
                !category
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-background text-foreground hover:border-accent hover:text-accent",
              )}
            >
              All Pieces
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.slug)}
                className={cn(
                  "min-h-[40px] cursor-pointer rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-200 active:scale-[0.98]",
                  category === cat.slug
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-background text-foreground hover:border-accent hover:text-accent",
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search + Type + Sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[200px] flex-1 sm:flex-initial">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search Agbada, Kaftan, Fila..."
                aria-label="Search pieces"
                className="pl-9 text-xs"
              />
            </div>

            <Select
              aria-label="Filter by garment type"
              size="compact"
              searchable={false}
              className="w-[180px]"
              value={productType ?? ""}
              onValueChange={(val) =>
                setProductType(
                  val ? (val as "ready_to_wear" | "made_to_order") : undefined,
                )
              }
              options={[
                { value: "", label: "All Fulfillments" },
                { value: "ready_to_wear", label: "Ready-to-Wear" },
                { value: "made_to_order", label: "Made-to-Order" },
              ]}
            />

            <div className="inline-flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
              <Select
                aria-label="Sort pieces"
                size="compact"
                searchable={false}
                align="right"
                className="w-[190px]"
                value={sort}
                onValueChange={(val) =>
                  setSort(val as "newest" | "price_asc" | "price_desc")
                }
                options={[
                  { value: "newest", label: "Newest Arrivals" },
                  { value: "price_asc", label: "Price: Low to High" },
                  { value: "price_desc", label: "Price: High to Low" },
                ]}
              />
            </div>
          </div>
        </EditorialReveal>

        {/* PRODUCT GRID */}
        <div className="mt-8">
          <ProductGrid
            items={items}
            isLoading={isLoading}
            isError={isError}
            isFetchingNextPage={isFetchingNextPage}
            hasNextPage={Boolean(hasNextPage)}
            onLoadMore={() => {
              void fetchNextPage();
            }}
            sentinelRef={sentinelRef}
            favoriteProductIds={favoriteProductIds}
            onToggleFavorite={handleToggleFavorite}
            onQuickAdd={handleQuickAdd}
            onResetFilters={() => {
              setCategory(undefined);
              setProductType(undefined);
              setSearchInput("");
              router.replace(pathname);
            }}
          />
        </div>
      </div>
    </div>
  );
}
