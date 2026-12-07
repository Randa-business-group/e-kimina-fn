export type AuditLogAction =
  | "LOAN_APPROVED_BY_ADMIN"
  | "LOAN_APPROVED_BY_TREASURER"
  | "LOAN_REJECTED"
  | "MANUAL_PAYMENT_CONFIRMED"
  | "MANUAL_PAYMENT_REJECTED";

export type GroupAuditLogRow = {
  id: string;
  groupId: string;
  groupName: string;
  action: AuditLogAction;
  actorUserId: string | null;
  actorName: string;
  targetUserId: string;
  targetName: string;
  amount: number;
  currency: string;
  reason: string | null;
  at: string;
};

