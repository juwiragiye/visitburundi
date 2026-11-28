import type { Metadata } from "next";
import { Suspense } from "react";
import { Container, PageIntro, Skeleton } from "@/components/ui";
import { Planner } from "@/components/planner";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return pageMetadata(locale, "/plan", t.plan.title, t.plan.intro);
}
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const t = getDictionary((await params).locale);
  return (
    <>
      <PageIntro
        eyebrow={t.plan.eyebrow}
        title={t.plan.title}
        description={t.plan.intro}
      />
      <Container className="pb-24">
        <Suspense fallback={<Skeleton className="h-96" />}>
          <Planner />
        </Suspense>
      </Container>
    </>
  );
}
