import Link from "next/link";
import { FolderOpen } from "lucide-react";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import BackToTop from "@/components/landing/BackToTop";
import { SOLUTIONS, solutionPath } from "@/lib/solutions";
import { PRODUCT_PAGES } from "@/lib/product";

// Layout after bloop.wtf's footer, in dark: a big two-line headline with an icon tile set into it,
// link columns beside a short intro and button, a slim legal row, then the giant ToteDrive wordmark.

const COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "/features" },
      ...PRODUCT_PAGES.map((p) => ({ label: p.name, href: `/product/${p.slug}` })),
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      ...SOLUTIONS.map((s) => ({ label: s.name, href: solutionPath(s.slug) })),
      { label: "All solutions", href: "/solutions" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/company" },
      { label: "Contact", href: "/contact" },
      { label: "Cost calculator", href: "/#calculator" },
    ],
  },
];

const LINK = "text-[15px] text-white/75 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 pt-24 md:pt-32">
        {/* Headline */}
        <h2
          className="tz-heading text-center text-[clamp(1.9rem,8.4vw,7rem)] leading-[1.04] tracking-[-0.04em]"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          Storage that follows
          <span className="flex items-center justify-center gap-[0.18em]">
            <span
              aria-hidden
              className="relative inline-grid size-[0.95em] shrink-0 place-items-center rounded-[28%] bg-[linear-gradient(135deg,#00A9EE_0%,#1A5AFF_100%)] text-white shadow-[0_0.12em_0.4em_-0.1em_rgba(26,90,255,0.65),inset_0_1px_0_rgba(255,255,255,0.35)]"
            >
              <FolderOpen className="size-[48%]" strokeWidth={1.75} />
            </span>
            <span>your files</span>
          </span>
        </h2>

        {/* Link columns and intro */}
        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:mt-24 lg:grid-cols-[1fr_1.15fr_1fr_1.6fr] lg:gap-x-10">
          {COLUMNS.map((col) => (
            <nav
              key={col.heading}
              aria-label={col.heading}
              // On phones the long Solutions list spans two rows, so Company tucks in under Product.
              className={col.heading === "Solutions" ? "row-span-2 sm:row-span-1" : undefined}
            >
              <h3 className="text-[15px] text-white/40">{col.heading}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={LINK}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <p className="max-w-sm text-xl leading-snug font-light tracking-tight text-white/85 md:text-[22px]">
              ToteDrive is pay-as-you-go file storage from Tezzeract. Share, sort and keep your files, and pay only for
              the space they use.
            </p>
            <a href="#get-started" className="mt-6 inline-block">
              <TezzeractButton>Join the waitlist</TezzeractButton>
            </a>
          </div>
        </div>

        {/* Legal row */}
        <div className="mt-16 flex flex-col items-center gap-5 text-sm md:mt-24 md:grid md:grid-cols-3 md:gap-0">
          <div className="md:justify-self-start">
            <BackToTop />
          </div>
          <nav aria-label="Legal" className="flex gap-6 text-white/45 md:justify-self-center">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </nav>
          <p className="text-white/45 md:justify-self-end">© {new Date().getFullYear()} Tezzeract. All rights reserved.</p>
        </div>
      </div>

      <div className="relative mt-10 md:mt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 h-[60%] w-[70%] -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(circle,#00A9EE_0%,#00378A_60%,transparent_85%)] opacity-30 blur-3xl"
        />
        <p
          aria-hidden
          className="relative -mb-[0.24em] select-none whitespace-nowrap bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.03)_85%)] bg-clip-text text-center text-[21vw] font-semibold leading-none tracking-tight text-transparent"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          ToteDrive
        </p>
      </div>
    </footer>
  );
}
