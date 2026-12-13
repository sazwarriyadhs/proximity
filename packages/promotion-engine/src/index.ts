import { randomBytes } from "node:crypto";

export type PromotionRules = Record<string, unknown>;

export interface CouponPolicy {
  validityMinutes: number;
  maxRedemptionsPerCustomer: number;
}

function positiveInteger(value: unknown, fallback: number): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value <= 0) {
    return fallback;
  }

  return value;
}

export function getCouponPolicy(
  rules: PromotionRules | null | undefined,
  defaultValidityMinutes = 30,
): CouponPolicy {
  return {
    validityMinutes: positiveInteger(
      rules?.couponValidityMinutes,
      defaultValidityMinutes,
    ),
    maxRedemptionsPerCustomer: positiveInteger(
      rules?.maxRedemptionsPerCustomer,
      1,
    ),
  };
}

export function generateCouponCode(prefix = "PXM"): string {
  const normalizedPrefix = prefix
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 8);

  const randomPart = randomBytes(6).toString("hex").toUpperCase();

  return `${normalizedPrefix || "PXM"}-${randomPart}`;
}

export function isPromotionWithinSchedule(
  startsAt: Date | null,
  endsAt: Date | null,
  now = new Date(),
): boolean {
  if (startsAt && startsAt.getTime() > now.getTime()) {
    return false;
  }

  if (endsAt && endsAt.getTime() < now.getTime()) {
    return false;
  }

  return true;
}
