import Link from "next/link";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { SOLUTIONS, solutionPath } from "@/lib/solutions";

const LINKS = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Calculator", href: "/#calculator" },
  { label: "Company", href: "/company" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-6 pt-10 text-center md:flex-row md:justify-between md:text-left">
        <Link href="/">
          <TezzeractText as="span" className="font-semibold cursor-pointer">
            ToteDrive
          </TezzeractText>
        </Link>

        <nav aria-label="Footer" className="flex items-center gap-6 text-sm">
          {LINKS.map((link) => (
            <TezzeractText
              key={link.href}
              as="span"
              className="opacity-70 transition-opacity hover:opacity-100"
            >
              <Link href={link.href}>{link.label}</Link>
            </TezzeractText>
          ))}
        </nav>

        <div className="flex flex-col items-center gap-2 text-sm md:items-end">
          <TezzeractText as="p" className="opacity-50">
            © {new Date().getFullYear()} Tezzeract. All rights reserved.
          </TezzeractText>
          <nav aria-label="Legal" className="flex gap-4 text-white/45">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </nav>
        </div>
      </div>

      <nav
        aria-label="Solutions"
        className="mx-auto mt-6 flex max-w-5xl flex-wrap justify-center gap-x-5 gap-y-2 px-6 text-sm text-white/45"
      >
        <Link href="/solutions" className="transition-colors hover:text-white">
          Solutions
        </Link>
        {SOLUTIONS.map((s) => (
          <Link key={s.slug} href={solutionPath(s.slug)} className="transition-colors hover:text-white">
            {s.name}
          </Link>
        ))}
      </nav>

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
