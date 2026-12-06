"use client";

import * as React from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  Lock,
  AlertTriangle,
  Clock,
  Tag,
  Scissors,
  TrendingUp,
  ArrowRight,
  Package,
} from "lucide-react";
import {
  useAdminSession,
  useAdminLoginMutation,
  useAdminLogoutMutation,
} from "@/services/auth/auth.hooks";
import { useAdminDashboard } from "@/services/dashboard/dashboard.hooks";
import { AdminShell } from "@/components/templates/AdminShell";
import {
  DataTable,
  type DataTableColumnDef,
} from "@/components/modules/DataTable";
import { Logo } from "@/components/atoms/Logo";
import { Price } from "@/components/atoms/Price";
import { StatusBadge } from "@/components/atoms/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  EditorialReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/EditorialMotion";
import { GsapCounter } from "@/components/motion/GsapScrollEffects";
import { AtelierFabricCanvas } from "@/components/motion/AtelierFabricCanvas";
import { AfricanHeritageBackdrop } from "@/components/motion/AfricanHeritageBackdrop";

export function AdminProtectedWrapper({
  adminSlug,
  children,
}: {
  adminSlug: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: sessionData, isLoading } = useAdminSession();
  const logoutMutation = useAdminLogoutMutation();

  React.useEffect(() => {
    if (!isLoading && !sessionData?.user) {
      router.replace(`/${adminSlug}/login`);
    }
  }, [isLoading, sessionData, router, adminSlug]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-8">
        <div className="w-full max-w-md space-y-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    );
  }

  if (!sessionData?.user) {
    return null;
  }

  return (
    <AdminShell
      adminSlug={adminSlug}
      currentPath={pathname}
      user={sessionData.user}
      onLogout={() => {
        logoutMutation.mutate(false, {
          onSuccess: () => router.replace(`/${adminSlug}/login`),
        });
      }}
    >
      {children}
    </AdminShell>
  );
}

export function AdminLoginContainer({ adminSlug }: { adminSlug: string }) {
  const router = useRouter();
  const loginMutation = useAdminLoginMutation();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(
      { email, password },
      {
        onSuccess: () => {
          router.push(`/${adminSlug}/dashboard`);
        },
      },
    );
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-obsidian px-4 py-12 text-obsidian-foreground">
      <AtelierFabricCanvas intensity={0.24} />
      <AfricanHeritageBackdrop variant="royal-benin" tone="dark" />
      <EditorialReveal className="relative z-10 w-full max-w-md rounded-lg border border-obsidian-foreground/20 bg-surface p-8 text-foreground shadow-2xl sm:p-10 space-y-6">
        <div className="border-b border-border pb-6">
          <Logo variant="editorial" />
          <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-accent">
            ATELIER COMMAND CENTER • RESTRICTED ACCESS
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="text-xs font-semibold uppercase tracking-wider"
            >
              Staff Email Address
            </label>
            <Input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="text-xs font-semibold uppercase tracking-wider"
            >
              Passphrase
            </label>
            <Input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full gap-2"
            disabled={loginMutation.isPending}
          >
            <Lock className="h-4 w-4" />
            <span>
              {loginMutation.isPending
                ? "Verifying Argon2id Credentials..."
                : "Sign In to Atelier Admin"}
            </span>
          </Button>
        </form>

        {process.env.NODE_ENV === "development" && (
          <p className="border-t border-border pt-4 text-[11px] text-muted-foreground">
            Development: the owner account is created at server startup from{" "}
            <code className="font-mono text-foreground">OWNER_EMAIL</code> and{" "}
            <code className="font-mono text-foreground">OWNER_PASSWORD</code> in{" "}
            <code className="font-mono text-foreground">.env.local</code>.
          </p>
        )}
      </EditorialReveal>
    </div>
  );
}

