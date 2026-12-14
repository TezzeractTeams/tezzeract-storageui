import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Cta from "@/components/landing/Cta";
import ProductFeatures from "@/components/landing/ProductFeatures";
import ComparisonTable, {
  ComparisonHero,
  ComparisonLinks,
  Differences,
} from "@/components/landing/ComparisonTable";
import { TezzeractButtonLight } from "@/components/ui/TezzeractButtonLight";
import { COMPETITORS } from "@/lib/comparison";
import { SITE_NAME } from "@/lib/site";

const title = "Features — ToteDrive vs other cloud drives";
const description =
  "How ToteDrive compares to tier-based cloud drives: pay per GB for what you store, a lower rate for files you rarely open, and no plan to outgrow.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/features" },
  openGraph: { title, description, url: "/features", siteName: SITE_NAME, type: "website" },
};

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <ComparisonHero
        title="ToteDrive vs other cloud drives"
        intro="The everyday features are much the same. The difference is what you pay for: the space your files use, not the size of a plan."
        secondary={
          <Link href="/pricing">
            <TezzeractButtonLight>See pricing</TezzeractButtonLight>
          </Link>
        }
      />

      <ProductFeatures />

      {/* Comparison table, then one link per one-to-one comparison page */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <ComparisonTable competitors={COMPETITORS} />
        <ComparisonLinks />
      </section>

      <Differences />

      <Cta calculatorHref="/#calculator" />
      <Footer />
    </main>
  );
}
