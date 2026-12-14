import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Cta from "@/components/landing/Cta";
import CostCalculator from "@/components/landing/CostCalculator";
import Faq from "@/components/landing/Faq";
import TeamWeek from "@/components/landing/TeamWeek";
import { TEAM_ICONS } from "@/components/landing/teamIcons";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { TezzeractButtonLight } from "@/components/ui/TezzeractButtonLight";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { TEAMS, teamPath, type TeamPage as Team } from "@/lib/teams";
import { INDUSTRIES, industryPath } from "@/lib/industries";

const isIndustry = (page: Team) => page.section === "industries";
/** Where a page lives: team pages under /solutions/teams, industry pages under /solutions/industries. */
const pathOf = (page: Team) => (isIndustry(page) ? industryPath(page.slug) : teamPath(page.slug));
/** The breadcrumb step above the page. */
const groupOf = (page: Team) =>
  isIndustry(page)
    ? { name: "Industries", path: "/solutions#industries" }
    : { name: "Teams", path: "/solutions#teams" };

// The template every /solutions/teams/<slug> and /solutions/industries/<slug> page uses; all of its
// words come from lib/teams and lib/industries.
// Built around the team's working week, with a short direct answer near the top and FAQ answers
// marked up for search engines and AI assistants.

function SectionHeading({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="tz-heading text-3xl md:text-[40px] md:leading-[1.15]">{children}</h2>
      {sub && <p className="mt-4 text-base font-light leading-relaxed text-white/60">{sub}</p>}
    </div>
  );
}

const abs = (path: string) => new URL(path, SITE_URL).toString();

/** Breadcrumb, page and FAQ markup, so search engines and assistants can read the page's structure. */
function structuredData(team: Team) {
  const url = abs(pathOf(team));
  const trail = [
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
    groupOf(team),
    { name: team.name, path: pathOf(team) },
  ];
  return JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: trail.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: abs(item.path),
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: team.metaTitle,
      description: team.metaDescription,
      url,
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: abs("/") },
      audience: { "@type": "BusinessAudience", audienceType: team.audience },
      about: {
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web browser",
      },
      abstract: team.answer,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: team.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ]);
}

export default function TeamPage({ team }: { team: Team }) {
  const group = groupOf(team);
  const siblings = isIndustry(team) ? INDUSTRIES : TEAMS;
  const related = team.related
    .map((slug) => siblings.find((p) => p.slug === slug))
    .filter((t): t is Team => Boolean(t));

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(team) }} />
      <Navbar />

      <section className="relative overflow-hidden px-6 pt-12 pb-16 text-center md:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#00A9EE_0%,#00378A_55%,transparent_75%)] opacity-20 blur-3xl"
        />
        <div className="relative mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-xs text-white/45">
            <ol className="flex flex-wrap items-center justify-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/solutions" className="transition-colors hover:text-white">
                  Solutions
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={group.path} className="transition-colors hover:text-white">
                  {group.name}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white/75">
                {team.name}
              </li>
            </ol>
          </nav>

          <p className="mt-8 inline-flex rounded-full border border-[#00A9EE]/30 bg-[#00A9EE]/10 px-3 py-1 text-xs font-medium text-[#B6E6FA]">
            For {team.audience}
          </p>
          <h1 className="tz-heading mt-5 text-balance text-4xl font-light leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
            {team.heading}
          </h1>
          <TezzeractText
            as="p"
            className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed opacity-75 sm:text-lg"
          >
            {team.intro}
          </TezzeractText>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="#get-started">
              <TezzeractButton>Get started free</TezzeractButton>
            </a>
            <a href="#calculator">
              <TezzeractButtonLight>Estimate your cost</TezzeractButtonLight>
            </a>
          </div>
        </div>

        {/* The short answer: what a search engine or assistant would quote for "storage for <team>". */}
        <div className="relative mx-auto mt-14 max-w-3xl rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,#131313_0%,#00245a_100%)] p-6 text-left shadow-2xl shadow-black/60 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#00A9EE]">In short</p>
          <p className="mt-3 text-base font-light leading-relaxed text-white/85 sm:text-lg">{team.answer}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {team.facts.map((fact) => (
              <li
                key={fact}
                className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-light text-white/80"
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-16">
        <SectionHeading sub="Five moments from a real week, and what ToteDrive does about each one.">
          {team.weekHeading}
        </SectionHeading>
        <TeamWeek week={team.week} />
      </section>

      <section className="px-6 py-16">
        <SectionHeading>{team.featuresHeading}</SectionHeading>
        <ul className="mx-auto mt-10 grid max-w-5xl gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:max-w-6xl">
          {team.features.map(({ icon, title, body, link }) => {
            const Icon = TEAM_ICONS[icon];
            return (
              <li
                key={title}
                className="flex flex-col rounded-[24px] border border-white/10 bg-white/[0.03] p-6 sm:rounded-[28px] sm:p-8"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00A9EE]/15 text-[#00A9EE]">
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-medium text-white">{title}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-white/60">{body}</p>
                {link && (
                  <Link
                    href={link.href}
                    className="mt-auto pt-4 text-sm font-medium text-[#B6E6FA] transition-colors hover:text-white"
                  >
                    {link.label} →
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Opens on this team's example; keyed so moving between teams resets it. */}
      <CostCalculator
        key={team.slug}
        initialGb={team.example.gb}
        initialTier={team.example.tier}
        intro={`Set to ${team.example.scenario}. Slide to match your own.`}
      />

      <Faq items={team.faqs} intro={team.faqIntro} />

      <section className="px-6 py-16">
        <SectionHeading>{isIndustry(team) ? "Other industries on ToteDrive" : "Other teams on ToteDrive"}</SectionHeading>
        <ul className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3 xl:max-w-6xl">
          {related.map((t) => (
            <li key={t.slug}>
              <Link
                href={pathOf(t)}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-left transition-colors duration-300 hover:border-[#00A9EE]/60 hover:bg-white/[0.06]"
              >
                <span className="text-lg font-light text-white">{t.name}</span>
                <span className="mt-2 text-sm font-light leading-relaxed text-white/60">{t.summary}</span>
                <span aria-hidden className="mt-auto pt-4 text-sm font-medium text-[#B6E6FA]">
                  Learn more →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Cta />
      <Footer />
    </main>
  );
}
