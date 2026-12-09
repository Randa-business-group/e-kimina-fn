"use client";

import { useT } from "@/lib/i18n/i18n-context";
import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth/auth-context";
import { useClientMounted } from "@/lib/auth/use-client-mounted";
import { useMediaQuery } from "@/lib/hooks/use-media-query";
import { navigationConfig } from "@/lib/navigation-config";
import { filterNavigationByAccess } from "@/lib/navigation/filter-navigation";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { UserMenu } from "@/components/layout/user-menu";
import { cn } from "@/utils/cn";

const SIDEBAR_COLLAPSED_KEY = "ekimina-sidebar-collapsed";

type AppSidebarProps = {
  mobileOpen: boolean;
  onMobileClose: () => void;
};

export function AppSidebar({ mobileOpen, onMobileClose }: AppSidebarProps) {
  const { user } = useAuth();
  const tr = useT();
  const clientMounted = useClientMounted();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === "1";
  });

  /** Collapse only applies on large screens; drawer is always expanded on mobile. */
  const effectiveCollapsed =
    clientMounted && collapsed && isDesktop;

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      window.localStorage.setItem(SIDEBAR_COLLAPSED_KEY, next ? "1" : "0");
      return next;
    });
  };

  const sections = user
    ? filterNavigationByAccess(navigationConfig, user)
    : [];
  const mainSections = sections.filter((section) => section.id !== "system");
  const systemSection = sections.find((section) => section.id === "system");

  const mobileDrawerInactive =
    clientMounted && !isDesktop && !mobileOpen;

  return (
    <aside
      className={cn(
        "app-sidebar isolate flex h-full min-h-0 shrink-0 flex-col border-sidebar-border bg-sidebar text-sidebar-foreground motion-safe:transition-[transform,width] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        "fixed inset-y-0 left-0 z-40 max-h-dvh w-64 max-w-[min(16rem,calc(100vw-1.5rem))] max-lg:shadow-[var(--shadow-md)]",
        "border-r pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)] pl-[max(0px,env(safe-area-inset-left,0px))]",
        mobileOpen ? "translate-x-0" : "-translate-x-full",
        "lg:relative lg:z-30 lg:max-h-none lg:translate-x-0 lg:pt-0 lg:pb-0 lg:pl-0 lg:shadow-none",
        effectiveCollapsed ? "lg:w-18" : "lg:w-64",
      )}
      data-collapsed={effectiveCollapsed}
      aria-hidden={mobileDrawerInactive ? true : undefined}
      inert={mobileDrawerInactive ? true : undefined}
    >
      <div
        className="relative flex h-18 shrink-0 items-center gap-2 border-b border-sidebar-border px-5"
      >
        <Link
          href="/dashboard"
          className={cn(
            "flex min-w-0 flex-1 items-center gap-2.5 rounded-md text-sidebar-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sidebar-ring",
            effectiveCollapsed && "gap-0",
          )}
          title="E-Kimina"
          aria-label="E-Kimina"
          onClick={() => onMobileClose()}
        >
          <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-lg font-semibold text-sidebar-primary-foreground">
            E
          </span>
          <span data-sidebar-label aria-hidden={effectiveCollapsed} className="truncate text-base font-semibold tracking-tight">E-Kimina</span>
        </Link>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="absolute -right-4 top-5 z-10 hidden size-8 rounded-full border border-sidebar-border bg-sidebar text-sidebar-foreground/60 shadow-sm transition-[background-color,color,box-shadow] hover:border-sidebar-primary/30 hover:bg-sidebar-accent hover:text-sidebar-foreground hover:shadow-md focus-visible:ring-sidebar-ring/30 lg:inline-flex"
          onClick={toggleCollapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!effectiveCollapsed}
          aria-controls="sidebar-navigation"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronLeft
            aria-hidden
            className={cn("size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]", effectiveCollapsed && "rotate-180")}
            strokeWidth={1.5}
          />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="shrink-0 text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground lg:hidden"
          onClick={onMobileClose}
          aria-label="Close menu"
        >
          <X className="size-4" />
        </Button>
      </div>

      <nav id="sidebar-navigation" aria-label={tr("nav.section.main")} className="sidebar-scrollbar flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overflow-x-hidden px-2.5 py-4">
        {mainSections.map((section, index) => (
          <div key={section.id} className={index > 0 ? "border-t border-sidebar-border pt-4" : undefined}>
            {index > 0 ? (
              <p data-sidebar-heading aria-hidden={effectiveCollapsed} className="mb-2 px-3 text-[11px] font-medium text-sidebar-foreground/50">
                {tr(`nav.section.${section.id}`) === `nav.section.${section.id}` ? section.label : tr(`nav.section.${section.id}`)}
              </p>
            ) : null}
            <SidebarNav
              items={section.items}
              collapsed={effectiveCollapsed}
              onNavigate={onMobileClose}
            />
          </div>
        ))}
      </nav>

      <div className="mt-auto shrink-0 p-2.5">
        {systemSection ? (
          <nav aria-label={tr("nav.section.system")} className="mb-3 border-t border-sidebar-border pt-3">
            <SidebarNav items={systemSection.items} collapsed={effectiveCollapsed} onNavigate={onMobileClose} />
          </nav>
        ) : null}
        <UserMenu collapsed={effectiveCollapsed} onNavigate={onMobileClose} />
      </div>
    </aside>
  );
}
