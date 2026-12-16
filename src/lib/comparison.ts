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
    differences: [
      { title: "No 2 TB plan to buy first", body: "Dropbox's paid personal plans start at a fixed 2 TB. With ToteDrive you pay for the gigabytes you store, whether that is 40 GB or 4 TB." },
      { title: "Old files stop costing full price", body: "A Dropbox file costs the same whether you opened it today or three years ago. ToteDrive moves files you stop opening to colder storage on its own, at a lower rate." },
      { title: "No team minimum", body: "Dropbox team plans start at 3 users. ToteDrive has no seat minimum or contract: invite your team as viewers or editors and pay for storage." },
    ],
  },
  {
    key: "google",
    name: "Google Drive",
    slug: "tote-vs-google-drive",
    intro:
      "Google Drive storage comes in fixed plan sizes. ToteDrive charges for the space your files actually use, and less for the files you rarely open.",
    differences: [
      { title: "Your files only, nothing else eating space", body: "Google's storage is shared across Gmail, Drive and Photos, so mail and photos use up the same allowance. ToteDrive storage is just your files." },
      { title: "No jump from 15 GB to a plan", body: "Google gives 15 GB free, then paid plans start at 100 GB. ToteDrive has no steps: the bill grows a gigabyte at a time." },
      { title: "Cheaper for the archive", body: "Google Drive charges the same for a file you open daily and one you have not touched in years. ToteDrive lowers the rate on files you stop opening, so an archive costs far less to keep." },
    ],
  },
  {
    key: "onedrive",
    name: "OneDrive",
    slug: "tote-vs-onedrive",
    intro:
      "OneDrive storage comes in fixed plan sizes. ToteDrive charges for the space your files actually use, and less for the files you rarely open.",
    differences: [
      { title: "Storage without the software bundle", body: "Microsoft sells OneDrive space inside Microsoft 365 plans, with no storage-only plan to pay for just the space. ToteDrive is only storage, and only what you use." },
      { title: "No fixed 100 GB or 1 TB step", body: "OneDrive space comes in the sizes its plans set. With ToteDrive you start at your first gigabyte and add files as you go." },
      { title: "Old files get cheaper", body: "OneDrive has one price for every file in your plan. ToteDrive moves files you stop opening to colder storage automatically, at a lower rate." },
    ],
  },
  {
    key: "wetransfer",
    name: "WeTransfer",
    slug: "tote-vs-wetransfer",
    intro:
      "WeTransfer plans are built around how much you send each month, and transfers expire. ToteDrive keeps your files until you delete them, and charges for the space they use.",
    differences: [
      { title: "Files stay until you delete them", body: "WeTransfer links on the free plan last up to 3 days, then the files are gone. On ToteDrive a shared file stays put, and you decide when access ends." },
      { title: "Share a whole folder, and take it back", body: "Send a link to a file or folder, as viewer or editor, and revoke it any time. Recipients can use Shared with me instead of hunting for an email." },
      { title: "Pay for storage, not for sending", body: "WeTransfer paid plans are priced by how much you transfer each month. ToteDrive is priced by the space you store and how often you open it, so one big delivery does not force a plan." },
    ],
  },
  {
    key: "mega",
    name: "Mega",
    slug: "tote-vs-mega",
    intro:
      "Mega sells storage in fixed plan sizes, with a flexible plan that starts at 3 TB. ToteDrive charges for the space your files actually use, from the first gigabyte.",
    differences: [
      { title: "Pay from the first gigabyte", body: "Mega's flexible plan starts at 3 TB, and its other plans are fixed sizes. ToteDrive has no starting size: store 50 GB and pay for 50 GB." },
      { title: "No monthly transfer allowance to watch", body: "Mega's plans come with a monthly transfer quota. ToteDrive's bill follows what you store and how often you open files, with no transfer allowance to plan around." },
      { title: "Built for teams that share", body: "Share with colleagues by email or link, set viewer or editor access, and revoke it. Sign in with Tezzeract SSO, and let super admins see every folder." },
    ],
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
