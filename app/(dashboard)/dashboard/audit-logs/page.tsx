"use client";

import { PageSkeleton } from "@/components/ui/loading-skeleton";
import { useMemo, useState } from "react";
import { useQueries } from "@tanstack/react-query";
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
import { AuditLog } from "@/components/admin/audit-log";
import { ROLE } from "@/types/enum";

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

  if (groupsQ.isLoading || detailQueries.some((query) => query.isLoading)) {
    return <PageSkeleton variant="table" />;
  }

  if (groupsQ.isError || !groupsQ.data) {
    return (
      <main className="min-h-screen bg-bg-muted/30 py-6">
        <div className="w-full min-w-0">
          <p className="text-destructive">{groupsQ.error?.message ?? "Could not load your groups."}</p>
        </div>
      </main>
    );
  }

  if (adminGroups.length === 0) {
    return (
      <main className="min-h-screen bg-bg-muted/30 py-6">
        <div className="w-full min-w-0 text-text-muted">
          Audit logs are available only for groups where you are a group admin.
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg-muted/30 py-6">
      <div className="w-full min-w-0 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-text">Audit logs</h1>
            <p className="mt-1 text-sm text-text-muted">
              Track changes and decisions for groups you manage.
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

        <AuditLog key={selectedGroupId} groupId={selectedGroupId} />
      </div>
    </main>
  );
}

