// ToteDrive compared with named cloud drives, used on /features and on each /features/tote-vs-* page.
// Competitor details were checked against each provider's published plans in December 2026. Plans
// change often, so recheck before every update, and never quote their prices here. Only list ToteDrive
// features that are confirmed.

export type Cell = string | boolean;

export const COMPETITORS = [
  {
    key: "dropbox",
    name: "Dropbox",
    slug: "tote-vs-dropbox",
    intro:
      "Dropbox sells space in fixed plan sizes. ToteDrive charges for the space your files actually use, and less for the files you rarely open.",
  },
  {
    key: "google",
    name: "Google Drive",
    slug: "tote-vs-google-drive",
    intro:
      "Google Drive storage comes in fixed plan sizes. ToteDrive charges for the space your files actually use, and less for the files you rarely open.",
  },
  {
    key: "onedrive",
    name: "OneDrive",
    slug: "tote-vs-onedrive",
    intro:
      "OneDrive storage comes in fixed plan sizes. ToteDrive charges for the space your files actually use, and less for the files you rarely open.",
  },
  {
    key: "wetransfer",
    name: "WeTransfer",
    slug: "tote-vs-wetransfer",
    intro:
      "WeTransfer plans are built around how much you send each month, and transfers expire. ToteDrive keeps your files until you delete them, and charges for the space they use.",
  },
  {
    key: "mega",
    name: "Mega",
    slug: "tote-vs-mega",
    intro:
      "Mega sells storage in fixed plan sizes, with a flexible plan that starts at 3 TB. ToteDrive charges for the space your files actually use, from the first gigabyte.",
  },
] as const;

export type Competitor = (typeof COMPETITORS)[number];
export type CompetitorKey = Competitor["key"];

export const comparisonPath = (slug: string) => `/features/${slug}`;

const same = (value: Cell): Record<CompetitorKey, Cell> => ({
  dropbox: value,
  google: value,
  onedrive: value,
  wetransfer: value,
  mega: value,
});

export const ROWS: ({ feature: string; tote: Cell } & Record<CompetitorKey, Cell>)[] = [
  {
    feature: "How you pay",
    tote: "Per GB you store",
    ...same("Fixed plan sizes"),
    wetransfer: "Monthly plans by how much you send",
    mega: "Plan sizes, or flexible from 3 TB",
  },
  {
    feature: "Space you don't use",
    tote: "Free",
    ...same("Paid for anyway"),
    wetransfer: "Monthly allowance, paid for anyway",
  },
  {
    feature: "Files you stop opening",
    tote: "Cheaper automatically",
    ...same("Same price"),
    wetransfer: "Transfers expire on most plans",
  },
  {
    feature: "Growing past a limit",
    tote: "Just add files",
    ...same("Upgrade the plan"),
    mega: "Upgrade, or pay per extra TB",
  },
  {
    feature: "Minimum commitment",
    tote: "None",
    dropbox: "Monthly or yearly; teams from 3 users",
    google: "Monthly or yearly plan",
    onedrive: "Monthly or yearly plan",
    wetransfer: "Monthly or yearly; teams from 2 users",
    mega: "Monthly or yearly plan",
  },
  // Everyday features all four have, shown honestly.
  { feature: "Share files and folders by link", tote: true, ...same(true) },
  { feature: "Restore deleted files", tote: true, ...same(true), wetransfer: "Paid plans recover expired transfers" },
  { feature: "Encrypted in transit and at rest", tote: true, ...same(true), wetransfer: "Varies by plan" },
];

export const DIFFERENCES = [
  {
    title: "No plan to outgrow",
    body: "Other drives sell space in steps. Go one gigabyte over and you move up a whole tier. With ToteDrive the bill grows a gigabyte at a time.",
  },
  {
    title: "Old files cost less",
    body: "Stop opening a file and it moves to colder storage on its own, at a lower rate. No sorting, no settings.",
  },
  {
    title: "Quiet months cost less",
    body: "Delete what you no longer need and next month's bill shrinks with it. A fixed plan charges the same whether it's full or empty.",
  },
];
