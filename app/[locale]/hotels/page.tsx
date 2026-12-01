import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Card, Container, Eyebrow } from "@/components/ui";
import { hotels } from "@/data/hotels";
import { getDictionary } from "@/lib/i18n";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

type HotelsPageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: HotelsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { hotels: copy } = getDictionary(locale);
  return pageMetadata(locale, "/hotels", copy.title, copy.intro);
}

export default async function HotelsPage({ params }: HotelsPageProps) {
  const { locale } = await params;
  const { hotels: copy, photoAlt } = getDictionary(locale);

  return (
    <Container className="pt-10 pb-20 sm:pt-14 sm:pb-28">
      <div className="grid gap-7 overflow-hidden rounded-editorial bg-sage md:grid-cols-2 md:gap-0">
        <div className="self-center px-6 pt-9 md:p-10 lg:p-14">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1 className="font-display text-5xl text-forest sm:text-6xl lg:text-7xl">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-earth sm:text-lg">
            {copy.intro}
          </p>
        </div>
        <figure className="relative min-h-52 bg-sand md:min-h-96">
          <Image
            src={images.lake}
            alt={photoAlt.lake}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <figcaption className="absolute right-3 bottom-3 rounded-full bg-ivory px-3 py-1.5 text-xs text-forest">
            {copy.lakeCaption}
          </figcaption>
        </figure>
      </div>

      <section className="mt-12 sm:mt-16" aria-labelledby="hotel-list-title">
        <h2 id="hotel-list-title" className="font-display text-4xl sm:text-5xl">
          {copy.listTitle}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-earth">
          {copy.previewNote}
        </p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3 lg:gap-6">
          {hotels.map((hotel) => (
            <li key={hotel.id}>
              <Card className="flex h-full flex-col">
                <div className="relative aspect-[16/10] bg-sand">
                  <Image
                    src={hotel.image}
                    alt={copy.imageAlt[hotel.id]}
                    fill
                    sizes="(min-width: 1280px) 380px, (min-width: 768px) 33vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex grow flex-col p-6">
                  <p className="flex items-center gap-2 text-sm text-earth">
                    <MapPin size={16} aria-hidden="true" />
                    {hotel.city}
                  </p>
                  <h3 className="mt-3 font-display text-3xl text-forest">
                    {hotel.name}
                  </h3>
                  <p className="mt-3 grow text-sm leading-6 text-earth">
                    {copy.descriptions[hotel.id]}
                  </p>
                  <a
                    href={hotel.website}
                    aria-label={`${copy.website} · ${hotel.name}`}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-forest underline decoration-forest/40 underline-offset-4 hover:text-warm-red"
                  >
                    {copy.website}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
