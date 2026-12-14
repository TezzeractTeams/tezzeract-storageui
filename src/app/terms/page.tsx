import type { Metadata } from "next";
import LegalPage from "@/components/landing/LegalPage";
import { SITE_NAME } from "@/lib/site";
import { LEGAL_DRAFT, TERMS } from "@/lib/legal";

const title = `${TERMS.title} | ToteDrive`;
const description = TERMS.metaDescription;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  openGraph: { title, description, url: "/terms", siteName: SITE_NAME, type: "website" },
  // Kept out of search results until the draft is approved.
  robots: LEGAL_DRAFT ? { index: false, follow: true } : undefined,
};

export default function Page() {
  return <LegalPage doc={TERMS} />;
}
