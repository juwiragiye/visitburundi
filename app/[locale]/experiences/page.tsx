import Image from "next/image";
import { images } from "@/lib/images";
import { experienceCopy, itineraryCopy } from "@/lib/i18n/preview-content";
import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { Container, PageIntro, Section, Eyebrow } from "@/components/ui";
import { experiences } from "@/data/experiences";
import { destinations } from "@/data/destinations";
import { sampleItineraries } from "@/data/sampleItineraries";
import { DestinationCard } from "@/components/destination-card";
import { defaultLocale, getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return pageMetadata(
    locale,
    "/experiences",
    t.experiences.title,
    t.experiences.intro,
  );
}
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const t = getDictionary(locale);
  return (
    <>
      <PageIntro
        eyebrow={t.experiences.eyebrow}
        title={t.experiences.title}
        description={t.experiences.intro}
      />
      <Container>
        <nav
          aria-label={t.experiences.navLabel}
          className="flex flex-wrap gap-3 pb-8"
        >
          {experiences.map((e) => (
            <Link
              key={e.slug}
              href={`#${e.slug}`}
              className="rounded-full border border-sand px-5 py-3 text-sm hover:bg-sage"
            >
              {t.categories[e.icon]}
            </Link>
          ))}
        </nav>
      </Container>
      {experiences.map((e, i) => (
        <Section
          key={e.slug}
          id={e.slug}
          className={i % 2 === 0 ? "bg-surface" : ""}
        >
          <Container>
            <Eyebrow>
              {t.experiences.experienceLabel} 0{i + 1}
            </Eyebrow>
            <h2 className="font-display text-5xl">
              {experienceCopy(locale, e).name}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-earth">
              {experienceCopy(locale, e).description}
            </p>
            {e.icon === "food" && (
              <div className="relative mt-8 aspect-[4/3] max-w-2xl overflow-hidden rounded-2xl bg-sand sm:aspect-[16/9]">
                <Image
                  src={images.food}
                  alt={t.photoAlt.food}
                  fill
                  sizes="(min-width: 768px) 672px, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {destinations
                .filter((d) => e.destinations.includes(d.slug))
                .map((d) => (
                  <DestinationCard
                    key={d.slug}
                    destination={d}
                    locale={locale}
                  />
                ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-sand pt-6">
              <h3 className="text-sm font-semibold">
                {t.experiences.relatedTitle}
              </h3>
              {sampleItineraries
                .filter((s) =>
                  s.stops.some((stop) => e.destinations.includes(stop.slug)),
                )
                .map((s) => (
                  <Link
                    key={s.id}
                    href={`/plan?sample=${s.id}`}
                    className="min-h-11 py-3 text-sm text-forest underline underline-offset-4"
                  >
                    {itineraryCopy(locale, s).title}
                  </Link>
                ))}
              {!sampleItineraries.some((s) =>
                s.stops.some((stop) => e.destinations.includes(stop.slug)),
              ) && (
                <Link href="/plan" className="text-sm underline">
                  {t.experiences.buildOwn}
                </Link>
              )}
            </div>
          </Container>
        </Section>
      ))}
    </>
  );
}
