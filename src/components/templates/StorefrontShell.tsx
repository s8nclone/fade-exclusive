"use client";

import { ImmersiveLayer } from "@/components/immersive/ImmersiveLayer";
import { BagToast } from "@/components/immersive/BagToast";
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "@/components/atoms/Logo";
import { LUXURY_EASE } from "@/components/motion/EditorialMotion";
import { cn } from "@/lib/utils";

export interface StorefrontShellProps {
  currentPath?: string;
  announcementBanner?: React.ReactNode;
  cartCount: number;
  onOpenCartDrawer: () => void;
  cartDrawerSlot?: React.ReactNode;
  storePaused?: boolean;
  storePausedMessage?: string;
  children: React.ReactNode;
}

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "Atelier" },
  { href: "/custom-fit", label: "Custom Fit" },
  { href: "/order-lookup", label: "Track Order" },
] as const;

const FOOTER_HOUSE_LINKS = [
  { href: "/about", label: "Brand & Growth Portfolio 2026" },
  { href: "/services", label: "Atelier Services & Bespoke" },
  { href: "/custom-fit", label: "Custom Fit & Measurements" },
  { href: "/press", label: "Press & Editorials" },
] as const;

const FOOTER_SERVICE_LINKS = [
  { href: "/order-lookup", label: "Order Status & Lookup" },
  { href: "/contact", label: "Contact Concierge" },
  { href: "/size-guide", label: "Size & Measurement Guide" },
  { href: "/cart", label: "Shopping Bag" },
] as const;

const FOOTER_POLICY_LINKS = [
  { href: "/policies/shipping", label: "Shipping & Delivery" },
  { href: "/policies/returns", label: "Returns & Fit Adjustments" },
  { href: "/policies/privacy", label: "Privacy & Client Vault" },
  { href: "/policies/terms", label: "Terms of Service" },
] as const;

function isNavLinkActive(href: string, activePath: string): boolean {
  if (!activePath) return false;
  if (href === "/") return activePath === "/";
  if (href === "/order-lookup" && activePath.startsWith("/order/")) {
    return true;
  }
  return activePath === href || activePath.startsWith(`${href}/`);
}

