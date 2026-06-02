import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WorkDetail from "@/components/WorkDetail";
import { works } from "@/lib/data";
import { workSlug, getWorkBySlug, getWorkDescription } from "@/lib/slug";

const BASE = "https://tchyaber.com";

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return works.map((w) => ({ slug: workSlug(w) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return {};

  const isKa = lang === "ka";
  const title = isKa
    ? `${work.title} — ტატუ ჭიაბერისგან, თბილისი ${work.year}`
    : `${work.title} — Healed Tattoo by Tchyaber, Tbilisi ${work.year}`;
  const description = getWorkDescription(work, lang).slice(0, 160);

  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}/works/${slug}`,
      languages: {
        en: `/en/works/${slug}`,
        ka: `/ka/works/${slug}`,
        "x-default": `/en/works/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      url: `${BASE}/${lang}/works/${slug}`,
      title,
      description,
      images: work.image
        ? [{ url: work.image, alt: `${work.title} — tattoo by Tchyaber, Tbilisi ${work.year}` }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: work.image ? [work.image] : [],
    },
  };
}

export default async function WorkPage({ params }: Props) {
  const { lang, slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  return (
    <>
      <Nav />
      <main>
        <WorkDetail work={work} lang={lang} slug={slug} variant="page" />
      </main>
      <Footer />
    </>
  );
}
