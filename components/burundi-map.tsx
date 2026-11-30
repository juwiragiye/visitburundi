"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  boundaryLicense,
  boundarySource,
  provinceBoundaries,
  provinceDestinations,
  provinces,
  type Province,
} from "@/data/provinces";
import { findDestination } from "@/data/destinations";
import { destinationCopy } from "@/lib/i18n/preview-content";
import { useLocale, useTranslations } from "@/components/i18n";
import Link from "@/components/localized-link";

export function BurundiMap() {
  const locale = useLocale();
  const { map } = useTranslations();
  const [selected, setSelected] = useState<Province>("Bujumbura");

  return (
    <div className="grid overflow-hidden rounded-3xl border border-sand lg:grid-cols-[1.1fr_1fr]">
      <figure className="flex min-w-0 flex-col items-center bg-sage/55 px-3 pt-4 pb-5 sm:px-6">
        <svg
          viewBox="0 0 405 470"
          className="w-full max-w-[440px]"
          aria-hidden="true"
        >
          {provinces.map((province) => {
            const {
              path,
              label: [x, y],
            } = provinceBoundaries[province];
            const active = selected === province;
            return (
              <g key={province}>
                <path
                  d={path}
                  fillRule="evenodd"
                  stroke="var(--color-ivory)"
                  strokeWidth="1.4"
                  onClick={() => setSelected(province)}
                  className={
                    active
                      ? "cursor-pointer fill-forest-solid"
                      : "cursor-pointer fill-map hover:fill-map-hover"
                  }
                />
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className={`pointer-events-none text-[14px] font-semibold ${active ? "fill-white" : "fill-forest"}`}
                >
                  {province}
                </text>
              </g>
            );
          })}
        </svg>
        <figcaption className="text-center text-xs leading-5 text-earth">
          {map.note}{" "}
          <a className="underline underline-offset-2" href={boundarySource}>
            BCG / OCHA (HDX)
          </a>
          {" · "}
          <a className="underline underline-offset-2" href={boundaryLicense}>
            CC BY 3.0 IGO
          </a>
        </figcaption>
      </figure>

      <div className="min-w-0 bg-surface px-5 py-7 sm:p-10">
        <fieldset>
          <legend className="text-sm font-semibold text-forest">
            {map.chooseProvince}
          </legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {provinces.map((province) => (
              <button
                type="button"
                key={province}
                onClick={() => setSelected(province)}
                aria-pressed={selected === province}
                className={`min-h-11 rounded-full border px-3.5 text-sm font-medium ${selected === province ? "border-forest-solid bg-forest-solid text-white" : "border-sand text-forest hover:bg-sage"}`}
              >
                {province}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="mt-8 border-t border-sand pt-6" aria-live="polite">
          <p className="text-xs font-semibold tracking-widest text-earth uppercase">
            {map.featuredPlaces}
          </p>
          <h3 className="mt-2 font-display text-4xl text-forest">{selected}</h3>
          <ul className="mt-4 divide-y divide-sand">
            {provinceDestinations[selected].map((slug) => {
              const destination = findDestination(slug);
              if (!destination) return null;
              const { name, summary } = destinationCopy(locale, destination);
              return (
                <li key={slug}>
                  <Link
                    href={`/destinations/${slug}`}
                    className="group flex min-h-11 items-start justify-between gap-3 py-3 text-forest"
                  >
                    <div>
                      <p className="font-semibold group-hover:underline">
                        {name}
                      </p>
                      <p className="mt-1 text-sm text-earth">{summary}</p>
                    </div>
                    <ArrowUpRight
                      size={17}
                      className="mt-1 shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