export function AdminDashboardContainer({ adminSlug }: { adminSlug: string }) {
  const { data: summary, isLoading } = useAdminDashboard();
  const base = `/${adminSlug}`;

  if (isLoading || !summary) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-28 w-full rounded-lg" />
        <Skeleton className="h-64 w-full rounded-lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <EditorialReveal className="relative overflow-hidden rounded-lg border border-obsidian-foreground/15 bg-obsidian p-6 text-obsidian-foreground sm:p-8">
        <AtelierFabricCanvas intensity={0.18} />
        <AfricanHeritageBackdrop variant="atelier-admin" tone="dark" />
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
              ABUJA, NIGERIA ATELIER OPERATIONS
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-light sm:text-4xl">
              Executive <span className="italic text-accent">Dashboard</span>
            </h1>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href={`${base}/orders`}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-wider text-accent-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
            >
              <span>
                Verify Transfers (
                {summary.counts.awaitingPayment + summary.counts.paymentSubmitted})
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`${base}/products`}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-obsidian-foreground/30 bg-obsidian/70 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-obsidian-foreground transition-all duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
            >
              <Package className="h-3.5 w-3.5" />
              <span>Manage Products</span>
            </Link>
          </div>
        </div>
      </EditorialReveal>

      {/* KPI GRID */}
      <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StaggerItem>
          <div className="h-full rounded-lg border border-border bg-surface-elevated p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-sm">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="uppercase tracking-wider">
                Awaiting Transfer Verification
              </span>
              <Clock className="h-4 w-4 text-accent" />
            </div>
            <p className="mt-3 font-serif text-4xl font-semibold">
              <GsapCounter
                value={
                  summary.counts.awaitingPayment + summary.counts.paymentSubmitted
                }
              />
            </p>
            <Link
              href={`${base}/orders`}
              className="mt-2 inline-block text-xs font-semibold uppercase tracking-wider text-accent underline underline-offset-4"
            >
              Review Pending Orders →
            </Link>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="h-full rounded-lg border border-border bg-surface-elevated p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-sm">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="uppercase tracking-wider">
                Confirmed Revenue
              </span>
              <TrendingUp className="h-4 w-4 text-success" />
            </div>
            <div className="mt-3">
              <Price
                amountMinor={summary.counts.totalRevenueConfirmedMinor}
                currency={summary.currency}
                size="lg"
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Verified bank transfers &amp; deposits
            </p>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="h-full rounded-lg border border-border bg-surface-elevated p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-sm">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="uppercase tracking-wider">
                New Custom Fit Commissions
              </span>
              <Scissors className="h-4 w-4 text-accent" />
            </div>
            <p className="mt-3 font-serif text-4xl font-semibold">
              <GsapCounter value={summary.counts.newCustomRequests} />
            </p>
            <Link
              href={`${base}/submissions`}
              className="mt-2 inline-block text-xs font-semibold uppercase tracking-wider text-accent underline underline-offset-4"
            >
              Quote &amp; Convert Commissions →
            </Link>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="h-full rounded-lg border border-border bg-surface-elevated p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-sm">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="uppercase tracking-wider">Low Stock Alerts</span>
              <AlertTriangle className="h-4 w-4 text-warning" />
            </div>
            <p className="mt-3 font-serif text-4xl font-semibold">
              <GsapCounter value={summary.counts.lowStockVariants} />
            </p>
            <Link
              href={`${base}/products`}
              className="mt-2 inline-block text-xs font-semibold uppercase tracking-wider text-accent underline underline-offset-4"
            >
              Inspect Variant Inventory →
            </Link>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="h-full rounded-lg border border-border bg-surface-elevated p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-sm">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="uppercase tracking-wider">In Production</span>
              <Tag className="h-4 w-4 text-accent" />
            </div>
            <p className="mt-3 font-serif text-4xl font-semibold">
              <GsapCounter value={summary.counts.inProduction} />
            </p>
            <Link
              href={`${base}/orders`}
              className="mt-2 inline-block text-xs font-semibold uppercase tracking-wider text-accent underline underline-offset-4"
            >
              Track Atelier Tailoring →
            </Link>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="h-full rounded-lg border border-border bg-surface-elevated p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-sm">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="uppercase tracking-wider">Ready for Dispatch</span>
              <Clock className="h-4 w-4 text-success" />
            </div>
            <p className="mt-3 font-serif text-4xl font-semibold">
              <GsapCounter value={summary.counts.readyForDispatch} />
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Awaiting courier pickup
            </p>
          </div>
        </StaggerItem>
      </StaggerContainer>

      {/* RECENT ORDERS TABLE */}
      <EditorialReveal className="rounded-lg border border-border bg-surface-elevated p-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="font-serif text-2xl font-normal">Recent Orders</h2>
          <Link
            href={`${base}/orders`}
            className="inline-flex min-h-[36px] items-center rounded-lg border border-border bg-background px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            View All Orders
          </Link>
        </div>

        <div className="mt-4">
          <DataTable
            columns={
              [
                {
                  accessorKey: "orderNumber",
                  header: "Order #",
                  cell: ({ row }) => (
                    <span className="font-mono font-semibold">
                      {row.original.orderNumber}
                    </span>
                  ),
                },
                {
                  accessorKey: "referenceCode",
                  header: "Ref Code",
                  cell: ({ row }) => (
                    <span className="font-mono text-accent">
                      {row.original.referenceCode}
                    </span>
                  ),
                },
                {
                  accessorKey: "customerName",
                  header: "Client",
                },
                {
                  accessorKey: "status",
                  header: "Status",
                  cell: ({ row }) => (
                    <StatusBadge status={row.original.status} />
                  ),
                },
                {
                  accessorKey: "totalMinor",
                  header: "Total",
                  cell: ({ row }) => (
                    <div className="text-right">
                      <Price
                        amountMinor={row.original.totalMinor}
                        currency={summary.currency}
                        size="sm"
                      />
                    </div>
                  ),
                },
              ] satisfies DataTableColumnDef<
                (typeof summary.recentOrders)[number]
              >[]
            }
            data={summary.recentOrders}
            emptyMessage="No recent orders found."
          />
        </div>
      </EditorialReveal>
    </div>
  );
}
