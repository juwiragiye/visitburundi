import { destinationCopy, destinationLabel } from "@/lib/i18n/preview-content";
import type { Locale } from "@/lib/i18n/locales";
import Image from "next/image";
import Link from "@/components/localized-link";
import { ArrowUpRight } from "lucide-react";
import type { Destination } from "@/data/destinations";
import { Badge } from "./ui";
export function DestinationCard({
  destination,
  locale,
  priority = false,
}: {
  destination: Destination;
  locale: Locale;
  priority?: boolean;
}) {
  const { name, summary } = destinationCopy(locale, destination);
  return (
    <article className="group">
      <Link href={`/destinations/${destination.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-[2.75rem] rounded-b-lg bg-sand">
          <Image
            src={destination.image}
            alt={name}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            priority={priority}
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <Badge className="absolute top-4 left-4 border-0 bg-ivory text-forest">
            {destinationLabel(locale, destination.category)}
          </Badge>
        </div>
        <div className="pt-5">
          <p className="text-[10px] font-semibold tracking-[.14em] text-earth uppercase">
            {destinationLabel(locale, destination.region)}
          </p>
          <div className="mt-2 flex items-start justify-between gap-3">
            <h3 className="font-display text-3xl leading-tight group-hover:text-warm-red">
              {name}
            </h3>
            <ArrowUpRight className="mt-1 shrink-0" size={20} />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-earth">{summary}</p>
        </div>
      </Link>
    </article>
  );
}
