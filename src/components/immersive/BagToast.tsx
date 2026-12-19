"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { useUiStore } from "@/stores/ui.store";

/** White toast that drops from the navbar when something is added to the bag. */
export function BagToast() {
  const toast = useUiStore((s) => s.bagToast);
  const clear = useUiStore((s) => s.clearBagToast);

  React.useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(clear, 2600);
    return () => window.clearTimeout(t);
  }, [toast, clear]);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-[88px] z-[60] flex justify-center px-4"
      aria-live="polite"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            initial={{ y: -64, opacity: 0, scale: 0.96 }}
            animate={{ y: 14, opacity: 1, scale: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="flex items-center gap-3 border border-border bg-white px-5 py-3 text-sm font-medium text-foreground shadow-[0_18px_50px_-18px_rgb(21_20_19/0.35)]"
          >
            <span className="text-accent" aria-hidden="true">✓</span>
            {toast.label}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
