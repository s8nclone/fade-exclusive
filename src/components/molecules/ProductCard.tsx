"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Heart, ShoppingBag } from "lucide-react";
import { Price } from "@/components/atoms/Price";
import { StatusBadge } from "@/components/atoms/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface ProductCardVariantOption {
  id: string;
  label: string;
  sku?: string;
  priceMinor?: number;
  availability: "in_stock" | "low_stock" | "out_of_stock" | "made_to_order";
}

export interface QuickAddPayload {
  productId: string;
  productName: string;
  productSlug: string;
  variantId: string;
  variantLabel: string;
  imageUrl: string;
}

export interface ProductCardViewProps {
  id: string;
  slug: string;
  name: string;
  type: "ready_to_wear" | "made_to_order";
  categoryName: string;
  effectivePriceMinor: number;
  originalPriceMinor: number | null;
  hasSale: boolean;
  activeOfferLabel: string | null;
  currency: string;
  leadTimeDays: number | null;
  primaryImage: { url: string; altText: string };
  availability: "in_stock" | "low_stock" | "out_of_stock" | "made_to_order";
  variants?: ProductCardVariantOption[];
  isFavorited?: boolean;
  onPrefetch?: (slug: string) => void;
  onQuickAdd?: (payload: QuickAddPayload) => void;
  onToggleFavorite?: (productId: string, productName: string) => void;
  className?: string;
}

export function ProductCard({
  id,
  slug,
  name,
  type,
  categoryName,
  effectivePriceMinor,
  originalPriceMinor,
  hasSale,
  activeOfferLabel,
  currency,
  leadTimeDays,
  primaryImage,
  availability,
  variants = [],
  isFavorited = false,
  onPrefetch,
  onQuickAdd,
  onToggleFavorite,
  className,
}: ProductCardViewProps) {
  const firstAvailableVariant = React.useMemo(
    () =>
      variants.find((v) => v.availability !== "out_of_stock") ?? variants[0],
    [variants],
  );

  const [selectedVariantId, setSelectedVariantId] = React.useState<string>(
    firstAvailableVariant?.id ?? "",
  );
  const [justAdded, setJustAdded] = React.useState(false);

  React.useEffect(() => {
    if (!selectedVariantId && firstAvailableVariant) {
      setSelectedVariantId(firstAvailableVariant.id);
    }
  }, [firstAvailableVariant, selectedVariantId]);

  const activeVariant =
    variants.find((v) => v.id === selectedVariantId) ?? firstAvailableVariant;
  const isSoldOut =
    availability === "out_of_stock" ||
    activeVariant?.availability === "out_of_stock";

  const handleQuickAddClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSoldOut || !onQuickAdd) return;

    const variantId = activeVariant?.id ?? `${id}-default`;
    const variantLabel = activeVariant?.label ?? "Standard";

    onQuickAdd({
      productId: id,
      productName: name,
      productSlug: slug,
      variantId,
      variantLabel,
      imageUrl: primaryImage.url,
    });

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <article
      onMouseEnter={() => onPrefetch?.(slug)}
      onTouchStart={() => onPrefetch?.(slug)}
      className={cn("group relative flex flex-col", className)}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
        <Link
          href={`/shop/${slug}`}
          className="block h-full w-full"
          aria-label={`View ${name}`}
        >
          <img
            src={primaryImage.url}
            alt={primaryImage.altText}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-[1400ms] ease-[var(--ease-silk)] group-hover:scale-[1.05]"
          />
        </Link>

        <div className="pointer-events-none absolute left-0 top-4 flex flex-col items-start gap-1.5">
          <StatusBadge status={availability} kind="availability" />
          {hasSale && (
            <Badge variant="accent">
              {activeOfferLabel ? activeOfferLabel : "Privilege offer"}
            </Badge>
          )}
        </div>

        {onToggleFavorite && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleFavorite(id, name);
            }}
            aria-label={
              isFavorited
                ? `Remove ${name} from saved pieces`
                : `Save ${name} to favorites`
            }
            aria-pressed={isFavorited}
            className="absolute right-1 top-1 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center text-foreground transition-transform duration-500 ease-[cubic-bezier(.2,1.6,.4,1)] hover:scale-110 active:scale-90"
          >
            <Heart
              className={cn("h-[18px] w-[18px]", isFavorited && "fill-current")}
              strokeWidth={1.4}
            />
          </button>
        )}

        {onQuickAdd && (
          <div className="absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-700 ease-[var(--ease-silk)] group-focus-within:translate-y-0 group-hover:translate-y-0 [@media(hover:none)]:translate-y-0">
            <button
              type="button"
              disabled={isSoldOut}
              onClick={handleQuickAddClick}
              className={cn(
                "flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 text-xs font-medium tracking-[0.02em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50",
                justAdded
                  ? "bg-accent text-accent-foreground"
                  : "bg-foreground text-background hover:bg-accent",
              )}
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                  <span>Added · {activeVariant?.label ?? "Standard"}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.4} />
                  <span>{isSoldOut ? "Sold out" : "Add to bag"}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 pt-3 sm:gap-3 sm:pt-4">
        <div className="flex flex-col items-start gap-1 sm:flex-row sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <p className="truncate text-[10px] font-medium tracking-[0.01em] text-muted-foreground">
              {categoryName}
            </p>
            <Link
              href={`/shop/${slug}`}
              className="link-draw mt-1.5 inline text-[13px] font-medium leading-snug text-foreground sm:text-[15px]"
            >
              {name}
            </Link>
          </div>
          <Price
            amountMinor={effectivePriceMinor}
            originalAmountMinor={originalPriceMinor}
            currency={currency}
            size="sm"
            className="shrink-0 flex-col items-start gap-0.5 tabular sm:items-end sm:pt-4"
          />
        </div>

        {type === "made_to_order" && leadTimeDays && (
          <p className="text-[11px] text-muted-foreground">
            Made to order · {leadTimeDays} days
          </p>
        )}

        {variants.length > 0 && (
          <fieldset className="flex flex-wrap items-center gap-1.5">
            <legend className="sr-only">Size for {name}</legend>
            {variants.map((v) => {
              const isSelected = v.id === activeVariant?.id;
              const isVarOut = v.availability === "out_of_stock";
              return (
                <button
                  key={v.id}
                  type="button"
                  disabled={isVarOut}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedVariantId(v.id);
                  }}
                  aria-pressed={isSelected}
                  aria-label={`Select size ${v.label} for ${name}`}
                  className={cn(
                    "min-h-8 min-w-8 cursor-pointer rounded-full border px-2.5 text-[11px] transition-[background-color,color,border-color,transform] duration-300 active:scale-95",
                    isVarOut && "cursor-not-allowed line-through opacity-40",
                    isSelected
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-foreground hover:border-foreground",
                  )}
                >
                  {v.label.replace(/\s*\(.*\)$/, "").replace(/^Size\s+/i, "")}
                </button>
              );
            })}
          </fieldset>
        )}
      </div>
    </article>
  );
}

export function ProductCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col", className)}>
      <Skeleton className="aspect-[4/5] w-full" />
      <div className="space-y-2.5 pt-4">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-4 w-20" />
      </div>
    </div>
  );
}
