// Content for the Company page, apart from the team (see lib/team.ts).
// PLACEHOLDER marks everything still waiting for real content. Never publish invented numbers,
// client names or quotes: testimonials must be real and approved by the person quoted.

export const STORY = {
  heading: "Our story",
  // Source: tezzeract.com (About us and home page).
  paragraphs: [
    "Tezzeract is on a mission to make teaming up feel effortless, no matter where you're based. We help startups and growing businesses across North America, Europe, the Middle East and Asia-Pacific build scalable teams without the friction of traditional hiring.",
    "Our teams of vetted professionals work across technology, growth and creative functions: more than 250 people in 12+ countries, with 120+ projects completed across 20+ industries.",
    "ToteDrive is our own storage product, made by the same team that builds software, brands and websites for clients around the world.",
  ],
  signature: "The team at Tezzeract",
};

// PLACEHOLDER: replace each value with a real figure.
export const STATS = [
  { value: "—", label: "Founded" },
  { value: "—", label: "People on the team" },
  { value: "—", label: "Countries we work from" },
  { value: "—", label: "Projects delivered" },
];

// "Behind the scenes" photos, in public/images/company/. GALLERY_HERO is the one that grows to fill
// the screen: landscape, ideally 2400 px wide or more. GALLERY fills the grid around it.
// PLACEHOLDER: one stand-in photo, cropped differently for each tile, until the real ones arrive.
// Check you hold a licence for every photo before launch.
const OFFICE = "/images/company/team-office.webp";

export const GALLERY_HERO = { src: OFFICE, alt: "The team together in the office" };

export const GALLERY = [
  { focus: "31% 36%", zoom: 3 },
  { focus: "50% 50%", zoom: 1 },
  { focus: "63% 18%", zoom: 3.2 },
  { focus: "8% 30%", zoom: 2.2 },
  { focus: "41% 30%", zoom: 3 },
  { focus: "88% 55%", zoom: 2 },
  { focus: "70% 33%", zoom: 3 },
  { focus: "32% 82%", zoom: 2.8 },
  { focus: "53% 27%", zoom: 3 },
  { focus: "40% 8%", zoom: 2 },
  { focus: "76% 78%", zoom: 2.6 },
  { focus: "22% 55%", zoom: 2.4 },
].map((crop) => ({ src: OFFICE, alt: "", ...crop }));

// Promises ToteDrive really keeps; each one matches a confirmed feature.
export const VALUES = [
  {
    title: "Pay for what you use",
    body: "No tiers and no headroom to buy up front. The bill follows the space your files take.",
    image: "/images/how-it-works/pay.webp",
  },
  {
    title: "Real people reply",
    body: "Every message reaches someone on the team, and we answer within a day.",
    image: "/images/contact/chat.webp",
  },
  {
    title: "Old files cost less",
    body: "Files you stop opening move to cheaper storage on their own. Everything is encrypted in transit and at rest.",
    image: "/images/security/shield.webp",
  },
  {
    title: "Leave whenever you like",
    body: "No contract and no lock-in. Download your files, delete them, and the billing stops.",
    image: "/images/how-it-works/upload.webp",
  },
];

// Client names from tezzeract.com. Each with a small square logo (shown in a circle) in
// public/images/clients/. Without a logo the pill shows the client's initials. Only list a client
// with their permission. About 20–28 names fill the four sliding rows well.
export const CLIENTS: { name: string; logo?: string }[] = [
  { name: "Beentouch" },
  { name: "DMS" },
  { name: "Heifer International" },
  { name: "Panomatics" },
  { name: "Uncamino" },
  { name: "WorkParadise" },
];

// PLACEHOLDER: real, approved quotes only.
// Quotes as published on tezzeract.com.
export const TESTIMONIALS: { quote: string; name: string; role: string; handle?: string; photo?: string }[] = [
  {
    quote: "Tezzeract teams works with us just as our own existing team and it was very easy to collaborate.",
    name: "Gabriele Mirabile",
    role: "Chief Marketing Officer, Beentouch",
  },
  {
    quote: "Working with Tezzeract on our regional communications strategy in Asia has been an exceptional experience.",
    name: "Gurpreet Bhatia",
    role: "Regional Communications Director - Asia, Heifer International",
  },
];

// PLACEHOLDER: short client stories.
export const CASES = Array.from({ length: 3 }, () => ({
  client: "Client name",
  need: "What they needed, in one sentence.",
  did: "What we built or changed for them, in one sentence.",
  result: "One concrete result",
}));
