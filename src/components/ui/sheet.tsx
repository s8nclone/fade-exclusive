"use client";

import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui-components/react/dialog";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { LUXURY_EASE } from "@/components/motion/EditorialMotion";
import { cn } from "@/lib/utils";

export interface SheetDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  side?: "right" | "left" | "bottom";
  children: React.ReactNode;
  className?: string;
}

export function SheetDrawer({
  open,
  onOpenChange,
  title,
  subtitle,
  side = "right",
  children,
  className,
}: SheetDrawerProps) {
  const positionClasses =
    side === "left"
      ? "inset-y-0 left-0 h-full w-[90vw] max-w-md border-r rounded-r-lg"
      : side === "bottom"
        ? "inset-x-0 bottom-0 max-h-[88vh] w-full border-t rounded-t-lg"
        : "inset-y-0 right-0 h-full w-[92vw] max-w-md border-l rounded-l-lg";

  const slideVariants =
    side === "left"
      ? { initial: { x: "-100%", opacity: 0.6 }, animate: { x: 0, opacity: 1 }, exit: { x: "-100%", opacity: 0.6 } }
      : side === "bottom"
        ? { initial: { y: "100%", opacity: 0.6 }, animate: { y: 0, opacity: 1 }, exit: { y: "100%", opacity: 0.6 } }
        : { initial: { x: "100%", opacity: 0.6 }, animate: { x: 0, opacity: 1 }, exit: { x: "100%", opacity: 0.6 } };

  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <BaseDialog.Portal keepMounted>
            <BaseDialog.Backdrop
              render={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: LUXURY_EASE }}
                />
              }
              className="fixed inset-0 z-50 bg-obsidian/70 backdrop-blur-[2px]"
            />
            <BaseDialog.Popup
              render={
                <motion.div
                  initial={slideVariants.initial}
                  animate={slideVariants.animate}
                  exit={slideVariants.exit}
                  transition={{ duration: 0.38, ease: LUXURY_EASE }}
                />
              }
              className={cn(
                "fixed z-50 flex flex-col border-border bg-background shadow-2xl focus:outline-none will-change-transform",
                positionClasses,
                className,
              )}
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <div>
                  <BaseDialog.Title className="font-serif text-lg font-medium tracking-wide text-foreground">
                    {title}
                  </BaseDialog.Title>
                  {subtitle && (
                    <BaseDialog.Description className="text-xs text-muted-foreground">
                      {subtitle}
                    </BaseDialog.Description>
                  )}
                </div>
                <BaseDialog.Close
                  aria-label="Close panel"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-all duration-200 hover:border-accent hover:bg-surface active:scale-95 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </BaseDialog.Close>
              </div>
              <div className="flex-1 overflow-y-auto scrollbar-luxury p-5">{children}</div>
            </BaseDialog.Popup>
          </BaseDialog.Portal>
        )}
      </AnimatePresence>
    </BaseDialog.Root>
  );
}
