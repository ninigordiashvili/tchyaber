import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { designs, type Design } from "@/lib/data";
import { designSlug, getDesignBySlug, getDesignDescription } from "@/lib/slug";
import styles from "@/components/ItemDetail.module.css";

const BASE = "https://tchyaber.com";

const AVAILABILITY_SCHEMA: Record<Design["status"], string> = {
  available: "https://schema.org/InStock",
  reserved: "https://schema.org/Reserved",
  "one-of-one": "https://schema.org/LimitedAvailability",
};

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
    ? `${design.title} — ${design.style} ტატუ დიზაინი · ჩაიბერი თბილისი`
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
      images: [{ url: "/designs/mockup.png", alt: `${design.title} — ${design.style} tattoo design by Tchyaber` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/designs/mockup.png"],
    },
  };
}

export default async function DesignPage({ params }: Props) {
  const { lang, slug } = await params;
  const design = getDesignBySlug(slug);
  if (!design) notFound();

  const isKa = lang === "ka";
  const description = getDesignDescription(design, lang);
  const related = designs.filter((d) => d.id !== design.id).slice(0, 4);

  const statusKa: Record<Design["status"], string> = {
    available: "ხელმისაწვდომი",
    reserved: "დაჯავშნული",
    "one-of-one": "უნიკალური",
  };

  const labels = isKa
    ? { back: "← უკან პორტფოლიოში", style: "სტილი", size: "ზომა", placement: "განთავსება", status: "სტატუსი", related: "სხვა დიზაინები", relatedMeta: "ჩაიბერი — ფლეშ კოლექცია", cta: "დაჯავშნე ეს დიზაინი", note: "/* ავტომატური აღწერა — შეცვალე ხელით */" }
    : { back: "← Back to portfolio", style: "Style", size: "Size", placement: "Placement", status: "Status", related: "More available designs", relatedMeta: "Tchyaber — flash collection", cta: "Book this design", note: "/* templated description — replace with custom copy */" };

  const statusLabel = isKa ? statusKa[design.status] : design.status;
  const statusClass =
    design.status === "available"
      ? styles.statusAvailable
      : design.status === "reserved"
        ? styles.statusReserved
        : styles.statusOneOfOne;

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
              <span className={styles.index}>{design.code}</span>
              <h1 className={styles.title}>{design.title}</h1>
            </div>
            <div className={styles.headerMeta}>
              {design.style} · {design.placement}
            </div>
          </header>

          <figure className={`${styles.figure} ${styles.figureWide}`}>
            <Image
              src="/designs/mockup.png"
              alt={`${design.title} — ${design.style} tattoo design for ${design.placement} by Tchyaber, Tbilisi`}
              fill
              sizes="(max-width: 900px) 100vw, 1200px"
              preload
              fetchPriority="high"
              className={styles.imageDesign}
            />
          </figure>

          <div className={styles.content}>
            <div>
              <p className={styles.description}>{description}</p>
              <p className={styles.note}>{labels.note}</p>
            </div>

            <aside className={styles.meta}>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>{labels.style}</span>
                <span className={styles.metaValue}>{design.style}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>{labels.size}</span>
                <span className={styles.metaValue}>{design.size}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>{labels.placement}</span>
                <span className={styles.metaValue}>{design.placement}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>{labels.status}</span>
                <span className={`${styles.metaValue} ${statusClass}`}>{statusLabel}</span>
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
                {related.map((d) => (
                  <li key={d.id}>
                    <Link
                      href={`/${lang}/designs/${designSlug(d)}`}
                      className={styles.relatedCard}
                    >
                      <Image
                        src="/designs/mockup.png"
                        alt={`${d.title} — ${d.style} tattoo design`}
                        fill
                        sizes="(max-width: 900px) 50vw, 20vw"
                        className={styles.relatedImage}
                      />
                      <span className={styles.relatedCode}>{d.code}</span>
                      <span className={styles.relatedLabel}>{d.title}</span>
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
              "@type": "CreativeWork",
              name: design.title,
              creator: { "@type": "Person", name: "Tchyaber" },
              about: `${design.style} tattoo design`,
              image: `${BASE}/designs/mockup.png`,
              url: `${BASE}/${lang}/designs/${slug}`,
              inLanguage: lang,
              isPartOf: {
                "@type": "TattooParlor",
                name: "Tchyaber",
                address: { "@type": "PostalAddress", addressLocality: "Tbilisi", addressCountry: "GE" },
              },
              offers: {
                "@type": "Offer",
                availability: AVAILABILITY_SCHEMA[design.status],
                url: `${BASE}/${lang}/book`,
              },
            }),
          }}
        />
      </main>
      <Footer />
    </>
  );
}
