"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchGroupAuditLogs } from "@/lib/api/audit-logs-api";
import { ApiError } from "@/lib/query/query-client";
import type { GroupAuditLogRow } from "@/types/audit-log";

export function useGroupAuditLogsQuery(groupId: string, limit = 100) {
  return useQuery<GroupAuditLogRow[], ApiError>({
    queryKey: ["groups", "audit-logs", groupId || "__all__", limit],
    queryFn: () =>
      fetchGroupAuditLogs({
        groupId: groupId || undefined,
        limit,
      }),
  });
}

