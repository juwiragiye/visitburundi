import type { Metadata } from "next";
import { Container, PageIntro } from "@/components/ui";
import { getDictionary } from "@/lib/i18n";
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
    "/privacy",
    t.legal.privacyTitle,
    t.legal.privacyWarning,
  );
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
        eyebrow={t.legal.eyebrow}
        title={t.legal.privacyTitle}
        description={t.legal.notice}
      />
      <Container className="max-w-3xl space-y-6 pb-24 text-earth">
        <p>{t.legal.p1}</p>
        <p>{t.legal.p2}</p>
        <p>{t.legal.p3}</p>
        <p className="font-semibold text-warm-red">{t.legal.privacyWarning}</p>
      </Container>
    </>
  );
}
