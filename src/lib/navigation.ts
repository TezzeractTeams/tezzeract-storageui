// The main navigation's two menus. Each item is its own link: when a page is built for an item,
// change its href here and the navbar (desktop panel and phone menu) follows.

export interface NavItem {
  label: string;
  href: string;
  /** Shows a "Soon" tag: the feature is planned but not in the product yet. */
  soon?: boolean;
}

export interface NavGroup {
  heading: string;
  items: NavItem[];
}

export interface NavMenu {
  id: "product" | "solutions";
  label: string;
  /** If set, clicking the menu's name goes here (the dropdown still opens on hover). */
  href?: string;
  groups: NavGroup[];
}

/** Where items without their own page go for now. */
const CONTACT = "/contact";

export const NAV_MENUS: NavMenu[] = [
  {
    id: "product",
    label: "Product",
    href: "/features",
    groups: [
      {
        heading: "Use cases",
        items: [
          { label: "Store large files", href: "/solutions/send-large-files" },
          { label: "Share files", href: "/product/share-files" },
          { label: "Archive old files", href: "/solutions/file-archive-storage" },
        ],
      },
      {
        heading: "Features",
        items: [
          { label: "AI Search", href: CONTACT, soon: true },
          { label: "Store in a selected region", href: CONTACT, soon: true },
          { label: "Collaborate", href: "/product/collaborate" },
          { label: "Organize", href: "/product/organize" },
        ],
      },
      {
        heading: "Compare",
        items: [
          { label: "vs OneDrive", href: "/features/tote-vs-onedrive" },
          { label: "vs Google Drive", href: "/features/tote-vs-google-drive" },
          { label: "vs Dropbox", href: "/features/tote-vs-dropbox" },
          { label: "vs WeTransfer", href: "/features/tote-vs-wetransfer" },
          { label: "vs Mega", href: "/features/tote-vs-mega" },
        ],
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    groups: [
      {
        heading: "Teams",
        items: [
          { label: "Creative", href: "/solutions/teams/creative" },
          { label: "Production", href: "/solutions/teams/production" },
          { label: "Marketing", href: "/solutions/teams/marketing" },
          { label: "Operations", href: "/solutions/teams/operations" },
          { label: "Sales", href: "/solutions/teams/sales" },
          { label: "Technology", href: "/solutions/teams/technology" },
          { label: "Development / IT", href: "/solutions/teams/it" },
          { label: "HR", href: "/solutions/teams/hr" },
        ],
      },
      {
        heading: "Industries",
        items: [
          { label: "Technology", href: "/solutions/industries/technology" },
          { label: "Creative", href: "/solutions/creative-studios" },
          { label: "Media", href: "/solutions/industries/media" },
          { label: "AV Production", href: "/solutions/industries/av-production" },
          { label: "Professional Services", href: "/solutions/industries/professional-services" },
          { label: "Education", href: "/solutions/industries/education" },
          { label: "Construction / Architecture", href: "/solutions/architecture-construction" },
        ],
      },
      {
        heading: "Who it's for",
        items: [
          { label: "Small business", href: "/solutions/small-business" },
          { label: "Freelancers", href: "/solutions/freelancers" },
          { label: "Enterprise", href: "/solutions/enterprise" },
        ],
      },
    ],
  },
];

/** Plain links in the top bar, in order around the two menus. */
export const NAV_LINKS = {
  before: [{ label: "Home", href: "/" }],
  between: [{ label: "Pricing", href: "/pricing" }],
  after: [
    { label: "Company", href: "/company" },
    { label: "Contact", href: "/contact" },
  ],
};
