// Content for the /solutions pages. They share one template, so what makes each page worth
// ranking is the writing here: keep it specific to its reader, never a copy with the label swapped.
// Only claim features the product really has.

import type { TierId } from "@/lib/pricing";

export type SolutionGroup = "Use cases" | "Who it's for";

export interface Solution {
  slug: string;
  /** Which group of the Solutions hub it appears in. Product pages have none. */
  group?: SolutionGroup;
  /** Set on /product pages, which share this template but live under /product. */
  section?: "product";
  /** Short name used in menus, breadcrumbs and cards. */
  name: string;
  /** One line shown on the hub page and related-solution cards. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro: string;
  /** Main hero button; defaults to "Get started free". */
  cta?: { label: string; href: string };
  problemsHeading: string;
  problems: string[];
  helpsHeading: string;
  helps: { title: string; body: string; image: string }[];
  example: { gb: number; tier: TierId; scenario: string };
  faqIntro: string;
  faqs: { q: string; a: string }[];
  related: string[];
  /** Large render under the headline. */
  image: string;
}

// Stand-in renders until each page has its own (see design/solution-image-prompts.md).
const ART = {
  upload: "/images/how-it-works/upload.webp",
  signup: "/images/how-it-works/signup.webp",
  pay: "/images/how-it-works/pay.webp",
  shield: "/images/security/shield.webp",
  chat: "/images/contact/chat.webp",
  at: "/images/contact/at.webp",
};

export const SOLUTION_GROUPS: SolutionGroup[] = ["Use cases", "Who it's for"];

