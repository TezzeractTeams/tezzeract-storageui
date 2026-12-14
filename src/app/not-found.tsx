import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import EmptyFolder from "@/components/landing/EmptyFolder";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { TezzeractButtonLight } from "@/components/ui/TezzeractButtonLight";
import { TezzeractText } from "@/components/ui/TezzeractText";

export const metadata: Metadata = {
  title: "Page not found | ToteDrive",
  robots: { index: false, follow: true },
};

// Where people most often mean to go.
const SUGGESTIONS = [
  { label: "Pricing", desc: "Pay only for the space you use", href: "/pricing" },
  { label: "Features", desc: "What ToteDrive does, compared", href: "/features" },
  { label: "Share files", desc: "Links and invites you control", href: "/product/share-files" },
  { label: "Solutions", desc: "By team, industry and use", href: "/solutions" },
];

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="relative overflow-hidden px-6 pt-14 pb-20 text-center md:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#00A9EE_0%,#00378A_55%,transparent_75%)] opacity-20 blur-3xl"
        />
        <div className="relative mx-auto max-w-2xl">
          <EmptyFolder />

          <h1 className="tz-heading mt-10 text-balance text-4xl font-light leading-[1.12] tracking-tight sm:text-5xl">
            This page isn&apos;t in any folder
          </h1>
          <TezzeractText
            as="p"
            className="mx-auto mt-5 max-w-md text-base font-light leading-relaxed opacity-75 sm:text-lg"
          >
            The link may be old, or the page may have moved. Nothing&apos;s lost, though. Here&apos;s where
            most people head next.
          </TezzeractText>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/">
              <TezzeractButton>Back to home</TezzeractButton>
            </Link>
            <Link href="/contact">
              <TezzeractButtonLight>Tell us what you were looking for</TezzeractButtonLight>
            </Link>
          </div>
        </div>

        <ul className="relative mx-auto mt-14 grid max-w-4xl gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
          {SUGGESTIONS.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-[#00A9EE]/60 hover:bg-white/[0.06]"
              >
                <span className="text-base font-light text-white">{s.label}</span>
                <span className="mt-1 text-sm font-light text-white/55">{s.desc}</span>
                <span aria-hidden className="mt-auto pt-3 text-sm font-medium text-[#B6E6FA]">
                  Go →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </main>
  );
}
