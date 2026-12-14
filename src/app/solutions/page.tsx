import type { Metadata } from "next";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Cta from "@/components/landing/Cta";
import SolutionCard from "@/components/landing/SolutionCard";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { SITE_NAME } from "@/lib/site";
import { SOLUTIONS, SOLUTION_GROUPS } from "@/lib/solutions";
import { TEAMS, teamPath, type TeamPage } from "@/lib/teams";
import { INDUSTRIES, industryPath } from "@/lib/industries";
import Link from "next/link";

const title = "Cloud Storage Solutions | ToteDrive";
const description =
  "Pay-as-you-go cloud storage for creative studios, small businesses, freelancers and project firms, and for sending or archiving large files.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/solutions" },
  openGraph: {
    title,
    description,
    url: "/solutions",
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="relative overflow-hidden px-6 pt-20 pb-8 text-center md:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#00A9EE_0%,#00378A_55%,transparent_75%)] opacity-20 blur-3xl"
        />
        <div className="relative mx-auto max-w-3xl">
          <h1 className="tz-heading text-4xl font-light leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
            Storage that fits how you work
          </h1>
          <TezzeractText
            as="p"
            className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed opacity-75 sm:text-lg"
          >
            Different work fills storage in different ways. Pick yours and see
            how paying only for what you keep plays out.
          </TezzeractText>
        </div>
      </section>

      {SOLUTION_GROUPS.map((group) => (
        <section
          key={group}
          className="mx-auto max-w-5xl px-6 py-10 xl:max-w-6xl"
        >
          <h2 className="text-sm font-medium text-white/50">{group}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {SOLUTIONS.filter((s) => s.group === group).map((solution) => (
              <li key={solution.slug}>
                <SolutionCard solution={solution} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      {[
        {
          id: "industries",
          heading: "Industries",
          pages: INDUSTRIES,
          path: industryPath,
        },
        { id: "teams", heading: "Teams", pages: TEAMS, path: teamPath },
      ].map((list) => (
        <section
          key={list.id}
          id={list.id}
          className="mx-auto max-w-5xl scroll-mt-24 px-6 py-10 xl:max-w-6xl"
        >
          <h2 className="text-sm font-medium text-white/50">{list.heading}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {list.pages.map((team: TeamPage) => (
              <li key={team.slug}>
                <Link
                  href={list.path(team.slug)}
                  className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-left transition-colors duration-300 hover:border-[#00A9EE]/60 hover:bg-white/[0.06]"
                >
                  <span className="text-lg font-light text-white">
                    {team.name}
                  </span>
                  <span className="mt-2 text-sm font-light leading-relaxed text-white/60">
                    {team.summary}
                  </span>
                  <span
                    aria-hidden
                    className="mt-auto pt-4 text-sm font-medium text-[#B6E6FA]"
                  >
                    Learn more →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <Cta calculatorHref="/#calculator" />
      <Footer />
    </main>
  );
}
