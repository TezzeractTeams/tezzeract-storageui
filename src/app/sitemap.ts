import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { COMPETITORS, comparisonPath } from "@/lib/comparison";
import { SOLUTIONS, solutionPath } from "@/lib/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/pricing", "/contact", "/company", "/features", "/solutions",
    ...COMPETITORS.map((c) => comparisonPath(c.slug)),
    ...SOLUTIONS.map((s) => solutionPath(s.slug)),
  ];
  return paths.map((path) => ({ url: new URL(path, SITE_URL).toString() }));
}
