// Local mock checkout & Nova Scotia HST calculator.
// Replace chargeCard/refundCard with live Clover API calls when credentials are ready.

export const NS_HST_RATE = 0.14;

export interface PriceBreakdown {
  subtotal: number;
  discount: number;
  hst: number;
  total: number;
}

export function roundMoney(amount: number): number {
  return Math.round(amount * 100) / 100;
}

export function calculateBookingPrice(
  programId: string,
  unitPrice: number,
  participants: number
): PriceBreakdown {
  if (programId === "therapeutic-support") {
    return { subtotal: 0, discount: 0, hst: 0, total: 0 };
  }
  const subtotal = roundMoney(unitPrice * participants);
  const discount =
    programId === "sensory-play" && participants >= 2
      ? roundMoney(subtotal * 0.1)
      : 0;
  const taxable = roundMoney(subtotal - discount);
  const hst = roundMoney(taxable * NS_HST_RATE);
  const total = roundMoney(taxable + hst);
  return { subtotal, discount, hst, total };
}

export function calculateWithHst(subtotal: number): {
  subtotal: number;
  hst: number;
  total: number;
} {
  const cleanSub = roundMoney(subtotal);
  const hst = roundMoney(cleanSub * NS_HST_RATE);
  return { subtotal: cleanSub, hst, total: roundMoney(cleanSub + hst) };
}

export async function mockCloverCharge(amount: number, description: string) {
  const transactionId = `CLV-SIM-${Date.now().toString(36).toUpperCase()}`;
  return {
    provider: "clover-mock",
    status: "succeeded" as const,
    transactionId,
    amount: roundMoney(amount),
    description,
  };
}

export async function mockCloverRefund(bookingId: string, amount: number) {
  return {
    provider: "clover-mock",
    status: "refunded" as const,
    refundId: `CLV-REF-${Date.now().toString(36).toUpperCase()}`,
    bookingId,
    amount: roundMoney(amount),
  };
}
