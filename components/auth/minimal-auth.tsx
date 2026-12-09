import { ContentSkeleton } from "@/components/ui/loading-skeleton";
import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, CircleAlert, Eye, EyeOff, Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";

export const authLinkClass =
  "font-medium text-neutral-200 underline decoration-neutral-600 underline-offset-4 transition hover:text-white hover:decoration-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export const authFormClass = "flex w-full flex-col gap-4";

type AuthShellProps = {
  title: ReactNode;
  subtitle: ReactNode;
  steps?: number;
  step?: number;
  children: ReactNode;
};

export function AuthShell({ title, subtitle, steps = 1, step = 0, children }: AuthShellProps) {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center bg-dark-surface px-5 pb-14 pt-24 font-sans text-neutral-50 selection:bg-white/20 sm:px-8 sm:pb-20 sm:pt-28" style={{ colorScheme: "dark" }}>
      <Link
        href="/"
        className="absolute left-5 top-4 inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm font-medium text-neutral-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-8 sm:top-6"
      >
        <ArrowLeft aria-hidden className="size-4" />
        Back to home
      </Link>
      <div className="flex w-full max-w-[440px] flex-col items-center">
        <header className="mb-8 flex w-full flex-col items-center text-center">
          <h1 className="text-[32px] font-bold leading-tight tracking-tight text-white sm:text-[40px]">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-6 text-neutral-400">{subtitle}</p>
          {steps > 1 ? <p className="sr-only">Step {step + 1} of {steps}</p> : null}
        </header>
        {children}
      </div>
    </main>
  );
}

type AuthFieldProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  trailing?: ReactNode;
  error?: string;
  hint?: string;
};

export function AuthField({ id, label, trailing, error, hint, className, ...props }: AuthFieldProps) {
  const describedBy = [props["aria-describedby"], error ? `${id}-error` : hint ? `${id}-hint` : undefined]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="sr-only">{label}</label>
      <div className={cn(
        "flex h-11 items-center rounded-xl border border-neutral-600 bg-[#242424] px-4 transition-colors",
        "focus-within:border-white focus-within:ring-1 focus-within:ring-white",
        error && "border-red-400 focus-within:border-red-400 focus-within:ring-red-400",
        props.disabled && "cursor-not-allowed opacity-50",
        props.readOnly && "bg-neutral-900",
        trailing && "pr-2",
      )}>
        <input
          {...props}
          id={id}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={describedBy}
          className={cn(
            "h-full w-full min-w-0 flex-1 bg-transparent text-base font-normal leading-normal text-white outline-none placeholder:text-neutral-500 disabled:cursor-not-allowed sm:text-sm",
            "autofill:[-webkit-text-fill-color:#fff] autofill:shadow-[inset_0_0_0_1000px_#242424]",
            className,
          )}
        />
        {trailing}
      </div>
      {error ? <p id={`${id}-error`} className="px-1 text-xs leading-5 text-red-300">{error}</p> : null}
      {!error && hint ? <p id={`${id}-hint`} className="px-1 text-xs leading-5 text-neutral-400">{hint}</p> : null}
    </div>
  );
}

export function PasswordToggle({ shown, onToggle }: { shown: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={shown ? "Hide password" : "Show password"}
      aria-pressed={shown}
      className="flex size-11 shrink-0 items-center justify-center rounded-full text-neutral-400 transition hover:text-white focus-visible:outline-2 focus-visible:outline-white"
    >
      {shown ? <EyeOff aria-hidden className="size-5" /> : <Eye aria-hidden className="size-5" />}
    </button>
  );
}

export function AuthButton({ busy, children, className, type = "submit", ...props }: ComponentProps<"button"> & { busy?: boolean }) {
  return (
    <button
      {...props}
      type={type}
      disabled={busy || props.disabled}
      aria-busy={busy || undefined}
      className={cn(
        "mt-1 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold leading-5 text-neutral-950 transition hover:bg-neutral-200 active:bg-neutral-300",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      {busy ? <Loader2 aria-hidden className="size-5 animate-spin motion-reduce:animate-none" /> : null}
      {children}
    </button>
  );
}

export function AuthAlert({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className="flex items-start gap-2 rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm leading-6 text-red-200">
      <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
      <div>{children}</div>
    </div>
  );
}

export function GoogleAuthOption({ action = "sign-in" }: { action?: "sign-in" | "sign-up" }) {
  const statusId = `google-${action}-status`;

  return (
    <div className="w-full">
      <button
        type="button"
        disabled
        aria-describedby={statusId}
        className="flex min-h-11 w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-neutral-700 px-5 py-2.5 text-sm font-semibold text-neutral-400"
      >
        <svg aria-hidden className="size-5 shrink-0" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.89-1.74 2.98-4.3 2.98-7.36Z" />
          <path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.61-2.41l-3.24-2.51c-.9.6-2.05.96-3.37.96-2.6 0-4.81-1.76-5.6-4.12H3.06v2.59A10 10 0 0 0 12 22Z" />
          <path fill="#FBBC05" d="M6.4 13.92a6 6 0 0 1 0-3.84V7.49H3.06a10 10 0 0 0 0 9.02l3.34-2.59Z" />
          <path fill="#EA4335" d="M12 5.96c1.47 0 2.79.51 3.82 1.51l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.94 5.49l3.34 2.59A5.99 5.99 0 0 1 12 5.96Z" />
        </svg>
        {action === "sign-up" ? "Sign up with Google" : "Continue with Google"}
      </button>
      <p id={statusId} className="mt-2 text-center text-xs leading-5 text-neutral-500">Google {action === "sign-up" ? "sign-up" : "sign-in"} is currently unavailable.</p>
      <div className="my-5 flex items-center gap-5 text-sm text-neutral-400">
        <span className="h-px flex-1 bg-neutral-800" />
        <span>or</span>
        <span className="h-px flex-1 bg-neutral-800" />
      </div>
    </div>
  );
}

export function AuthFooter({ children }: { children: ReactNode }) {
  return <div className="mt-3 text-center text-sm leading-6 text-neutral-400">{children}</div>;
}

export function AuthLoading() {
  return <ContentSkeleton variant="form" rows={3} className="[&_.grid]:grid-cols-1 [&_.border-border]:border-0 [&_.bg-card]:bg-transparent [&_.p-5]:p-0 [&_[data-slot=skeleton]]:bg-white/10" />;
}
