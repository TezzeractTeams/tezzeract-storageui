import type { Metadata } from "next";
import LegalPage from "@/components/landing/LegalPage";
import { SITE_NAME } from "@/lib/site";
import { LEGAL_DRAFT, PRIVACY } from "@/lib/legal";

const title = `${PRIVACY.title} | ToteDrive`;
const description = PRIVACY.metaDescription;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title, description, url: "/privacy", siteName: SITE_NAME, type: "website" },
  // Kept out of search results until the draft is approved.
  robots: LEGAL_DRAFT ? { index: false, follow: true } : undefined,
};

export default function Page() {
  return <LegalPage doc={PRIVACY} />;
}
