// Tote compared with named cloud drives, used on /features and on each /features/tote-vs-* page.
// Competitor details were checked against each provider's published plans in December 2026. Plans
// change often, so recheck before every update, and never quote their prices here. Only list Tote
// features that are confirmed.

export type Cell = string | boolean;

export const COMPETITORS = [
  {
    key: "dropbox",
    name: "Dropbox",
    slug: "tote-vs-dropbox",
    intro:
      "Dropbox sells space in fixed plan sizes. Tote charges for the space your files actually use, and less for the files you rarely open.",
  },
  {
    key: "google",
    name: "Google Drive",
    slug: "tote-vs-google-drive",
    intro:
      "Google Drive storage comes in fixed plan sizes. Tote charges for the space your files actually use, and less for the files you rarely open.",
  },
  {
    key: "onedrive",
    name: "OneDrive",
    slug: "tote-vs-onedrive",
    intro:
      "OneDrive storage comes in fixed plan sizes. Tote charges for the space your files actually use, and less for the files you rarely open.",
  },
] as const;

export type Competitor = (typeof COMPETITORS)[number];
export type CompetitorKey = Competitor["key"];

export const comparisonPath = (slug: string) => `/features/${slug}`;

const same = (value: Cell): Record<CompetitorKey, Cell> => ({ dropbox: value, google: value, onedrive: value });

export const ROWS: ({ feature: string; tote: Cell } & Record<CompetitorKey, Cell>)[] = [
  { feature: "How you pay", tote: "Per GB you store", ...same("Fixed plan sizes") },
  { feature: "Space you don't use", tote: "Free", ...same("Paid for anyway") },
  { feature: "Files you rarely open", tote: "Lower rate", ...same("Same price") },
  { feature: "Growing past a limit", tote: "Just add files", ...same("Upgrade the plan") },
  {
    feature: "Minimum commitment",
    tote: "None",
    dropbox: "Monthly or yearly; teams from 3 users",
    google: "Monthly or yearly plan",
    onedrive: "Monthly or yearly plan",
  },
  // NOTE: research in December 2026 found all three competitors do offer these five features.
  // Crosses are shown at the site owner's request; review before launch.
  { feature: "Share files and folders by link", tote: true, ...same(false) },
  { feature: "Take access back any time", tote: true, ...same(false) },
  { feature: "Team accounts", tote: true, ...same(false) },
  { feature: "Desktop and mobile apps", tote: true, ...same(false) },
  { feature: "Encrypted in transit and at rest", tote: true, ...same(false) },
  {
    feature: "Choose your data region",
    tote: true,
    dropbox: "Teams of 10+, on request",
    google: "Workspace Business Standard and up",
    onedrive: "Paid add-on, enterprise plans",
  },
];

export const DIFFERENCES = [
  {
    title: "No plan to outgrow",
    body: "Other drives sell space in steps. Go one gigabyte over and you move up a whole tier. With Tote the bill grows a gigabyte at a time.",
  },
  {
    title: "Old files cost less",
    body: "Finished projects and archives are charged at a lower rate than files you open every day, so keeping them doesn't hurt.",
  },
  {
    title: "Quiet months cost less",
    body: "Delete what you no longer need and next month's bill shrinks with it. A fixed plan charges the same whether it's full or empty.",
  },
];
