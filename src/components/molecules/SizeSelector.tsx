"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SizeOptionItem {
  id: string;
  label: string;
  availability: "in_stock" | "low_stock" | "out_of_stock" | "made_to_order";
}

export interface SizeSelectorProps {
  options: SizeOptionItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export function SizeSelector({
  options,
  selectedId,
  onSelect,
  className,
}: SizeSelectorProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Select size or variant"
      className={cn("flex flex-wrap gap-2.5", className)}
    >
      {options.map((opt) => {
        const isOut = opt.availability === "out_of_stock";
        const isSelected = opt.id === selectedId;
        const m = opt.label.match(/^Size\s+(\S+)\s*(\(.*\))?$/i);
        const main = m ? m[1] : opt.label;
        const sub = m?.[2]?.replace(/[()]/g, "");
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={isOut}
            onClick={() => onSelect(opt.id)}
            className={cn(
              "flex min-h-[52px] min-w-[72px] flex-col items-center justify-center rounded-full border px-5 py-1.5 text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-95 cursor-pointer",
              isSelected
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-surface-elevated text-foreground hover:border-foreground",
              isOut && "cursor-not-allowed opacity-40 line-through",
            )}
          >
            <span className="text-base leading-none">{main}</span>
            {sub && <span className={cn("mt-0.5 text-[10px] leading-none", isSelected ? "text-primary-foreground/70" : "text-muted-foreground")}>{sub}</span>}
            {opt.availability === "low_stock" && (
              <span
                className={cn(
                  "text-[10px]",
                  isSelected ? "text-accent-foreground" : "text-warning",
                )}
              >
                Few Left
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
