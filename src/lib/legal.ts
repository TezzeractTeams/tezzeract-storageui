// Privacy Policy and Terms of Service for ToteDrive.
//
// DRAFTS, NOT LEGAL ADVICE. Written from what the website and the ToteDrive app actually do (checked in
// both codebases), but they must be reviewed by a lawyer before launch. Anything in [[double brackets]]
// is a placeholder that needs a real answer; the page highlights it. Set LEGAL_DRAFT to false once
// both documents are approved and every placeholder is filled.
//
// Facts these are based on (re-check if the product changes):
// - Website: no analytics or tracking cookies. The theme choice is kept in the browser's local storage.
//   The contact form opens the visitor's own email app; the site itself stores nothing.
// - App: sign-in through Tezzeract SSO; account data and file records in Supabase; files in Google Cloud
//   Storage; hosted on Cloudflare; share invitations sent by email through Brevo.
// - The app logs file actions (view, download, upload, share, delete) with the IP address.
// - Files in the trash stay stored (and billed) until the trash is emptied. Files in cold storage carry
//   a retrieval cost when downloaded, and the app warns before that download.
// - Super admins of a customer's workspace can open every folder in that workspace.

export const LEGAL_DRAFT = true;

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  items?: string[];
  /** Text after the list. */
  after?: string[];
}