export function StorefrontShell({
  currentPath,
  announcementBanner,
  cartCount,
  onOpenCartDrawer,
  cartDrawerSlot,
  storePaused = false,
  storePausedMessage,
  children,
}: StorefrontShellProps) {
  const pathname = usePathname();
  const activePath = currentPath ?? pathname ?? "";
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);

  React.useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      if (y > 220 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y < 120) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMenuOpen(false);
  }, [activePath]);

  React.useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <ImmersiveLayer />
      <BagToast />
      {announcementBanner}

      {storePaused && (
        <div
          role="status"
          className="border-b border-warning/40 bg-warning px-4 py-2 text-center text-xs font-medium text-warning-foreground"
        >
          {storePausedMessage ||
            "Orders are temporarily paused while our Abuja atelier fulfills current bespoke commissions."}
        </div>
      )}

      <header
        className={cn(
          "sticky top-0 z-40 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
          "border-b",
          scrolled ? "border-border bg-background/80 backdrop-blur-xl" : "border-transparent bg-background",
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div className="mx-auto grid h-[88px] max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-10">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            data-magnetic
            className="group -ml-2 inline-flex h-11 cursor-pointer items-center gap-3 justify-self-start px-2 text-sm font-medium lg:hidden"
          >
            <span className="flex w-6 flex-col gap-[5px]" aria-hidden="true">
              <span className="h-px w-full bg-foreground transition-all duration-300 group-hover:w-4" />
              <span className="h-px w-full bg-foreground" />
            </span>
            Menu
          </button>

          <nav
            aria-label="Primary storefront navigation"
            className="hidden items-center gap-9 justify-self-start lg:flex"
          >
            {NAV_LINKS.slice(0, 3).map((item) => (
              <NavRoll key={item.href} href={item.href} label={item.label} active={isNavLinkActive(item.href, activePath)} />
            ))}
          </nav>

          <Link
            href="/"
            aria-label="Fadé Exclusives home"
            aria-current={activePath === "/" ? "page" : undefined}
            className="justify-self-center"
          >
            <Logo variant="editorial" markClassName="h-7" />
          </Link>

          <div className="flex items-center gap-9 justify-self-end">
            <nav aria-label="Secondary navigation" className="hidden items-center gap-9 lg:flex">
              {NAV_LINKS.slice(3).map((item) => (
                <NavRoll key={item.href} href={item.href} label={item.label} active={isNavLinkActive(item.href, activePath)} />
              ))}
            </nav>
            <button
              type="button"
              onClick={onOpenCartDrawer}
              data-testid="open-cart-button"
              data-magnetic
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="group relative inline-flex h-11 cursor-pointer items-center gap-2.5 overflow-hidden bg-foreground pl-5 pr-4 text-sm font-medium text-background"
            >
              <span className="absolute inset-0 translate-y-full bg-accent transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
              <span className="relative">Bag</span>
              <motion.span
                key={cartCount}
                initial={{ scale: cartCount > 0 ? 2 : 1 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 520, damping: 14 }}
                data-testid="cart-badge-count"
                className="relative inline-flex h-5 min-w-5 items-center justify-center bg-background px-1 text-[11px] font-semibold text-foreground tabular"
              >
                {cartCount}
              </motion.span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="fixed inset-0 z-[60] flex flex-col bg-foreground text-background"
          >
            <div className="flex h-[88px] items-center justify-between px-5 sm:px-10">
              <span className="text-sm text-background/60">Menu</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center"
              >
                <X className="h-6 w-6" strokeWidth={1.2} />
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="flex flex-1 flex-col justify-center gap-1 px-5 sm:px-10">
              {[...NAV_LINKS, { href: "/contact", label: "Contact" }].map((item, i) => (
                <div key={item.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.25 + i * 0.07, ease: LUXURY_EASE }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isNavLinkActive(item.href, activePath) ? "page" : undefined}
                      className="flex items-baseline gap-4 py-1.5 text-[clamp(2.6rem,12vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em] aria-[current=page]:text-accent"
                    >
                      <span className="tabular text-sm text-background/40">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <p className="px-5 pb-8 text-sm text-background/50 sm:px-10">Abuja, Nigeria · atelier@fadeexclusive.com</p>
          </motion.div>
        )}
      </AnimatePresence>

      {cartDrawerSlot}

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="relative overflow-hidden bg-foreground text-background">
        <div className="mx-auto max-w-[1600px] px-5 pb-6 pt-24 sm:px-10 sm:pt-32">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="max-w-[16ch] text-4xl font-normal leading-[1.02] tracking-[-0.035em] sm:text-6xl">
                Made for the occasion. Made for you.
              </p>
              <Link
                href="/custom-fit"
                data-magnetic
                className="group mt-10 inline-flex min-h-12 items-center gap-3 border border-background/40 px-6 text-sm font-medium transition-colors duration-500 hover:bg-background hover:text-foreground"
              >
                Commission a custom fit
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.4} />
              </Link>
            </div>
            <FooterColumn title="The house" links={FOOTER_HOUSE_LINKS} activePath={activePath} className="lg:col-span-2" />
            <FooterColumn title="Client services" links={FOOTER_SERVICE_LINKS} activePath={activePath} className="lg:col-span-2" />
            <FooterColumn title="Legal" links={FOOTER_POLICY_LINKS} activePath={activePath} className="lg:col-span-2" />
          </div>

          <div className="mt-24 flex flex-col justify-between gap-3 border-t border-background/15 pt-6 text-xs text-background/50 sm:flex-row">
            <p>© {new Date().getFullYear()} Fadé Exclusive Fashion House Ltd.</p>
            <p>Abuja · London · Global diaspora</p>
          </div>
        </div>
        <p
          aria-hidden="true"
          className="pointer-events-none select-none whitespace-nowrap text-center text-[27vw] font-normal leading-[0.74] tracking-[-0.07em] text-background/[0.07]"
        >
          FADÉ
        </p>
      </footer>

      <AnimatePresence>
        {scrolled && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll back to top"
            className="fixed bottom-6 right-6 z-40 hidden h-11 sm:inline-flex w-11 cursor-pointer items-center justify-center bg-foreground text-background transition-colors duration-300 hover:bg-accent"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavRoll({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      data-magnetic
      className="group relative inline-block overflow-hidden py-1 text-sm font-medium"
    >
      <span className="block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-full block py-1 text-accent transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full"
        style={{ top: "100%" }}
      >
        {label}
      </span>
      {active && <span className="absolute bottom-0 left-0 h-px w-full bg-foreground" />}
    </Link>
  );
}

function FooterColumn({
  title,
  links,
  activePath,
  className,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
  activePath: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="text-xs text-background/45">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={isNavLinkActive(link.href, activePath) ? "page" : undefined}
              className="inline-block text-background/80 transition-[color,transform] duration-300 hover:translate-x-1 hover:text-background aria-[current=page]:text-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
