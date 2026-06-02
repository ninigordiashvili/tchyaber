import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import DesignDetail from "@/components/DesignDetail";
import { designs } from "@/lib/data";
import { designSlug, getDesignBySlug, getDesignDescription } from "@/lib/slug";

const BASE = "https://tchyaber.com";

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return designs.map((d) => ({ slug: designSlug(d) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const design = getDesignBySlug(slug);
  if (!design) return {};

  const isKa = lang === "ka";
  const title = isKa
    ? `${design.title} — ${design.style} ტატუ დიზაინი · ჭიაბერი თბილისი`
    : `${design.title} — ${design.style} Tattoo Design · Tchyaber Tbilisi`;
  const description = getDesignDescription(design, lang).slice(0, 160);

  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}/designs/${slug}`,
      languages: {
        en: `/en/designs/${slug}`,
        ka: `/ka/designs/${slug}`,
        "x-default": `/en/designs/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      url: `${BASE}/${lang}/designs/${slug}`,
      title,
      description,
      images: [{ url: "/designs/mockup.avif", alt: `${design.title} — ${design.style} tattoo design by Tchyaber` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/designs/mockup.avif"],
    },
  };
}

export default async function DesignPage({ params }: Props) {
  const { lang, slug } = await params;
  const design = getDesignBySlug(slug);
  if (!design) notFound();

  return (
    <>
      <Nav />
      <main>
        <DesignDetail design={design} lang={lang} slug={slug} variant="page" />
      </main>
      <Footer />
    </>
  );
}