export interface LegalDoc {
  slug: "privacy" | "terms";
  title: string;
  metaDescription: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

const UPDATED = "[[Effective date]]";
const COMPANY = "Tezzeract [[legal entity name]]";

export const PRIVACY: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  metaDescription:
    "How ToteDrive and the ToteDrive website collect, use and protect personal information, which providers we use, and the choices you have.",
  updated: UPDATED,
  intro:
    "This policy explains what personal information ToteDrive collects, why, who helps us process it, and the choices you have. We've written it to be read, not skimmed past.",
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      paragraphs: [
        `ToteDrive is a file storage service made by ${COMPANY}, registered at [[registered address]] ("Tezzeract", "we", "us"). We are responsible for the personal information described in this policy.`,
        "If your company gives you a ToteDrive account, your company decides how its workspace is used. For the files and information your company keeps in ToteDrive, we act on its behalf and follow its instructions.",
      ],
    },
    {
      id: "website",
      heading: "When you visit our website",
      paragraphs: [
        "The ToteDrive website does not use analytics, advertising or tracking cookies.",
        "If you switch between the light and dark theme, your browser remembers the choice on your own device. It is never sent to us.",
        "Our contact form opens your own email app with your message filled in. Nothing is sent until you send the email yourself, and we then receive it like any other email.",
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect when you use ToteDrive",
      items: [
        "Account details: your name, email address and the role your workspace gives you, which we receive when you sign in with Tezzeract SSO.",
        "Your files, and information about them: names, sizes, types, folders, colours and the dates they were created or changed.",
        "Sharing information: who you share with, their role, and the email addresses you send invitations to.",
        "Activity records: when a file is viewed, downloaded, uploaded, shared or deleted, by which account, and from which IP address.",
        "Usage for billing: how much storage you use and in which storage class, and retrievals from cold storage.",
        "Messages you send us, such as support requests.",
      ],
      after: [
        "We do not use your files for advertising, and we do not sell them. [[State how files are used by AI Search once it launches, and whether files are ever used to train AI models.]]",
      ],
    },
    {
      id: "how-we-use",
      heading: "How we use it",
      items: [
        "To provide ToteDrive: storing your files, showing them to the people you share them with, and sending share invitations.",
        "To keep it secure: preventing misuse, investigating problems and protecting accounts.",
        "To bill you for the storage you use.",
        "To answer you when you contact us.",
        "To meet our legal obligations.",
      ],
      after: [
        "Where the law asks us for a legal basis, we rely on the contract with you or your company, our legitimate interest in running a secure service, and our legal obligations. [[Confirm the legal bases with your lawyer.]]",
      ],
    },
    {
      id: "access",
      heading: "Who can see your files",
      items: [
        "You, and the people you share a file or folder with, in the role you chose.",
        "Anyone who has a link you created, until you turn that link off.",
        "Your workspace's super admins, who can open every folder in the workspace.",
        "Tezzeract staff only when needed to provide support you ask for, to keep the service secure, or when the law requires it.",
      ],
    },
    {
      id: "providers",
      heading: "Providers we use",
      paragraphs: [
        "We use a small number of trusted providers to run ToteDrive. They process information only to provide their service to us.",
      ],
      items: [
        "Supabase: account information and file records.",
        "Google Cloud: storage of your files.",
        "Cloudflare: hosting and delivery of the app.",
        "Brevo: sending share invitation emails.",
      ],
      after: [
        "Your information may be processed in [[countries or regions where data is stored]]. Where it leaves your country, we use the safeguards the law requires, such as standard contractual clauses. [[Confirm regions and safeguards.]]",
        "We do not sell personal information.",
      ],
    },
    {
      id: "retention",
      heading: "How long we keep it",
      items: [
        "Files stay until you or your workspace delete them and empty the trash.",
        "Account information stays while your account is active, and for [[period]] after it is closed.",
        "Activity records are kept for [[period]].",
        "Billing records are kept for as long as tax and accounting law requires.",
      ],
    },
    {
      id: "security",
      heading: "How we protect it",
      paragraphs: [
        "Files are encrypted in transit and at rest. Access to every file is checked against the roles you and your workspace set, and you can take any access back at any time.",
        "No system is perfectly secure. If a security incident affects your personal information, we will tell you and the authorities as the law requires.",
      ],
    },
    {
      id: "your-rights",
      heading: "Your choices and rights",
      paragraphs: [
        "Depending on where you live, you can ask to see, correct, export or delete your personal information, or object to how we use it. You can also complain to your local data protection authority.",
        "To make a request, email support@tezzeract.com. If your account is managed by your company, we may pass your request to your company's admins.",
      ],
    },
    {
      id: "children",
      heading: "Children",
      paragraphs: [
        "ToteDrive is not meant for children under [[age]] using it on their own. Schools and other organisations that give accounts to younger learners are responsible for getting any consent the law requires.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      paragraphs: [
        "If we change this policy, we'll update the date at the top. If the change is significant, we'll tell you by email or in the app before it takes effect.",
      ],
    },
    {
      id: "contact",
      heading: "Contact us",
      paragraphs: [
        `Questions about privacy? Email support@tezzeract.com or write to ${COMPANY}, [[registered address]]. [[Add a data protection contact or EU/UK representative if required.]]`,
      ],
    },
  ],
};

