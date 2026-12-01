import { ThemeScript } from "@/components/theme-script";
import type { Metadata } from "next";
import "../globals.css";
import { body, editorial } from "../fonts";
import { siteUrl } from "@/lib/site";
import { ToastProvider } from "@/components/ui/interactive";
import { TripProvider } from "@/components/trip-context";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { I18nProvider } from "@/components/i18n";
import { Footer } from "@/components/footer";
import { Header, CookieBanner, BackToTop } from "@/components/site-chrome";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "VisitBurundi", template: "%s | VisitBurundi" },
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <html
      suppressHydrationWarning
      lang={locale}
      className={`${body.variable} ${editorial.variable} antialiased`}
    >
      <head>
        <ThemeScript />
      </head>
      <body>
        <ToastProvider>
          <TripProvider>
            <I18nProvider locale={locale} dictionary={t}>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-ivory focus:p-4"
              >
                {t.common.skipToContent}
              </a>
              <Header />
              <main id="main-content">{children}</main>
              <Footer t={t} />
              <CookieBanner />
              <BackToTop />
            </I18nProvider>
          </TripProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
