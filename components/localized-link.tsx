"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLocale } from "@/components/i18n";
import { localizedPath } from "@/lib/i18n/locales";

export default function LocalizedLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const locale = useLocale();
  const isSitePath = href.startsWith("/") && !href.startsWith("//");

  return (
    <Link href={isSitePath ? localizedPath(locale, href) : href} {...props} />
  );
}
