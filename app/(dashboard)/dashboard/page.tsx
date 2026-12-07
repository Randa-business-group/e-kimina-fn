"use client";

import Link from "next/link";
import { ArrowRight, Loader2, Users, Wallet } from "lucide-react";
import { useProfileQuery } from "@/lib/auth/auth-queries";
import { useGroupsQuery } from "@/lib/query/groups-queries";
import {
  useUserFinanceHistoryQuery,
  useUserFinanceSummaryQuery,
  useUserFinanceUpcomingQuery,
} from "@/lib/query/user-finance-queries";
import { formatCurrency } from "@/lib/transactions-utils";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function getFirstName(fullName: string) {
  return fullName.trim().split(/\s+/)[0] ?? "Member";
}

export default function DashboardPage() {
  const profileQ = useProfileQuery();
  const groupsQ = useGroupsQuery("mine");
  const summaryQ = useUserFinanceSummaryQuery();
  const upcomingQ = useUserFinanceUpcomingQuery();
  const historyQ = useUserFinanceHistoryQuery(1, 6);

  const loading =
    profileQ.isLoading || groupsQ.isLoading || summaryQ.isLoading || upcomingQ.isLoading;

  if (loading) {
    return (
      <main className="flex min-h-[50vh] items-center justify-center bg-bg-muted/30">
        <Loader2 className="size-8 animate-spin text-text-muted" />
      </main>
    );
  }

  const user = profileQ.data;
  const groupBalances = summaryQ.data?.groupBalances ?? [];
  const penalties = summaryQ.data?.penaltyBalances ?? [];
  const upcoming = upcomingQ.data?.items ?? [];
  const recentTx = historyQ.data?.items ?? [];

  const totalSavings = groupBalances.reduce((s, g) => s + g.totalContributed, 0);
  const totalPenalty = penalties.reduce((s, p) => s + p.amount, 0);
  const dueContribution = upcoming
    .filter((p) => p.type === "CONTRIBUTION" && p.status !== "PENDING_CONFIRMATION")
    .reduce((s, p) => s + p.amount, 0);
  const dueInstallment = upcoming
    .filter((p) => p.type === "LOAN_REPAYMENT" && p.status !== "PENDING_CONFIRMATION")
    .reduce((s, p) => s + p.amount, 0);
  const totalDue = dueContribution + dueInstallment + totalPenalty;
  const overdueCount = upcoming.filter((p) => p.status === "OVERDUE").length;
  const activeGroups = groupsQ.data?.length ?? 0;
  const currency =
    groupBalances[0]?.currency ?? upcoming[0]?.currency ?? penalties[0]?.currency ?? "RWF";

  const donut = [
    { label: "Contribution", value: dueContribution, color: "#14B8A6" },
    { label: "Fine", value: totalPenalty, color: "#EF4444" },
    { label: "Installment", value: dueInstallment, color: "#F59E0B" },
  ];
  const totalDonut = donut.reduce((s, d) => s + d.value, 0);

  return (
    <main className="min-h-screen w-full bg-bg-muted/30 px-4 py-8 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-sm font-medium text-text-muted">
              {getGreeting()} 👋
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-text md:text-4xl">
              Welcome back, <span className="text-primary">{getFirstName(user?.fullName ?? "")}</span>
            </h1>
            <p className="mt-1 text-sm text-text-muted">
              Here&apos;s your real savings overview.
            </p>
          </div>
          <div className="rounded-sm border border-border bg-bg px-4 py-2 text-sm font-medium text-text-muted">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>

        {totalPenalty > 0 && (
          <div className="rounded-(--radius) border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            You have outstanding fines of {formatCurrency(totalPenalty, currency)}. This is included in your total due.
          </div>
        )}
        {dueInstallment > 0 && (
          <div className="rounded-(--radius) border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-600">
            You have active loan repayment dues: {formatCurrency(dueInstallment, currency)}.
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <div className="xl:col-span-2 space-y-4">
            <div className="rounded-(--radius) border border-border bg-bg p-5">
              <p className="text-sm text-text-muted">My savings</p>
              <p className="mt-2 text-4xl font-bold text-text">{formatCurrency(totalSavings, currency)}</p>
              <p className="mt-1 text-xs text-text-muted">
                Active in {activeGroups} group{activeGroups === 1 ? "" : "s"}
              </p>
            </div>

            <div className="rounded-(--radius) border border-border bg-bg p-5">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-semibold text-text">Total due breakdown</p>
                <p className="text-xl font-bold text-text">{formatCurrency(totalDue, currency)}</p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-[180px,1fr]">
                <DonutChart items={donut} total={totalDonut} />
                <div className="space-y-2">
                  {donut.map((d) => (
                    <div key={d.label} className="flex items-center justify-between text-sm">
                      <span className="inline-flex items-center gap-2 text-text-muted">
                        <span className="size-2 rounded-full" style={{ backgroundColor: d.color }} />
                        {d.label}
                      </span>
                      <span className="font-semibold text-text">{formatCurrency(d.value, currency)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-(--radius) border border-border bg-bg p-5">
              <p className="mb-4 font-semibold text-text">Recent transactions</p>
              {recentTx.length === 0 ? (
                <p className="text-sm text-text-muted">No transactions yet.</p>
              ) : (
                <div className="space-y-2">
                  {recentTx.slice(0, 5).map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
                      <div className="min-w-0">
                        <p className="truncate text-text">{tx.description}</p>
                        <p className="text-xs text-text-muted">{tx.groupName}</p>
                      </div>
                      <span className="font-semibold text-text">{formatCurrency(tx.amount, tx.currency)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-(--radius) border border-border bg-bg p-5">
              <p className="mb-4 font-semibold text-text">Contribution by group</p>
              <BarChart items={groupBalances.map((g) => ({ label: g.groupName, value: g.totalContributed }))} />
            </div>

            <div className="rounded-(--radius) border border-border bg-bg p-5">
              <p className="mb-4 font-semibold text-text">Quick actions</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <QuickAction href="/dashboard/deposits" label="Deposit" icon={<Wallet className="size-4" />} />
                <QuickAction href="/dashboard/loans" label="Loans" icon={<ArrowRight className="size-4" />} />
                <QuickAction href="/dashboard/groups" label="Groups" icon={<Users className="size-4" />} />
              </div>
            </div>

            <div className="rounded-(--radius) border border-border bg-bg p-5">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-semibold text-text">Upcoming payments</p>
                {overdueCount > 0 ? (
                  <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
                    {overdueCount} overdue
                  </span>
                ) : null}
              </div>
              {upcoming.length === 0 ? (
                <p className="text-sm text-text-muted">You are all caught up.</p>
              ) : (
                <div className="space-y-2">
                  {upcoming.slice(0, 5).map((p) => (
                    <div key={p.id} className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
                      <div className="min-w-0">
                        <p className="truncate text-text">{p.description}</p>
                        <p className="text-xs text-text-muted">{p.groupName}</p>
                      </div>
                      <span className="font-semibold text-text">{formatCurrency(p.amount, p.currency)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function QuickAction({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <Link href={href} className="rounded-md border border-border px-3 py-3 text-text hover:bg-secondary/40">
      <div className="mx-auto mb-1 flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </div>
      <p className="text-xs">{label}</p>
    </Link>
  );
}

function DonutChart({
  items,
  total,
}: {
  items: { label: string; value: number; color: string }[];
  total: number;
}) {
  const radius = 52;
  const stroke = 16;
  const c = 2 * Math.PI * radius;

  if (total <= 0) {
    return (
      <div className="flex size-[140px] items-center justify-center rounded-full border border-border text-xs text-text-muted">
        No due
      </div>
    );
  }

  const chartItems = items.reduce(
    (acc, item) => {
      const len = Math.max(0, c * (item.value / total));
      const offset = acc.length > 0 ? acc[acc.length - 1].offset + acc[acc.length - 1].len : 0;
      acc.push({ ...item, len, offset });
      return acc;
    },
    [] as { label: string; value: number; color: string; len: number; offset: number }[]
  );

  return (
    <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90">
      <circle cx="70" cy="70" r={radius} fill="none" stroke="var(--color-border)" strokeWidth={stroke} />
      {chartItems.map((d) => (
        <circle
          key={d.label}
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke={d.color}
          strokeWidth={stroke}
          strokeDasharray={`${d.len} ${c - d.len}`}
          strokeDashoffset={-d.offset}
          strokeLinecap="butt"
        />
      ))}
    </svg>
  );
}

function BarChart({ items }: { items: { label: string; value: number }[] }) {
  const top = Math.max(1, ...items.map((i) => i.value));
  if (items.length === 0) {
    return <p className="text-sm text-text-muted">No groups yet.</p>;
  }
  return (
    <div className="space-y-2">
      {items.slice(0, 5).map((item) => (
        <div key={item.label} className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="truncate text-text-muted">{item.label}</span>
            <span className="font-medium text-text">{item.value.toLocaleString()}</span>
          </div>
          <div className="h-2 rounded-full bg-secondary">
            <div
              className="h-2 rounded-full bg-primary"
              style={{ width: `${Math.max(6, (item.value / top) * 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}