import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolutionPage from "@/components/landing/SolutionPage";
import { SITE_NAME } from "@/lib/site";
import { SOLUTIONS, getSolution, solutionPath } from "@/lib/solutions";

type Props = { params: Promise<{ slug: string }> };

// Every page is built ahead of time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTIONS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solution = getSolution((await params).slug);
  if (!solution) return {};

  const { metaTitle: title, metaDescription: description } = solution;
  const url = solutionPath(solution.slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const solution = getSolution((await params).slug);
  if (!solution) notFound();
  return <SolutionPage solution={solution} />;
}
