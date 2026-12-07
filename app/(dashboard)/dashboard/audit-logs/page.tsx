"use client";

import { useMemo, useState } from "react";
import { useQueries } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fetchGroup } from "@/lib/api/groups-api";
import { groupKeys } from "@/lib/query/group-keys";
import { useGroupsQuery } from "@/lib/query/groups-queries";
import { useGroupAuditLogsQuery } from "@/lib/query/audit-logs-queries";
import { ROLE } from "@/types/enum";

function actionLabel(action: string) {
  switch (action) {
    case "LOAN_APPROVED_BY_ADMIN":
      return "Loan approved (admin)";
    case "LOAN_APPROVED_BY_TREASURER":
      return "Loan approved (treasurer)";
    case "LOAN_REJECTED":
      return "Loan rejected";
    case "MANUAL_PAYMENT_CONFIRMED":
      return "Manual payment confirmed";
    case "MANUAL_PAYMENT_REJECTED":
      return "Manual payment rejected";
    default:
      return action;
  }
}

export default function AuditLogsPage() {
  const groupsQ = useGroupsQuery("mine");
  const [chosenGroupId, setChosenGroupId] = useState("");

  const detailQueries = useQueries({
    queries: (groupsQ.data ?? []).map((g) => ({
      queryKey: groupKeys.detail(g.id),
      queryFn: () => fetchGroup(g.id),
      enabled: Boolean(groupsQ.data?.length),
    })),
  });

  const adminGroupIds = useMemo(() => {
    const set = new Set<string>();
    for (const q of detailQueries) {
      if (q.data?.myRole === ROLE.GROUP_ADMIN) set.add(q.data.id);
    }
    return set;
  }, [detailQueries]);

  const adminGroups = useMemo(
    () => (groupsQ.data ?? []).filter((g) => adminGroupIds.has(g.id)),
    [groupsQ.data, adminGroupIds],
  );
  const selectedGroupId = useMemo(() => {
    if (chosenGroupId && adminGroups.some((g) => g.id === chosenGroupId)) {
      return chosenGroupId;
    }
    return adminGroups[0]?.id ?? "";
  }, [chosenGroupId, adminGroups]);

  const auditQ = useGroupAuditLogsQuery(selectedGroupId, 200);

  if (groupsQ.isLoading) {
    return (
      <main className="flex min-h-[50vh] items-center justify-center bg-bg-muted/30">
        <Loader2 className="size-8 animate-spin text-text-muted" />
      </main>
    );
  }

  if (groupsQ.isError || !groupsQ.data) {
    return (
      <main className="min-h-screen bg-bg-muted/30 py-6">
        <div className="container mx-auto max-w-6xl px-4">
          <p className="text-destructive">{groupsQ.error?.message ?? "Could not load your groups."}</p>
        </div>
      </main>
    );
  }

  if (adminGroups.length === 0) {
    return (
      <main className="min-h-screen bg-bg-muted/30 py-6">
        <div className="container mx-auto max-w-6xl px-4 text-text-muted">
          Audit logs are available only for groups where you are a group admin.
        </div>
      </main>
    );
  }

  const logs = auditQ.data ?? [];

  return (
    <main className="min-h-screen bg-bg-muted/30 py-6">
      <div className="container mx-auto max-w-6xl space-y-6 px-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-text">Audit logs</h1>
            <p className="mt-1 text-sm text-text-muted">
              Track approvals and manual-payment decisions for groups you manage.
            </p>
          </div>
          <div className="w-full max-w-xs">
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-text-muted">Group filter</p>
            <Select value={selectedGroupId} onValueChange={setChosenGroupId}>
              <SelectTrigger className="border-border bg-bg">
                <SelectValue placeholder="Select group" />
              </SelectTrigger>
              <SelectContent>
                {adminGroups.map((g) => (
                  <SelectItem key={g.id} value={g.id}>
                    {g.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {auditQ.isLoading ? (
          <div className="flex items-center gap-2 rounded-(--radius) border border-border bg-bg px-4 py-3 text-sm text-text-muted">
            <Loader2 className="size-4 animate-spin" />
            Loading audit logs…
          </div>
        ) : auditQ.isError ? (
          <p className="text-sm text-destructive">{auditQ.error?.message ?? "Could not load audit logs."}</p>
        ) : logs.length === 0 ? (
          <div className="rounded-(--radius) border border-border bg-bg p-8 text-center text-text-muted">
            No audit logs found for this group.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-(--radius) border border-border bg-bg">
            <table className="w-full min-w-[920px] text-sm">
              <thead className="border-b border-border bg-bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-text-muted">When</th>
                  <th className="px-4 py-3 text-left text-text-muted">Action</th>
                  <th className="px-4 py-3 text-left text-text-muted">Actor</th>
                  <th className="px-4 py-3 text-left text-text-muted">Target member</th>
                  <th className="px-4 py-3 text-right text-text-muted">Amount</th>
                  <th className="px-4 py-3 text-left text-text-muted">Reason</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((row) => (
                  <tr key={row.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-3 text-text-muted">{new Date(row.at).toLocaleString()}</td>
                    <td className="px-4 py-3 text-text">{actionLabel(row.action)}</td>
                    <td className="px-4 py-3 text-text">{row.actorName}</td>
                    <td className="px-4 py-3 text-text">{row.targetName}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-text">
                      {row.amount.toLocaleString()} {row.currency}
                    </td>
                    <td className="px-4 py-3 text-text-muted">{row.reason?.trim() || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}

