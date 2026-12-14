import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolutionPage from "@/components/landing/SolutionPage";
import { SITE_NAME } from "@/lib/site";
import { pagePath } from "@/lib/solutions";
import { PRODUCT_PAGES, getProductPage } from "@/lib/product";

type Props = { params: Promise<{ slug: string }> };

// Every page is built ahead of time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getProductPage((await params).slug);
  if (!page) return {};

  const { metaTitle: title, metaDescription: description } = page;
  const url = pagePath(page);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const page = getProductPage((await params).slug);
  if (!page) notFound();
  return <SolutionPage solution={page} />;
}