export const TERMS: LegalDoc = {
  slug: "terms",
  title: "Terms of Service",
  metaDescription:
    "The terms for using ToteDrive: your account, your files, sharing, pay-as-you-go billing, cold storage retrievals, and what each side is responsible for.",
  updated: UPDATED,
  intro:
    "These terms are the agreement between you and Tezzeract for using ToteDrive. We've kept them as plain as we can. By creating an account or using ToteDrive, you agree to them.",
  sections: [
    {
      id: "the-service",
      heading: "The service",
      paragraphs: [
        `ToteDrive is an online service for storing, organising and sharing files, provided by ${COMPANY} ("Tezzeract", "we", "us").`,
        "ToteDrive is in early access. Features may change, and some may be added or removed as the product develops. We'll tell you about changes that significantly affect how you use it.",
      ],
    },
    {
      id: "accounts",
      heading: "Your account",
      items: [
        "Keep your sign-in secure, and tell us straight away if you think someone else has used your account.",
        "You're responsible for what happens in your account.",
        "If your company gives you an account, your company's admins manage it. They can change your role, and they can open every folder in the workspace.",
      ],
    },
    {
      id: "your-files",
      heading: "Your files",
      paragraphs: [
        "Your files are yours. You give us only the permission we need to store them, process them and show them to the people you choose, so that we can provide ToteDrive.",
        "You are responsible for having the right to store and share what you upload.",
      ],
    },
    {
      id: "sharing",
      heading: "Sharing",
      items: [
        "When you share by email, the people you invite get the role you chose: viewer or editor.",
        "When you share by link, anyone who has the link can open what you shared and download it, until you turn the link off. Treat links like the files themselves.",
        "Turning a link off or removing someone stops future access. It can't undo downloads that have already happened.",
      ],
    },
    {
      id: "acceptable-use",
      heading: "Acceptable use",
      paragraphs: ["Don't use ToteDrive to:"],
      items: [
        "store or share anything illegal, or that infringes someone else's rights;",
        "distribute malware, or attack or overload the service;",
        "get into accounts or files you haven't been given access to;",
        "send spam, or harass anyone through share invitations.",
      ],
      after: [
        "If you do, we may remove the content or suspend the account. Where we can, we'll tell you first and give you a chance to fix it.",
      ],
    },
    {
      id: "billing",
      heading: "Pricing and billing",
      items: [
        "ToteDrive is pay-as-you-go: you pay a per-GB rate for the storage you use, billed [[monthly]]. Current rates are on our pricing page.",
        "Files are charged at the rate for the storage class they are in. Files nobody opens move to colder storage, at a lower rate.",
        "Downloading a file from cold storage has a retrieval cost. The app tells you before such a download starts.",
        "Files in the trash are still stored, and are charged until the trash is emptied.",
        "[[Minimum storage periods or early-deletion charges for the Vault, if any.]]",
        "[[Payment method, currency, taxes, failed payments, and refund rules.]]",
      ],
      after: ["We'll give you at least [[30]] days' notice before raising our rates."],
    },
    {
      id: "deleting",
      heading: "Deleting files and closing your account",
      paragraphs: [
        "Deleted files go to the trash, where you can restore them. Once the trash is emptied, files are deleted permanently and can't be recovered.",
        "You can stop using ToteDrive at any time. Download anything you want to keep, delete your files, and you won't be charged for storage after that. [[Explain how to close an account, and what happens to files after closure.]]",
      ],
    },
    {
      id: "availability",
      heading: "Availability",
      paragraphs: [
        "We work hard to keep ToteDrive available and your files safe, but we can't promise it will always be uninterrupted or error-free. Keep your own copies of files you can't afford to lose.",
      ],
    },
    {
      id: "liability",
      heading: "Our responsibility to you",
      paragraphs: [
        "ToteDrive is provided \"as is\". To the extent the law allows, we aren't liable for indirect or consequential losses, such as lost profits or lost business, and our total liability to you is limited to [[the amount you paid us in the 12 months before the claim]].",
        "Nothing in these terms limits liability that can't be limited by law, or your rights as a consumer where those apply.",
      ],
    },
    {
      id: "ending",
      heading: "Suspension and ending these terms",
      paragraphs: [
        "We may suspend or close an account that breaks these terms or puts the service or other people at risk. Unless the risk is serious or the law prevents it, we'll tell you first and give you time to download your files.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to these terms",
      paragraphs: [
        "If we change these terms, we'll update the date at the top. For significant changes, we'll tell you at least [[30]] days before they take effect. If you keep using ToteDrive after that, the new terms apply.",
      ],
    },
    {
      id: "law",
      heading: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of [[country]], and disputes go to the courts of [[city, country]], unless the law where you live gives you the right to use your local courts.",
      ],
    },
    {
      id: "contact",
      heading: "Contact us",
      paragraphs: [
        `Questions about these terms? Email support@tezzeract.com or write to ${COMPANY}, [[registered address]].`,
      ],
    },
  ],
};

export const LEGAL_DOCS = [PRIVACY, TERMS];
