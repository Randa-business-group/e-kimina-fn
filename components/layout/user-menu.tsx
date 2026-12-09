"use client";

import { useT } from "@/lib/i18n/i18n-context";
import Link from "next/link";
import { LogOut, MoreVertical, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/lib/auth/auth-context";
import { toastSignedOut } from "@/lib/auth-toast";
import { useMediaQuery } from "@/lib/hooks/use-media-query";
import { cn } from "@/utils/cn";

type UserMenuProps = {
  collapsed: boolean;
  onNavigate?: () => void;
};

export function UserMenu({ collapsed, onNavigate }: UserMenuProps) {
  const { user, logout } = useAuth();
  const t = useT();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          className={cn(
            "h-14 w-full justify-start gap-2.5 overflow-hidden rounded-lg border border-sidebar-border bg-sidebar-accent/30 p-2 text-left text-sidebar-foreground shadow-sm hover:bg-sidebar-accent focus-visible:ring-sidebar-ring/30 data-[state=open]:bg-sidebar-accent",
            collapsed && "gap-0",
          )}
          title={collapsed ? `${user.fullName} — ${user.email}` : undefined}
          aria-label={`${user.fullName} — ${user.email}`}
        >
          <Avatar
            src={user.image ?? undefined}
            alt=""
            fallback={user.fullName}
            size="sm"
            className="rounded-md bg-none bg-sidebar-primary/10 text-sidebar-primary ring-0"
          />
          <span data-sidebar-label aria-hidden={collapsed} className="flex min-w-0 flex-1 items-center gap-2">
              <span className="min-w-0 flex-1 text-left">
                <span className="block truncate text-[13px] font-medium leading-5">{user.fullName}</span>
                <span className="block truncate text-[11px] font-normal leading-4 text-sidebar-foreground/55">{user.email}</span>
              </span>
              <MoreVertical className="size-4 shrink-0 text-sidebar-foreground/50" aria-hidden />
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-64 max-w-[calc(100vw-2rem)] rounded-xl border-sidebar-border bg-sidebar p-1.5 text-sidebar-foreground shadow-xl"
        align="end"
        side={isDesktop ? "right" : "top"}
        sideOffset={12}
        collisionPadding={12}
      >
        <DropdownMenuLabel className="px-3 py-2.5 font-normal">
          <div className="flex flex-col space-y-1">
            <p className="truncate text-sm font-medium">{user.fullName}</p>
            <p className="truncate text-xs text-sidebar-foreground/55">{user.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="mx-1 bg-sidebar-border" />
        <DropdownMenuItem
          asChild
          className="min-h-10 cursor-pointer rounded-lg text-sidebar-foreground focus:bg-sidebar-accent"
        >
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-2"
            onClick={() => onNavigate?.()}
          >
            <User className="size-4" />
            {t("shell.myProfile")}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="min-h-10 cursor-pointer rounded-lg text-sidebar-foreground focus:bg-sidebar-accent">
          <Link href="/dashboard/settings" className="flex items-center gap-2" onClick={() => onNavigate?.()}>
            <Settings className="size-4" />
            {t("nav.settings")}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="mx-1 bg-sidebar-border" />
        <DropdownMenuItem
          className="min-h-10 cursor-pointer rounded-lg text-error focus:bg-sidebar-accent focus:text-error"
          onSelect={() => {
            toastSignedOut();
            void logout();
          }}
        >
          <LogOut className="size-4" />
          {t("shell.signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
