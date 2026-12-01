import type { MetadataRoute } from "next";
import { destinations } from "@/data/destinations";
import { siteUrl } from "@/lib/site";
import { locales } from "@/lib/i18n/locales";
import { languageAlternates } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/destinations",
    "/experiences",
    "/hotels",
    "/plan",
    "/visit",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
    ...destinations.map((item) => `/destinations/${item.slug}`),
  ];
  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(path)).map(([language, url]) => [
            language,
            `${siteUrl}${url}`,
          ]),
        ),
      },
    })),
  );
}
