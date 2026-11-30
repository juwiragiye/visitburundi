"use client";
import { itineraryCopy } from "@/lib/i18n/preview-content";
import Image from "next/image";
import Link from "@/components/localized-link";
import { ArrowUpRight } from "lucide-react";
import type { SampleItinerary } from "@/data/sampleItineraries";
import { images } from "@/lib/images";
import { useLocale, useTranslations } from "@/components/i18n";
import { Badge } from "./ui";
export function ItineraryCard({ trip }: { trip: SampleItinerary }) {
  const t = useTranslations();
  const { title, description } = itineraryCopy(useLocale(), trip);
  return (
    <article className="overflow-hidden rounded-2xl border border-sand bg-surface">
      <div className="relative aspect-[16/9]">
        <Image
          src={images[trip.imageKey]}
          alt={t.photoAlt[trip.imageKey]}
          fill
          sizes="(max-width:767px) 100vw, 33vw"
          className="object-cover"
        />
        <Badge className="absolute top-4 left-4 border-0 bg-ivory text-forest">
          {trip.days} {t.common.days} · {t.common.sample}
        </Badge>
      </div>
      <div className="p-6">
        <h3 className="font-display text-3xl">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-earth">{description}</p>
        <Link
          href={`/plan?sample=${trip.id}`}
          className="mt-6 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-forest"
        >
          {t.common.makeItYours} <ArrowUpRight size={18} />
        </Link>
      </div>
    </article>
  );
}
