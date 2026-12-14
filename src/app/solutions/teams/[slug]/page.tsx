import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TeamPage from "@/components/landing/TeamPage";
import { SITE_NAME } from "@/lib/site";
import { TEAMS, getTeam, teamPath } from "@/lib/teams";

type Props = { params: Promise<{ slug: string }> };

// Every page is built ahead of time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return TEAMS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const team = getTeam((await params).slug);
  if (!team) return {};

  const { metaTitle: title, metaDescription: description } = team;
  const url = teamPath(team.slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const team = getTeam((await params).slug);
  if (!team) notFound();
  return <TeamPage team={team} />;
}
