// Placeholder per-GB monthly rates until real pricing is confirmed.
// Plain module (not "use client") so server-rendered pages can calculate with it too.
export const TIERS = [
  { id: "rarely", label: "Rarely", hint: "Backups and archives", rate: 0.005 },
  { id: "sometimes", label: "Sometimes", hint: "Everyday documents", rate: 0.012 },
  { id: "often", label: "Often", hint: "Active project files", rate: 0.02 },
] as const;

export type TierId = (typeof TIERS)[number]["id"];

export function formatGb(gb: number) {
  return gb >= 1000 ? `${(gb / 1000).toFixed(gb % 1000 === 0 ? 0 : 1)} TB` : `${gb} GB`;
}
