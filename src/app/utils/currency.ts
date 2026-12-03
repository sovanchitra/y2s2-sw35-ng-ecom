export const USD_TO_KHR_RATE = 4100;

export function usdToKhr(usd: number): number {
  return Math.round(usd * USD_TO_KHR_RATE);
}

export function formatKhr(amount: number): string {
  return `៛${amount.toLocaleString('en-US')}`;
}

export function formatUsdAsKhr(usd: number): string {
  return formatKhr(usdToKhr(usd));
}
