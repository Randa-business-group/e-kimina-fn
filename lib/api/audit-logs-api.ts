import { z } from "zod";
import { apiClient } from "@/lib/api/api-client";
import { ApiError } from "@/lib/query/query-client";
import type { GroupAuditLogRow } from "@/types/audit-log";
import type { JsonValue } from "@/types/json";

const groupAuditLogRowSchema: z.ZodType<GroupAuditLogRow> = z.object({
  id: z.string(),
  groupId: z.string(),
  groupName: z.string(),
  action: z.enum([
    "LOAN_APPROVED_BY_ADMIN",
    "LOAN_APPROVED_BY_TREASURER",
    "LOAN_REJECTED",
    "MANUAL_PAYMENT_CONFIRMED",
    "MANUAL_PAYMENT_REJECTED",
  ]),
  actorUserId: z.string().nullable(),
  actorName: z.string(),
  targetUserId: z.string(),
  targetName: z.string(),
  amount: z.number(),
  currency: z.string(),
  reason: z.string().nullable(),
  at: z.string(),
});

export async function fetchGroupAuditLogs(args: {
  groupId?: string;
  limit?: number;
}): Promise<GroupAuditLogRow[]> {
  const sp = new URLSearchParams();
  if (args.groupId) sp.set("groupId", args.groupId);
  if (args.limit != null) sp.set("limit", String(args.limit));
  const qs = sp.toString();
  const raw = (await apiClient.get(
    `/groups/audit-logs${qs ? `?${qs}` : ""}`,
  )) as JsonValue;
  const parsed = z.array(groupAuditLogRowSchema).safeParse(raw);
  if (!parsed.success) {
    throw new ApiError(500, "Invalid audit logs response from server", raw);
  }
  return parsed.data;
}

