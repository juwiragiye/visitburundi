import type { Metadata } from "next";
import {
  defaultLocale,
  isLocale,
  locales,
  type Locale,
} from "@/lib/i18n/locales";
import { siteName } from "@/lib/site";

export function languageAlternates(path: string) {
  return {
    ...Object.fromEntries(
      locales.map((locale) => [locale, `/${locale}${path}`]),
    ),
    "x-default": `/${defaultLocale}${path}`,
  };
}

const socialLocales: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
  rn: "rn_BI",
};

export function pageMetadata(
  locale: string,
  path: string,
  title: string,
  description: string,
  image: { url: string; alt: string; width?: number; height?: number } = {
    url: "/opengraph-image",
    alt: "VisitBurundi",
    width: 1200,
    height: 630,
  },
): Metadata {
  if (!isLocale(locale)) return {};
  const url = `/${locale}${path}`;
  const socialTitle = `${title} | ${siteName}`;
  return {
    title: path ? title : { absolute: socialTitle },
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName,
      url,
      title: socialTitle,
      description,
      locale: socialLocales[locale],
      alternateLocale: locales
        .filter((item) => item !== locale)
        .map((item) => socialLocales[item]),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}
