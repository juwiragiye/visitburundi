"use client";
import {
  destinationCopy,
  destinationLabel,
  experienceCopy,
} from "@/lib/i18n/preview-content";
import { useOptimistic, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "@/components/localized-link";
import { Search, ArrowRight, SlidersHorizontal, MapPin } from "lucide-react";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { useLocale, useTranslations } from "@/components/i18n";
import { localizedPath } from "@/lib/i18n/locales";
import { Button, Input, Select } from "./ui";
import { DestinationCard } from "./destination-card";
// Phase 2: booking availability must come from a verified provider, never these date cues.
export function IntentSearch() {
  const router = useRouter();
  const locale = useLocale();
  const destinationsPath = localizedPath(locale, "/destinations");
  const t = useTranslations();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const params = new URLSearchParams();
        for (const key of ["q", "date", "interest"]) {
          const value = String(data.get(key) ?? "").trim();
          if (value) params.set(key, value);
        }
        router.push(
          params.size ? `${destinationsPath}?${params}` : destinationsPath,
        );
      }}
      className="relative rounded-xl border border-forest/15 bg-ivory p-4 text-ink sm:p-5"
    >
      <div className="grid gap-3 md:grid-cols-[1.25fr_1fr_1fr_auto]">
        <div>
          <label
            htmlFor="intent-destination"
            className="mb-2 flex items-center gap-2 text-[10px] font-semibold tracking-[.13em] uppercase"
          >
            <MapPin size={13} /> {t.intent.destinationLabel}
          </label>
          <Input
            id="intent-destination"
            name="q"
            list="destination-options"
            placeholder={t.intent.destinationPlaceholder}
            className="border-0 bg-surface"
          />
          <datalist id="destination-options">
            {destinations.map((d) => (
              <option value={destinationCopy(locale, d).name} key={d.slug} />
            ))}
          </datalist>
        </div>
        <div>
          <label
            htmlFor="intent-date"
            className="mb-2 block text-[10px] font-semibold tracking-[.13em] uppercase"
          >
            {t.intent.dateLabel}
          </label>
          <Input
            id="intent-date"
            name="date"
            type="date"
            className="min-w-0 border-0 bg-surface"
          />
        </div>
        <div>
          <label
            htmlFor="intent-interest"
            className="mb-2 block text-[10px] font-semibold tracking-[.13em] uppercase"
          >
            {t.intent.interestLabel}
          </label>
          <Select id="intent-interest" name="interest" className="border-0">
            <option value="">{t.intent.interestAll}</option>
            {experiences.map((e) => (
              <option key={e.slug} value={e.slug}>
                {t.categories[e.icon]}
              </option>
            ))}
          </Select>
        </div>
        <Button
          className="self-end bg-red-solid hover:bg-red-solid/90"
          type="submit"
        >
          {t.intent.submit} <ArrowRight size={18} />
        </Button>
      </div>
      <p className="mt-3 text-[10px] text-earth">{t.intent.note}</p>
    </form>
  );
}
export function DestinationExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const locale = useLocale();
  const destinationsPath = localizedPath(locale, "/destinations");
  const t = useTranslations();
  const query = params.get("q") ?? "";
  const [searchQuery, setSearchQuery] = useOptimistic(query);
  const [, startSearchTransition] = useTransition();
  const category = params.get("category") ?? "";
  const region = params.get("region") ?? "";
  const season = params.get("season") ?? "";
  const interest = params.get("interest") ?? "";
  const date = params.get("date");
  const related = experiences.find((e) => e.slug === interest)?.destinations;
  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(
      next.size ? `${destinationsPath}?${next}` : destinationsPath,
      { scroll: false },
    );
  }
  const results = destinations.filter((d) => {
    const translated = destinationCopy(locale, d);
    return (
      (!searchQuery ||
        `${d.name} ${d.summary} ${translated.name} ${translated.summary}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase())) &&
      (!category || d.category === category) &&
      (!region || d.region === region) &&
      (!season || d.bestSeason === season) &&
      (!related || related.includes(d.slug))
    );
  });
  return (
    <>
      <div className="rounded-2xl border border-sand bg-surface p-5">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold">
          <SlidersHorizontal size={16} /> {t.destinations.filtersTitle}
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <div>
            <label htmlFor="filter-search" className="mb-2 block text-xs">
              {t.destinations.searchLabel}
            </label>
            <div className="relative">
              <Input
                id="filter-search"
                type="search"
                placeholder={t.destinations.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => {
                  const value = e.target.value;
                  startSearchTransition(() => {
                    setSearchQuery(value);
                    update("q", value);
                  });
                }}
                className="pr-9"
              />
              <Search
                size={16}
                className="pointer-events-none absolute top-4 right-3"
              />
            </div>
          </div>
          {[
            {
              id: "category",
              label: t.destinations.categoryLabel,
              allLabel: t.destinations.allCategories,
              value: category,
              options: [...new Set(destinations.map((d) => d.category))],
            },
            {
              id: "region",
              label: t.destinations.regionLabel,
              allLabel: t.destinations.allRegions,
              value: region,
              options: [...new Set(destinations.map((d) => d.region))],
            },
            {
              id: "season",
              label: t.destinations.seasonLabel,
              allLabel: t.destinations.allSeasons,
              value: season,
              options: [...new Set(destinations.map((d) => d.bestSeason))],
            },
          ].map((f) => (
            <div key={f.id}>
              <label htmlFor={`filter-${f.id}`} className="mb-2 block text-xs">
                {f.label}
              </label>
              <Select
                id={`filter-${f.id}`}
                value={f.value}
                onChange={(e) => update(f.id, e.target.value)}
              >
                <option value="">{f.allLabel}</option>
                {f.options.map((o) => (
                  <option key={o} value={o}>
                    {destinationLabel(locale, o)}
                  </option>
                ))}
              </Select>
            </div>
          ))}
          <div>
            <label htmlFor="filter-interest" className="mb-2 block text-xs">
              {t.destinations.interestLabel}
            </label>
            <Select
              id="filter-interest"
              value={interest}
              onChange={(e) => update("interest", e.target.value)}
            >
              <option value="">{t.destinations.allInterests}</option>
              {experiences.map((e) => (
                <option value={e.slug} key={e.slug}>
                  {experienceCopy(locale, e).name}
                </option>
              ))}
            </Select>
          </div>
        </div>
        <p className="mt-4 text-xs text-earth">{t.destinations.seasonNote}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 py-7">
        <p role="status" aria-live="polite" className="text-sm text-earth">
          {results.length}{" "}
          {results.length === 1
            ? t.common.destinationOne
            : t.common.destinationMany}
          {date ? ` · ${t.destinations.planningCue}: ${date}` : ""}
        </p>
        <Link
          href="/destinations"
          scroll={false}
          className="min-h-11 py-3 text-sm font-semibold underline underline-offset-4"
        >
          {t.destinations.clearFilters}
        </Link>
      </div>
      <h2 className="sr-only">{t.destinations.resultsHeading}</h2>
      {results.length ? (
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((d) => (
            <DestinationCard key={d.slug} destination={d} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-sage px-6 py-16 text-center">
          <h2 className="font-display text-4xl">{t.destinations.emptyTitle}</h2>
          <p className="mt-4 text-earth">{t.destinations.emptyBody}</p>
          <Button
            className="mt-6"
            onClick={() => router.replace(destinationsPath, { scroll: false })}
          >
            {t.destinations.resetFilters}
          </Button>
        </div>
      )}
    </>
  );
}
