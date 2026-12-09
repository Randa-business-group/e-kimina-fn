import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/utils/cn";

type SkeletonVariant = "overview" | "table" | "list" | "form" | "detail";
type LoadingSkeletonProps = {
  variant?: SkeletonVariant;
  rows?: number;
  label?: string;
  className?: string;
};

function SkeletonRows({ variant = "table", rows = 4 }: Pick<LoadingSkeletonProps, "variant" | "rows">) {
  if (variant === "form") {
    return (
      <div className="space-y-5 rounded-lg border border-border bg-card p-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {Array.from({ length: rows }, (_, index) => (
            <div key={index} className="space-y-2"><Skeleton className="h-3 w-24" /><Skeleton className="h-10 w-full" /></div>
          ))}
        </div>
        <Skeleton className="h-9 w-28" />
      </div>
    );
  }

  if (variant === "overview" || variant === "detail") {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[0, 1, 2, 3].map((index) => <div key={index} className="space-y-4 rounded-lg border border-border bg-card p-4"><Skeleton className="h-3 w-20" /><Skeleton className="h-7 w-28 max-w-full" /><Skeleton className="h-3 w-24 max-w-full" /></div>)}
        </div>
        {variant === "overview" ? (
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="space-y-5 rounded-lg border border-border bg-card p-5 lg:col-span-2">
              <Skeleton className="h-5 w-40" />
              <div className="flex h-48 items-end gap-3 border-b border-border pt-5">
                {["h-16", "h-24", "h-20", "h-36", "h-28", "h-40", "h-32"].map((height, index) => <Skeleton key={index} className={cn("min-w-0 flex-1 rounded-b-none", height)} />)}
              </div>
            </div>
            <SkeletonRows variant="list" rows={3} />
          </div>
        ) : <SkeletonRows variant="table" rows={rows} />}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      {variant === "table" ? <div className="flex gap-4 border-b border-border bg-secondary/40 px-4 py-3"><Skeleton className="h-3 w-2/5" /><Skeleton className="h-3 flex-1" /><Skeleton className="h-3 flex-1" /></div> : null}
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex min-h-16 items-center gap-4 border-b border-border p-4 last:border-0">
          {variant === "list" ? <Skeleton className="size-10 shrink-0 rounded-full" /> : null}
          <div className="min-w-0 flex-1 space-y-2"><Skeleton className={cn("h-3", index % 2 ? "w-3/5" : "w-4/5")} /><Skeleton className="h-3 w-2/5" /></div>
          <Skeleton className="h-7 w-16 shrink-0" />
          {variant === "table" ? <Skeleton className="hidden h-3 w-24 sm:block" /> : null}
        </div>
      ))}
    </div>
  );
}

export function ContentSkeleton({ variant = "table", rows = 4, label = "Loading…", className }: LoadingSkeletonProps) {
  return <div role="status" aria-busy="true" className={cn("w-full min-w-0", className)}><span className="sr-only">{label}</span><div aria-hidden="true"><SkeletonRows variant={variant} rows={rows} /></div></div>;
}

export function PageSkeleton({ variant = "table", rows = 5, label = "Loading page…", className }: LoadingSkeletonProps) {
  return (
    <div role="status" aria-busy="true" className={cn("w-full min-w-0 space-y-6", className)}>
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4"><div className="w-full max-w-md space-y-3"><Skeleton className="h-8 w-48 max-w-full" /><Skeleton className="h-4 w-full" /></div><Skeleton className="h-10 w-32" /></div>
        <div className="flex gap-3"><Skeleton className="h-9 w-24" /><Skeleton className="h-9 w-24" /><Skeleton className="h-9 w-24" /></div>
        <SkeletonRows variant={variant} rows={rows} />
      </div>
    </div>
  );
}

export function AppShellSkeleton() {
  return (
    <div role="status" aria-busy="true" className="flex h-dvh overflow-hidden bg-background text-foreground">
      <span className="sr-only">Loading your workspace…</span>
      <div aria-hidden="true" className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar p-4 lg:flex">
        <div className="mb-8 flex items-center gap-3"><Skeleton className="size-8" /><Skeleton className="h-5 w-28" /></div>
        <div className="space-y-3">{Array.from({ length: 6 }, (_, index) => <Skeleton key={index} className="h-10 w-full" />)}</div>
        <Skeleton className="mt-auto h-14 w-full" />
      </div>
      <div className="min-w-0 flex-1"><div aria-hidden="true" className="flex h-16 items-center justify-between px-4 lg:px-6"><Skeleton className="h-4 w-28" /><Skeleton className="h-9 w-24" /></div><div aria-hidden="true" className="p-page"><PageSkeleton variant="overview" /></div></div>
    </div>
  );
}

export function AuthSkeleton() {
  return <div className="flex min-h-dvh items-center justify-center bg-dark-surface px-5 py-24"><div className="w-full max-w-[440px] space-y-8"><div aria-hidden="true" className="flex flex-col items-center gap-4"><Skeleton className="h-9 w-60 max-w-full bg-white/10" /><Skeleton className="h-4 w-48 bg-white/10" /></div><ContentSkeleton variant="form" rows={3} className="[&_.grid]:grid-cols-1 [&_[data-slot=skeleton]]:bg-white/10 [&_.bg-card]:bg-transparent [&_.border-border]:border-0 [&_.p-5]:p-0" /></div></div>;
}

export function LandingSkeleton() {
  return <div className="min-h-dvh bg-dark-surface px-5 py-6 sm:px-8"><div className="mx-auto max-w-7xl space-y-16"><div aria-hidden="true" className="flex items-center justify-between"><Skeleton className="h-8 w-28 bg-white/10" /><Skeleton className="h-10 w-28 bg-white/10" /></div><div className="py-16"><PageSkeleton variant="overview" className="[&_[data-slot=skeleton]]:bg-white/10 [&_.bg-card]:bg-transparent [&_.border-border]:border-white/10" /></div></div></div>;
}
