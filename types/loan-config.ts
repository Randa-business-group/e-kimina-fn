/** Matches `LoanConfigResponseDto` from `GET /groups/:id/loan-config` (or `null` when not configured). */
export type LoanConfig = {
  id: string;
  groupId: string;
  interestRate: number;
  repaymentPeriodDays: number;
  allowExceedContribution: boolean;
  maxLoanMultiplier: number | null;
  exceedContributionAmount: number | null;
  allowPartialPayments: boolean;
  penaltyRate: number | null;
  gracePeriodDays: number;
  createdAt: string;
  updatedAt: string;
};

/** Request body for `PUT /groups/:id/loan-config` — same shape as `UpsertLoanConfigDto`. */
export type UpsertLoanConfigRequest = {
  interestRate: number;
  repaymentPeriodDays: number;
  allowExceedContribution: boolean;
  /** Fixed amount added to contribution when exceed mode is enabled. */
  exceedContributionAmount?: number;
  allowPartialPayments: boolean;
  /** Omitted to disable; maps to `null` in the database. */
  penaltyRate?: number;
  gracePeriodDays: number;
};
