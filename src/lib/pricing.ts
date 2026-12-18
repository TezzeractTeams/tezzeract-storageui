// ToteDrive's price list: the monthly bill in US dollars at each storage size. Between two sizes the
// price rises in a straight line. 1 TB is 1,000 GB. Nothing is set above the last size.
// Plain module (not "use client") so server-rendered pages can calculate with it too.
export const PRICE_POINTS = [
  { gb: 1, price: 0.0149 },
  { gb: 10, price: 0.149 },
  { gb: 100, price: 1.49 },
  { gb: 1000, price: 9.99 },
  { gb: 2000, price: 14.99 },
  { gb: 10000, price: 79.99 },
] as const;

/** Price of one GB a month for the first 100 GB. */
export const BASE_RATE = PRICE_POINTS[0].price;

/** Monthly bill in US dollars for `gb` stored, up to the last price point. */
export function monthlyPrice(gb: number): number {
  if (gb <= PRICE_POINTS[0].gb) return Math.max(0, gb) * BASE_RATE;
  for (let i = 1; i < PRICE_POINTS.length; i++) {
    const from = PRICE_POINTS[i - 1];
    const to = PRICE_POINTS[i];
    if (gb <= to.gb) return from.price + ((to.price - from.price) * (gb - from.gb)) / (to.gb - from.gb);
  }
  return PRICE_POINTS[PRICE_POINTS.length - 1].price;
}

/** What a size works out at: per GB below 1 TB, per TB from there up. */
export function formatRate(gb: number) {
  const perGb = monthlyPrice(gb) / gb;
  return gb >= 1000 ? `$${(perGb * 1000).toFixed(2)} / TB` : `$${perGb.toFixed(4)} / GB`;
}

export function formatGb(gb: number) {
  return gb >= 1000 ? `${(gb / 1000).toFixed(gb % 1000 === 0 ? 0 : 1)} TB` : `${gb} GB`;
}
