export const USD_TO_KHR_RATE = 4100;

export function usdToKhr(usdPrice: string): number {
  const usd = Number.parseFloat(usdPrice.replace(/[^0-9.]/g, ''));
  return Math.round(usd * USD_TO_KHR_RATE);
}

export function formatKhr(amount: number): string {
  return `៛${amount.toLocaleString('en-US')}`;
}

export function formatUsdAsKhr(usdPrice: string): string {
  return formatKhr(usdToKhr(usdPrice));
}
