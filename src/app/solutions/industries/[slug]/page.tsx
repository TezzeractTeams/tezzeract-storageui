import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TeamPage from "@/components/landing/TeamPage";
import { SITE_NAME } from "@/lib/site";
import { INDUSTRIES, getIndustry, industryPath } from "@/lib/industries";

type Props = { params: Promise<{ slug: string }> };

// Every page is built ahead of time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getIndustry((await params).slug);
  if (!page) return {};

  const { metaTitle: title, metaDescription: description } = page;
  const url = industryPath(page.slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const page = getIndustry((await params).slug);
  if (!page) notFound();
  return <TeamPage team={page} />;
}
