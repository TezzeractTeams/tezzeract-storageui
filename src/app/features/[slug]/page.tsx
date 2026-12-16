import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Cta from "@/components/landing/Cta";
import ComparisonTable, {
  ComparisonHero,
  ComparisonLinks,
  Differences,
} from "@/components/landing/ComparisonTable";
import { TezzeractButtonLight } from "@/components/ui/TezzeractButtonLight";
import { COMPETITORS, comparisonPath } from "@/lib/comparison";
import { SITE_NAME } from "@/lib/site";

// One page per competitor: /features/tote-vs-dropbox and so on. Unknown slugs return 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: c.slug }));
}

const find = (slug: string) => COMPETITORS.find((c) => c.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const competitor = find((await params).slug);
  if (!competitor) return {};
  const title = `ToteDrive vs. ${competitor.name} — pay for what you store`;
  const description = `How ToteDrive compares with ${competitor.name}: pay per GB for the space you use, a lower rate for files you rarely open, and no plan to outgrow.`;
  const url = comparisonPath(competitor.slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, type: "website" },
  };
}

export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const competitor = find((await params).slug);
  if (!competitor) notFound();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <ComparisonHero
        title={
          <>
            ToteDrive <span className="opacity-50">vs.</span> {competitor.name}
          </>
        }
        intro={competitor.intro}
        secondary={
          <Link href="/features">
            <TezzeractButtonLight>All comparisons</TezzeractButtonLight>
          </Link>
        }
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <ComparisonTable competitors={[competitor]} />
        <ComparisonLinks exclude={competitor.key} />
      </section>

      <Differences items={competitor.differences} />

      <Cta calculatorHref="/#calculator" />
      <Footer />
    </main>
  );
}
