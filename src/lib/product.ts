// Content for the /product pages. They use the same template as the /solutions pages.
// Every claim here was checked against the ToteDrive app (sharing, roles, Shared with me, folder
// colours, search filters, trash). Only describe features the product really has.

import { SOLUTIONS, type Solution } from "@/lib/solutions";

const ART = {
  upload: "/images/how-it-works/upload.webp",
  signup: "/images/how-it-works/signup.webp",
  pay: "/images/how-it-works/pay.webp",
  shield: "/images/security/shield.webp",
  chat: "/images/contact/chat.webp",
  at: "/images/contact/at.webp",
};

export const PRODUCT_PAGES: Solution[] = [
  {
    slug: "share-files",
    section: "product",
    name: "Share files",
    summary: "Invite people by email or send a link, and take access back whenever you like.",
    metaTitle: "Share Files and Folders Online | ToteDrive",
    metaDescription:
      "Share a file or a whole folder by email invite or link. Choose viewer or editor, and take access back at any time. Pay only for the space your files use.",
    heading: "Share a folder, and stay in control of who sees it",
    intro:
      "Invite people by email or send a link. Decide whether they can only look or edit too, and take access back whenever the work is done.",
    problemsHeading: "When sharing gets awkward",
    problems: [
      "You emailed a folder to a client three months ago, and you have no idea whether they can still open it.",
      "You sent everyone the same copy, and now it takes a day to work out which version is the latest.",
      "A contractor's project ended months ago, but their access to your files never did.",
    ],
    helpsHeading: "Share it once, and keep control",
    helps: [
      {
        title: "Invite by email, or send a link",
        body: "Type an email address to give someone access, or copy a link for anyone you want to send it to. Either way it's one folder, not fifteen attachments.",
        image: "/images/rows/row-link.webp",
      },
      {
        title: "Viewer or editor, your choice",
        body: "Decide whether people can only look at what you share or change it too. You can switch someone's role later without sharing anything again.",
        image: "/images/rows/row-roles.webp",
      },
      {
        title: "Take access back",
        body: "Project finished, or sent to the wrong person? Remove them, or turn the link off. The files stay exactly where they are, and still yours.",
        image: "/images/rows/row-access.webp",
      },
    ],
    example: { gb: 100, tier: "sometimes", scenario: "100 GB of shared project files" },
    faqIntro: "What people ask before they share.",
    faqs: [
      {
        q: "Do people need an account to open a link?",
        a: "No. Anyone with the link can open what you shared, choose the files they need, and download them.",
      },
      {
        q: "Can I share just one folder?",
        a: "Yes. Share a single file or a whole folder, and you decide who gets it.",
      },
      {
        q: "What if I share the wrong thing?",
        a: "Remove the person, or turn the link off. Nothing else changes.",
      },
    ],
    related: ["collaborate", "organize"],
    image: "/images/product/hero-share-files.webp",
  },
  {
    slug: "collaborate",
    section: "product",
    name: "Collaborate",
    summary: "Shared folders with the right access for each person on the team.",
    metaTitle: "Shared Folders for Teams | ToteDrive",
    metaDescription:
      "Give your team shared folders with viewer and editor roles, and find everything shared with you in one place. Pay only for the space your files use.",
    heading: "One set of files, the right access for each person",
    intro:
      "Shared folders keep your team working from the same files. Give each person the role they need, and find everything others have shared with you in one place.",
    problemsHeading: "When everyone has their own copy",
    problems: [
      "The brief lives in three inboxes, and the latest edit is on somebody's laptop.",
      "A new person joins and nobody can say which folders they should be able to see.",
      "You can't tell at a glance which files are yours and which you were only invited to.",
    ],
    helpsHeading: "A shared folder everyone can find",
    helps: [
      {
        title: "Everyone in the same folder",
        body: "Invite colleagues by email and they work in the same files, instead of passing copies back and forth.",
        image: "/images/rows/row-folders.webp",
      },
      {
        title: "A role for each person",
        body: "Give people just what they need: view only, or edit as well. Change it later, one person at a time.",
        image: "/images/rows/row-roles.webp",
      },
      {
        title: "Shared with me, all in one place",
        body: "Everything others have shared with you sits in its own section, apart from your own files.",
        image: "/images/rows/row-shared-inbox.webp",
      },
    ],
    example: { gb: 250, tier: "often", scenario: "250 GB of active team project files" },
    faqIntro: "What teams ask before they start.",
    faqs: [
      {
        q: "What can a viewer do?",
        a: "Viewers can open and download what's shared with them. Editors can change files and upload new ones too.",
      },
      {
        q: "Who decides who else can join a folder?",
        a: "The folder's owner. Owners invite people, choose their role, and remove them when they're finished.",
      },
      {
        q: "Can my team sign in with single sign-on?",
        a: "Yes. People sign in once with Tezzeract SSO.",
      },
    ],
    related: ["share-files", "organize"],
    image: "/images/product/hero-collaborate.webp",
  },
  {
    slug: "organize",
    section: "product",
    name: "Organize",
    summary: "Folders, colours, search with filters, and a trash you can restore from.",
    metaTitle: "Organize Your Files Online | ToteDrive",
    metaDescription:
      "Keep files in folders you can colour, move and rename, find anything with search filters, and restore what you delete by mistake.",
    heading: "Find any file fast, and restore what you delete",
    intro:
      "Folders you can colour, search that filters by type, date and owner, and a trash where deleted files wait until you're sure.",
    problemsHeading: "When the drive turns into a junk drawer",
    problems: [
      "Every folder is called Final, Final v2 or New folder (3).",
      "You know the file exists, but not which project it ended up in.",
      "Somebody deleted the wrong folder, and now everyone is asking who has a backup.",
    ],
    helpsHeading: "A drive that stays tidy",
    helps: [
      {
        title: "Folders that are easy to tell apart",
        body: "Colour your folders, rename them, and drag files between them. View everything as a grid or a list, sorted by name or size.",
        image: "/images/rows/row-folders.webp",
      },
      {
        title: "Search that narrows things down",
        body: "Search by name, then filter by type (documents, spreadsheets, PDFs, images, videos), by date, or by who owns the file.",
        image: "/images/rows/row-search.webp",
      },
      {
        title: "Deleted by mistake? Restore it",
        body: "Deleted files and folders go to the trash first. Restore them in a click, or empty the trash when you're sure.",
        image: "/images/rows/row-shared-inbox.webp",
      },
    ],
    example: { gb: 500, tier: "sometimes", scenario: "500 GB of mixed company files" },
    faqIntro: "What people ask about keeping things tidy.",
    faqs: [
      {
        q: "Can I see a file without downloading it?",
        a: "Yes. Images and videos open in a preview.",
      },
      {
        q: "Can I upload a whole folder at once?",
        a: "Yes. Drag a folder in and its structure comes with it.",
      },
      {
        q: "Does a deleted file still cost me?",
        a: "Files in the trash are still stored, so they count until you empty it.",
      },
    ],
    related: ["share-files", "collaborate"],
    image: "/images/product/hero-organize.webp",
  },
];

/** Looks a page up in the product pages and the solutions, for links between them. */
export const findPage = (slug: string): Solution | undefined =>
  PRODUCT_PAGES.find((p) => p.slug === slug) ?? SOLUTIONS.find((s) => s.slug === slug);

export const getProductPage = (slug: string) => PRODUCT_PAGES.find((p) => p.slug === slug);