export const SOLUTIONS: Solution[] = [
  {
    slug: "send-large-files",
    group: "Use cases",
    name: "Send large files",
    summary: "Share big files and folders with a link instead of an attachment.",
    metaTitle: "Send Large Files Online | ToteDrive",
    metaDescription:
      "Share large files with a link instead of an attachment. No plan to buy first: pay only for the space your files use.",
    heading: "Send large files without the attachment limit",
    intro: "Upload once, send a link. Your files are too big for email, not too big to share.",
    problemsHeading: "When the file is ready but email isn't",
    problems: [
      "You hit send at 11 p.m. for a 9 a.m. deadline, and the bounce-back lands after you've gone to bed.",
      "You zipped it, split it into four parts and numbered them, and the client still opened part 3 first.",
      "You signed up to a transfer service for one big delivery, and it has charged you every month since.",
    ],
    helpsHeading: "Send it once, then get your evening back",
    helps: [
      {
        title: "One link for the whole thing",
        body: "Drop the folder in, copy the link, paste it into your email. Fifteen files or fifteen hundred, they get one link.",
        image: "/images/rows/row-link.webp",
      },
      {
        title: "You decide who gets in",
        body: "Sent it to the wrong person, or the project changed hands? Take their access away in a click.",
        image: "/images/rows/row-access.webp",
      },
      {
        title: "Pay for the delivery, not for the year",
        body: "Once the files have landed, delete them and that space stops counting. There's no plan to remember to cancel.",
        image: "/images/rows/row-bill.webp",
      },
    ],
    example: { gb: 50, tier: "often", scenario: "50 GB of delivery files, opened often" },
    faqIntro: "Before you send your next big one.",
    faqs: [
      {
        q: "What happens to the cost if I delete the files?",
        a: "You stop paying for that space. The bill follows what you're actually storing.",
      },
      {
        q: "Do I need to buy a plan before sending something big?",
        a: "No. There are no plans or tiers. You pay per GB for the space your files take up.",
      },
      {
        q: "Can I take access back after sharing a link?",
        a: "Yes, at any time.",
      },
    ],
    related: ["creative-studios", "freelancers"],
    image: "/images/solutions/hero-send-large-files.webp",
  },
  {
    slug: "file-archive-storage",
    group: "Use cases",
    name: "File archive",
    summary: "Keep finished work and old records within reach at a low rate.",
    metaTitle: "Pay-As-You-Go Archive Storage | ToteDrive",
    metaDescription:
      "Keep finished projects and old records online without a big plan. Pay per GB for what you keep, encrypted in transit and at rest.",
    heading: "Keep old files without paying for empty space",
    intro:
      "Finished work still matters. Store it where you can reach it, and pay for its size, not for a tier.",
    problemsHeading: "The files you can't delete and can't find",
    problems: [
      "There's a hard drive in a drawer with five years of work on it. Nobody has plugged it in for ages, and you're a little afraid to.",
      "Your laptop warns you it's almost full every week, and every week you scroll past folders you know you'll need one day.",
      "You moved up a whole plan for 50 extra gigabytes, and now you're paying for a terabyte of nothing.",
    ],
    helpsHeading: "A home for finished work, priced like it's resting",
    helps: [
      {
        title: "Quiet files, quiet rate",
        body: "Work you rarely open is charged at our lowest rate, so your archive costs what an archive should.",
        image: "/images/rows/row-cold.webp",
      },
      {
        title: "Found in a minute, not a weekend",
        body: "When a client from three years ago calls, open the file from your browser, computer or phone instead of digging through drives.",
        image: "/images/rows/row-search.webp",
      },
      {
        title: "It shrinks when you do",
        body: "Clear out what you no longer need and the bill drops with it. No plan to downgrade, no form to fill in.",
        image: "/images/rows/row-shrink.webp",
      },
    ],
    example: { gb: 1000, tier: "rarely", scenario: "1 TB kept, rarely opened" },
    faqIntro: "What people ask before moving their old work over.",
    faqs: [
      {
        q: "Are archived files encrypted?",
        a: "Yes, in transit and at rest.",
      },
      {
        q: "Is there a minimum period I have to keep files?",
        a: "No. There's no contract or lock-in, so delete whenever you like.",
      },
      {
        q: "Do I have to decide how much space I need up front?",
        a: "No. Add files as you finish them and pay for what's there.",
      },
    ],
    related: ["architecture-construction", "small-business"],
    image: "/images/solutions/hero-file-archive.webp",
  },
  {
    slug: "creative-studios",
    group: "Who it's for",
    name: "Creative studios",
    summary: "For photo, video and design teams whose storage swings with each project.",
    metaTitle: "Cloud Storage for Creative Studios | ToteDrive",
    metaDescription:
      "Storage for photo, video and design teams. Shoot big, deliver by link, and let the bill shrink when a project wraps.",
    heading: "Storage that swells for the shoot and shrinks after wrap",
    intro:
      "RAW files, 4K footage and design source files do not arrive evenly. Your storage bill should not pretend they do.",
    problemsHeading: "Sound like your last production?",
    problems: [
      "A two-day shoot filled the drives, so you upgraded the plan. Six months later you're still paying for that one shoot.",
      "The edit is on one drive, the grade on another, and the client wants “that link from last week” from a third tool.",
      "It's the night before delivery and someone asks, “Which one is the actual final?”",
    ],
    helpsHeading: "Built around how a production actually runs",
    helps: [
      {
        title: "One folder per job, for the whole team",
        body: "Shooters, editors and designers work from the same project folder, so the latest version is the one everyone sees.",
        image: "/images/rows/row-folders.webp",
      },
      {
        title: "Deliver from where the work lives",
        body: "Share the delivery folder with the client by link. Once they've signed off, end their access. No second tool, no second bill.",
        image: "/images/rows/row-link.webp",
      },
      {
        title: "Check a frame from anywhere",
        body: "ToteDrive runs in the browser, so you can check a frame on set or pull selects on the train home, with nothing to install.",
        image: "/images/rows/row-devices.webp",
      },
    ],
    example: { gb: 2000, tier: "often", scenario: "2 TB of active project files" },
    faqIntro: "What studios ask us before the next big shoot.",
    faqs: [
      {
        q: "Can the whole studio use one account?",
        a: "Yes. A team account gives your people shared folders and puts everything on one bill.",
      },
      {
        q: "What do I pay between projects?",
        a: "Only for what you're still storing. Clear out a wrapped job and that space stops costing you.",
      },
      {
        q: "Do finished jobs cost less to keep?",
        a: "Yes. Files you rarely open are charged at a lower rate than active project files.",
      },
    ],
    related: ["send-large-files", "file-archive-storage"],
    image: "/images/solutions/hero-creative-studios.webp",
  },
  {
    slug: "small-business",
    group: "Who it's for",
    name: "Small businesses",
    summary: "Shared folders for the team on one bill that follows usage.",
    metaTitle: "Pay-As-You-Go Cloud Storage for Small Business",
    metaDescription:
      "Shared folders for your team on one bill that follows usage, not a tier. No minimums and no lock-in.",
    heading: "One shared drive, one bill, no tiers to outgrow",
    intro: "Give your team one place for files, and pay for the space the business actually uses.",
    problemsHeading: "Running a business is hard enough without the file hunt",
    problems: [
      "The quote a client is chasing is in a colleague's personal account, and they're on leave this week.",
      "Every plan you look at asks you to guess how much space you'll need next year, then bills you for the guess.",
      "Someone left months ago, and you're still not sure what they can open.",
    ],
    helpsHeading: "One place for company files, run the way a small team runs",
    helps: [
      {
        title: "Files that belong to the business",
        body: "A team account keeps quotes, contracts and invoices in shared folders, so nothing walks out the door with one person.",
        image: "/images/rows/row-folders.webp",
      },
      {
        title: "Access you can keep track of",
        body: "Give people the folders their job needs. When a role changes or someone leaves, remove their access that same day.",
        image: "/images/rows/row-access.webp",
      },
      {
        title: "A bill nobody has to decode",
        body: "You pay for how much you store and how often you open it. No tiers, no guessing next year.",
        image: "/images/rows/row-bill.webp",
      },
    ],
    example: { gb: 500, tier: "sometimes", scenario: "500 GB of everyday documents" },
    faqIntro: "What owners and office managers ask us first.",
    faqs: [
      {
        q: "Is there a contract?",
        a: "No. No minimums, no tiers, no lock-in.",
      },
      {
        q: "Can we estimate the bill before signing up?",
        a: "Yes. The calculator on this page works it out from your storage size and how often you open files.",
      },
      {
        q: "What if we suddenly need a lot more space?",
        a: "Just add the files. There's no tier to upgrade; the bill reflects what you use.",
      },
    ],
    related: ["file-archive-storage", "architecture-construction"],
    image: "/images/solutions/hero-small-business.webp",
  },
  {
    slug: "freelancers",
    group: "Who it's for",
    name: "Freelancers",
    summary: "Client work stored and shared, with no subscription in quiet months.",
    metaTitle: "Cloud Storage for Freelancers | ToteDrive",
    metaDescription:
      "Store client work and share it by link. No subscription: quiet months cost less than busy ones.",
    heading: "Your quiet months should cost less",
    intro:
      "Income goes up and down. A fixed storage subscription does not care. Pay-as-you-go does.",
    problemsHeading: "You're the business, the IT team and the accounts department",
    problems: [
      "January was quiet. Your storage subscription didn't notice.",
      "You're two days from a deadline and the free plan says you're out of space.",
      "You shared a folder with a client, then realised your holiday photos were one click away.",
    ],
    helpsHeading: "Storage that keeps your work, and your weekends, tidy",
    helps: [
      {
        title: "A folder for every client",
        body: "Share just that folder. They see their work and nothing else: not your other clients, not your rates, not your life.",
        image: "/images/rows/row-folders.webp",
      },
      {
        title: "Your office is wherever you are",
        body: "Start on the laptop at the café, check a file on your phone between meetings. ToteDrive runs in the browser, so it's the same folder on both, with nothing to install.",
        image: "/images/rows/row-devices.webp",
      },
      {
        title: "Invoice paid, folder cleared, smaller bill",
        body: "When a job's done and paid, clear out what you don't need and next month costs less.",
        image: "/images/rows/row-shrink.webp",
      },
    ],
    example: { gb: 100, tier: "sometimes", scenario: "100 GB of client work" },
    faqIntro: "What freelancers ask before switching.",
    faqs: [
      {
        q: "Is there a monthly minimum?",
        a: "No. Store nothing, pay nothing.",
      },
      {
        q: "Can I stop whenever I like?",
        a: "Yes. Download your files, delete them, and the billing stops.",
      },
      {
        q: "Can clients see my other folders?",
        a: "No. They only see what you share with them.",
      },
    ],
    related: ["send-large-files", "creative-studios"],
    image: "/images/solutions/hero-freelancers.webp",
  },
  {
    slug: "architecture-construction",
    group: "Who it's for",
    name: "Architecture & construction",
    summary: "Drawings, models and site photos from tender to handover and after.",
    metaTitle: "Cloud Storage for Architects & Builders | ToteDrive",
    metaDescription:
      "Keep drawings, models and site photos in one shared place, from tender to handover to archive. Pay for what each stage uses.",
    heading: "From first sketch to handover, in one place",
    intro:
      "Drawing sets, models and site photos grow with the project, then need keeping long after it ends.",
    problemsHeading: "Every project has a day like this",
    problems: [
      "The site team built to revision C. The office issued revision D on Tuesday, by email.",
      "The handover pack is 40 GB of drawings, manuals and photos, and the client's inbox stops at 25 MB.",
      "Ten years of closed jobs are filling the office server, and nobody wants to be the one who deletes them.",
    ],
    helpsHeading: "One folder from tender to handover, and for years after",
    helps: [
      {
        title: "Office and site on the same drawings",
        body: "Shared project folders live online, so site opens the drawing you issued this morning in the browser, not last month's copy.",
        image: "/images/rows/row-devices.webp",
      },
      {
        title: "Hand over in one link",
        body: "Send the whole pack, drawings, certificates and photos, as a single link the client downloads when they're ready.",
        image: "/images/rows/row-link.webp",
      },
      {
        title: "Closed jobs, kept cheaply",
        body: "Finished projects sit at our rate for rarely opened files, ready when a defect, an extension or a dispute brings them back.",
        image: "/images/rows/row-cold.webp",
      },
    ],
    example: { gb: 3000, tier: "rarely", scenario: "3 TB, mostly closed projects" },
    faqIntro: "What practices and contractors ask us.",
    faqs: [
      {
        q: "Can site staff use their phones?",
        a: "Yes. ToteDrive runs in the phone's browser, so there's nothing to install.",
      },
      {
        q: "Can a consultant see just one project?",
        a: "Yes. Share only that project's folder with them.",
      },
      {
        q: "What happens to the cost after a project closes?",
        a: "You pay for what you keep, at a lower rate once the files are rarely opened.",
      },
    ],
    related: ["file-archive-storage", "send-large-files"],
    image: "/images/solutions/hero-architecture.webp",
  },
  {
    slug: "enterprise",
    group: "Who it's for",
    name: "Enterprise",
    summary: "Storage for large organisations: single sign-on, clear access control, billed on real usage.",
    metaTitle: "Enterprise Cloud Storage, Pay As You Go | ToteDrive",
    metaDescription:
      "Cloud storage for large organisations, billed on real usage instead of seat bundles and tiers. Single sign-on, role-based access and an uptime SLA.",
    heading: "Enterprise storage, billed on what you actually use",
    intro:
      "Your data grows by the terabyte, not by the seat. Pay for what each team stores and opens, not for the headroom a contract made you buy.",
    cta: { label: "Talk to Tezzeract", href: "/contact" },
    problemsHeading: "The storage line nobody in the budget meeting can explain",
    problems: [
      "Your contract was sized for growth three years ago. Half that capacity has never been used, and it renews next quarter.",
      "Every department picked its own tool, so finance pays four storage vendors and IT can't say where the company's files actually are.",
      "Someone asks who can still open the old project folders, and the answer takes a week and three spreadsheets.",
    ],
    helpsHeading: "Storage that answers to the business, not the other way round",
    helps: [
      {
        title: "A bill that matches reality",
        body: "You pay per GB for what's stored, at a lower rate for data your teams rarely open. When usage drops, the invoice drops with it. Invoicing and billing terms are set up to suit how your organisation pays.",
        image: "/images/rows/row-bill.webp",
      },
      {
        title: "One sign-in, clear access",
        body: "Departments get shared folders, and people sign in once with Tezzeract SSO. Organisation-wide roles and folder permissions decide who can view or edit what.",
        image: "/images/rows/row-access.webp",
      },
      {
        title: "Old records cost less",
        body: "Files your teams stop opening move to cheaper storage on their own. Everything is encrypted in transit and at rest, and you get an uptime SLA and a named contact with agreed response times.",
        image: "/images/rows/row-cold.webp",
      },
    ],
    example: { gb: 10000, tier: "rarely", scenario: "10 TB of company records, mostly rarely opened" },
    faqIntro: "What IT and finance leaders ask us first.",
    faqs: [
      {
        q: "Is there a minimum commitment?",
        a: "No. There are no tiers or lock-in. The bill follows what you store and how often you open it.",
      },
      {
        q: "Do you support single sign-on?",
        a: "Yes. Your people sign in once with Tezzeract SSO.",
      },
      {
        q: "Can admins control who sees what?",
        a: "Yes. Organisation-wide roles set who can view or edit, and folder access can be taken back at any time.",
      },
      {
        q: "Is there an uptime SLA?",
        a: "Yes. Enterprise customers get an uptime SLA and a named contact with agreed response times.",
      },
    ],
    related: ["small-business", "file-archive-storage"],
    image: "/images/solutions/hero-enterprise.webp",
  },
];

export const solutionPath = (slug: string) => `/solutions/${slug}`;

/** Where a page lives: /product/<slug> for product pages, /solutions/<slug> for the rest. */
export const pagePath = (page: Pick<Solution, "slug" | "section">) =>
  page.section === "product" ? `/product/${page.slug}` : solutionPath(page.slug);

export const getSolution = (slug: string) => SOLUTIONS.find((s) => s.slug === slug);
