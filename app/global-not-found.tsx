import { ThemeScript } from "@/components/theme-script";
import type { Metadata } from "next";
import "./globals.css";
import { siteUrl } from "@/lib/site";
import { body, editorial } from "./fonts";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Page not found | VisitBurundi",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${body.variable} ${editorial.variable} antialiased`}
    >
      <head>
        <ThemeScript />
      </head>
      <body>
        <main id="main-content">
          <Container className="py-28 text-center">
            <Eyebrow>404 · A turn off the trail</Eyebrow>
            <h1 className="font-display text-6xl">Let’s find your way back.</h1>
            <p className="mx-auto mt-6 mb-8 max-w-lg text-earth">
              This page isn’t on our map. Return to the destinations collection
              and start somewhere new.
            </p>
            <ButtonLink href="/destinations">Explore destinations</ButtonLink>
          </Container>
        </main>
      </body>
    </html>
  );
}
