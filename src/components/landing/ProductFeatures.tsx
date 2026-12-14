import { Archive, FolderUp, Search, Share2, Snowflake, Trash2 } from "lucide-react";

// What ToteDrive does today. Every line here was checked against the ToteDrive app; add a feature only
// once it is really in the product.
const FEATURES = [
  {
    Icon: Snowflake,
    title: "Old files get cheaper by themselves",
    desc: "Stop opening a file and it moves to colder storage, at a lower rate. No sorting, no settings.",
  },
  {
    Icon: Archive,
    title: "Vault for the long term",
    desc: "A separate space for the records and finished work you need to keep but rarely open.",
  },
  {
    Icon: Share2,
    title: "Sharing you stay in control of",
    desc: "Give people view or edit access, send a link, and take access back whenever you like.",
  },
  {
    Icon: Trash2,
    title: "Deleted by mistake? Bring it back",
    desc: "Deleted files and folders go to the trash, where you can restore them.",
  },
  {
    Icon: FolderUp,
    title: "Whole folders, big files",
    desc: "Drag in entire folders with files up to 5 GB each, and download folders as a ZIP up to 20 GB.",
  },
  {
    Icon: Search,
    title: "Find it fast",
    desc: "Search with filters, preview images and videos, and colour your folders so they stand out.",
  },
];

export default function ProductFeatures() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl xl:max-w-6xl">
        <h2 className="tz-heading text-center text-3xl md:text-[40px] md:leading-[1.15]">What ToteDrive does</h2>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {FEATURES.map(({ Icon, title, desc }) => (
            <li
              key={title}
              className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 sm:rounded-[28px] sm:p-8"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00A9EE]/15 text-[#00A9EE]">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-medium text-white">{title}</h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-white/60">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
