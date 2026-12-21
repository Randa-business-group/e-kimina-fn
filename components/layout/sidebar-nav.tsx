"use client";

import { useT } from "@/lib/i18n/i18n-context";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/types/navigation";
import { cn } from "@/utils/cn";

function isNavActive(pathname: string, href: string): boolean {
  if (href === "/dashboard") {
    return pathname === "/dashboard";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

type SidebarNavProps = {
  items: readonly NavItem[];
  collapsed: boolean;
  depth?: number;
  /** e.g. close mobile drawer after navigation */
  onNavigate?: () => void;
};

export function SidebarNav({
  items,
  collapsed,
  depth = 0,
  onNavigate,
}: SidebarNavProps) {
  const pathname = usePathname();
  const tr = useT();
  const t = (key: string, fallback: string) => {
    const v = tr(key);
    return v === key ? fallback : v;
  };

  return (
    <ul
      className={cn(
        "flex flex-col gap-1",
        depth > 0 && "ml-5 mt-1 border-l border-sidebar-border pl-3",
      )}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = isNavActive(pathname, item.href);
        const hasChildren = item.children !== undefined && item.children.length > 0;

        return (
          <li key={item.id}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              title={collapsed ? t(`nav.${item.id}`, item.label) : undefined}
              aria-label={collapsed ? t(`nav.${item.id}`, item.label) : undefined}
              onClick={() => onNavigate?.()}
              className={cn(
                "flex min-h-10 touch-manipulation items-center gap-3 rounded-lg border border-transparent px-4 py-2 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring motion-reduce:transition-none",
                active
                  ? "border-sidebar-primary/10 bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                "overflow-hidden",
                collapsed && "gap-0",
              )}
            >
              <Icon
                className={cn("size-[18px] shrink-0", active ? "text-sidebar-primary" : "text-sidebar-foreground/50")}
                strokeWidth={1.6}
                aria-hidden
              />
                <span data-sidebar-label aria-hidden={collapsed} className="flex min-w-0 flex-1 items-center justify-between gap-2">
                  <span className="truncate">{t(`nav.${item.id}`, item.label)}</span>
                  {item.badgeCount !== undefined && item.badgeCount > 0 ? (
                    <span
                      className={cn(
                        "shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium",
                        "bg-sidebar-primary/10 text-sidebar-primary",
                      )}
                    >
                      {item.badgeCount > 99 ? "99+" : String(item.badgeCount).padStart(2, "0")}
                    </span>
                  ) : null}
                </span>
            </Link>
            {hasChildren && !collapsed ? (
              <SidebarNav
                items={item.children ?? []}
                collapsed={collapsed}
                depth={depth + 1}
                onNavigate={onNavigate}
              />
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
