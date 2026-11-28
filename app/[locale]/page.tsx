import { experienceCopy } from "@/lib/i18n/preview-content";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/localized-link";
import {
  ArrowRight,
  ArrowUpRight,
  Waves,
  TreePine,
  Drum,
  Mountain,
  Utensils,
  Landmark,
  Compass,
} from "lucide-react";
import { Container, Section, Eyebrow, ButtonLink } from "@/components/ui";
import { Reveal } from "@/components/ui/interactive";
import { IntentSearch, BurundiMap } from "@/components/discovery";
import { DestinationCard } from "@/components/destination-card";
import { ItineraryCard } from "@/components/itinerary-card";
import { Newsletter } from "@/components/forms";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { sampleItineraries } from "@/data/sampleItineraries";
import { images } from "@/lib/images";
import { defaultLocale, getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { home } = getDictionary(locale);
  return pageMetadata(locale, "", home.metaTitle, home.metaDescription);
}

const icons = {
  culture: Drum,
  nature: TreePine,
  lake: Waves,
  adventure: Mountain,
  food: Utensils,
  heritage: Landmark,
};
export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const t = getDictionary(locale);
  return (
    <>
      <section className="border-b border-sand bg-canvas">
        <Container className="grid items-center gap-8 pt-10 pb-8 md:pt-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-x-16">
          <div className="min-w-0 lg:pb-8">
            <h1 className="font-display text-[clamp(3rem,6vw,6.25rem)] leading-[.92] font-semibold tracking-tight text-forest">
              {t.home.title1}{" "}
              <em className="block font-medium text-lake">{t.home.title2}</em>
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-earth sm:text-lg">
              {t.home.intro}
            </p>
            <ButtonLink href="/destinations" className="mt-7">
              {t.home.findYourBurundi}{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </ButtonLink>
          </div>
          <figure className="min-w-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-t-[4rem] rounded-b-xl bg-sand sm:rounded-t-[7rem]">
              <Image
                src={images.hero}
                alt={t.home.heroAlt}
                fill
                preload
                sizes="(min-width: 1280px) 650px, (min-width: 1024px) 53vw, 92vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 border-l-2 border-warm-red pl-3 text-xs text-earth">
              {t.home.heroCredit}
            </figcaption>
          </figure>
          <div className="lg:col-span-2">
            <IntentSearch />
          </div>
        </Container>
      </section>
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 border-b border-sand py-9 lg:grid-cols-4">
          {t.home.quickFacts.map((f) => (
            <div key={f.label}>
              <p className="mb-2 text-[10px] font-semibold tracking-widest text-earth uppercase">
                {f.label}
              </p>
              <p className="text-sm font-semibold text-forest">{f.value}</p>
              <p className="mt-1 text-xs text-earth">{f.note}</p>
            </div>
          ))}
        </div>
      </Container>
      <Section>
        <Container>
          <Reveal>
            <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow>{t.home.placesEyebrow}</Eyebrow>
                <h2 className="font-display text-5xl sm:text-6xl">
                  {t.home.placesTitle1}{" "}
                  <em className="text-warm-red">{t.home.placesTitle2}</em>
                </h2>
              </div>
              <Link
                href="/destinations"
                className="inline-flex min-h-11 items-center gap-3 text-sm font-semibold"
              >
                {t.home.allDestinations} <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid gap-9 md:grid-cols-3">
              {[destinations[0], destinations[1], destinations[7]].map((d) => (
                <DestinationCard key={d.slug} destination={d} locale={locale} />
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section className="bg-sage/50">
        <Container>
          <Reveal className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative aspect-[5/4] overflow-hidden rounded-t-[4rem] rounded-b-xl">
              <Image
                src={images.hills}
                alt="The Source du Nil at Rutovu, in Burundi’s southern highlands"
                fill
                sizes="(max-width:1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:pl-8">
              <Eyebrow>{t.home.whyEyebrow}</Eyebrow>
              <h2 className="font-display text-5xl leading-tight sm:text-6xl">
                {t.home.whyTitle1}
                <br />
                <em className="text-forest-light">{t.home.whyTitle2}</em>
              </h2>
              <p className="mt-6 text-base leading-8 text-earth">
                {t.home.whyP1}
              </p>
              <p className="mt-4 text-base leading-8 text-earth">
                {t.home.whyP2}
              </p>
              <Link
                href="/about"
                className="mt-7 inline-flex min-h-11 items-center gap-3 text-sm font-semibold"
              >
                {t.home.whyLink} <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section>
        <Container>
          <Eyebrow>{t.home.curiosityEyebrow}</Eyebrow>
          <h2 className="font-display text-5xl sm:text-6xl">
            {t.home.curiosityTitle}
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((e) => {
              const Icon = icons[e.icon];
              return (
                <Link
                  href={`/experiences#${e.slug}`}
                  key={e.slug}
                  className="group rounded-2xl border border-sand p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-lift"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={26}
                      strokeWidth={1.3}
                      className="text-warm-red"
                    />
                  </div>
                  <h3 className="mt-7 font-display text-3xl">
                    {experienceCopy(locale, e).name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-earth">
                    {experienceCopy(locale, e).description}
                  </p>
                  <ArrowUpRight
                    size={18}
                    className="mt-5 transition group-hover:translate-x-1"
                  />
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>
      <Section className="bg-forest text-ivory">
        <Container>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>{t.home.structureEyebrow}</Eyebrow>
              <h2 className="font-display text-5xl sm:text-6xl">
                {t.home.structureTitle}
              </h2>
            </div>
            <Link
              href="/plan"
              className="inline-flex min-h-11 items-center gap-3 text-sm"
            >
              {t.home.openPlanner} <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="grid gap-6 text-ink md:grid-cols-3">
            {sampleItineraries.map((trip) => (
              <ItineraryCard key={trip.id} trip={trip} />
            ))}
          </div>
          <p className="mt-6 text-xs text-white/75">{t.home.sampleNote}</p>
        </Container>
      </Section>
      <Section>
        <Container>
          <div className="mb-10 text-center">
            <Eyebrow>{t.home.senseEyebrow}</Eyebrow>
            <h2 className="font-display text-5xl sm:text-6xl">
              {t.home.senseTitle1}
              <br />
              <em className="text-warm-red">{t.home.senseTitle2}</em>
            </h2>
            <p className="mt-4 text-sm text-earth">{t.home.senseNote}</p>
          </div>
          <BurundiMap />
        </Container>
      </Section>
      <Section className="border-y border-sand bg-white">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <Compass
              className="mb-5 text-warm-red"
              size={28}
              strokeWidth={1.3}
            />
            <Eyebrow>{t.home.prepEyebrow}</Eyebrow>
            <h2 className="font-display text-5xl">
              {t.home.prepTitle1}
              <br />
              {t.home.prepTitle2}
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-earth">{t.home.prepBody}</p>
            <p className="mt-4 text-sm font-semibold text-warm-red">
              {t.home.prepVerify}
            </p>
            <ButtonLink href="/visit" className="mt-7">
              {t.home.prepCta} <ArrowRight size={18} />
            </ButtonLink>
          </div>
        </Container>
      </Section>
      <Section>
        <Container className="grid gap-8 md:grid-cols-2">
          <div>
            <Eyebrow>{t.home.journalEyebrow}</Eyebrow>
            <h2 className="font-display text-4xl">{t.home.journalTitle}</h2>
            <p className="mt-4 max-w-md text-earth">{t.home.journalNote}</p>
          </div>
          <Newsletter />
        </Container>
      </Section>
      <section className="bg-sand py-14">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="font-display text-4xl sm:text-5xl">
            {t.home.closingTitle}
          </h2>
          <ButtonLink href="/plan">
            {t.home.closingCta} <ArrowUpRight size={18} />
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
