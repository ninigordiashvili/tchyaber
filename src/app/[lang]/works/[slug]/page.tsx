import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { works } from "@/lib/data";
import { workSlug, getWorkBySlug, getWorkDescription } from "@/lib/slug";
import styles from "@/components/ItemDetail.module.css";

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
    ? `${work.title} — ტატუ ჩაიბერისგან, თბილისი ${work.year}`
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

  const isKa = lang === "ka";
  const description = getWorkDescription(work, lang);
  const related = works.filter((w) => w.id !== work.id).slice(0, 4);

  const labels = isKa
    ? { back: "← უკან პორტფოლიოში", year: "წელი", format: "ფორმატი", edition: "გამოცემა", oneOfOne: "უნიკალური", related: "სხვა ნამუშევრები", relatedMeta: "ჩაიბერი — შერჩეული არქივი", cta: "დაჯავშნე მსგავსი ნამუშევარი", note: "/* ავტომატური აღწერა — შეცვალე ხელით */" }
    : { back: "← Back to portfolio", year: "Year", format: "Format", edition: "Edition", oneOfOne: "One-of-one", related: "More healed work", relatedMeta: "Tchyaber — curated archive", cta: "Book a similar piece", note: "/* templated description — replace with custom copy */" };

  return (
    <>
      <Nav />
      <main>
        <article className={`container ${styles.article}`}>
          <Link href={`/${lang}#portfolio`} className={styles.back}>
            {labels.back}
          </Link>

          <header className={styles.header}>
            <div>
              <span className={styles.index}>// {work.index}</span>
              <h1 className={styles.title}>{work.title}</h1>
            </div>
            <div className={styles.headerMeta}>
              {labels.year} · {work.year}
            </div>
          </header>

          <figure className={styles.figure}>
            {work.image ? (
              <Image
                src={work.image}
                alt={`${work.title} — tattoo by Tchyaber, Tbilisi ${work.year}`}
                fill
                sizes="(max-width: 900px) 100vw, 1200px"
                preload
                fetchPriority="high"
                className={styles.image}
                style={{ objectPosition: work.focal ?? "50% 35%" }}
              />
            ) : (
              <span className={styles.glyph}>{work.index}</span>
            )}
            <span className={styles.imageScrim} aria-hidden />
          </figure>

          <div className={styles.content}>
            <div>
              <p className={styles.description}>{description}</p>
              <p className={styles.note}>{labels.note}</p>
            </div>

            <aside className={styles.meta}>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>{labels.year}</span>
                <span className={styles.metaValue}>{work.year}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>{labels.format}</span>
                <span className={styles.metaValue}>{work.span}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>{labels.edition}</span>
                <span className={`${styles.metaValue} ${styles.statusOneOfOne}`}>{labels.oneOfOne}</span>
              </div>
              <Link href={`/${lang}/book`} className={styles.cta}>
                <span>{labels.cta}</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </Link>
            </aside>
          </div>

          {related.length > 0 && (
            <>
              <div className={styles.relatedHeader}>
                <h2 className={styles.relatedTitle}>{labels.related}</h2>
                <span className={styles.relatedMeta}>{labels.relatedMeta}</span>
              </div>
              <ul className={styles.relatedGrid}>
                {related.map((w) => (
                  <li key={w.id}>
                    <Link
                      href={`/${lang}/works/${workSlug(w)}`}
                      className={styles.relatedCard}
                    >
                      {w.image && (
                        <Image
                          src={w.image}
                          alt={`${w.title} — tattoo by Tchyaber`}
                          fill
                          sizes="(max-width: 900px) 50vw, 20vw"
                          className={styles.relatedImage}
                          style={{ objectPosition: w.focal ?? "50% 35%" }}
                        />
                      )}
                      <span className={styles.relatedCode}>// {w.index}</span>
                      <span className={styles.relatedLabel}>{w.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </article>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "VisualArtwork",
              name: work.title,
              creator: { "@type": "Person", name: "Tchyaber" },
              artMedium: "Tattoo (blackwork, fine line)",
              artform: "Tattooing",
              image: work.image ? `${BASE}${work.image}` : undefined,
              dateCreated: work.year,
              url: `${BASE}/${lang}/works/${slug}`,
              inLanguage: lang,
              isPartOf: {
                "@type": "TattooParlor",
                name: "Tchyaber",
                address: { "@type": "PostalAddress", addressLocality: "Tbilisi", addressCountry: "GE" },
              },
            }),
          }}
        />
      </main>
      <Footer />
    </>
  );
}
