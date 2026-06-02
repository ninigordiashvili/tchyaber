import Image from "next/image";
import Link from "next/link";
import { designs, type Design } from "@/lib/data";
import { designSlug, getDesignDescription } from "@/lib/slug";
import BookCta from "./BookCta";
import styles from "./ItemDetail.module.css";

const BASE = "https://tchyaber.com";

const AVAILABILITY_SCHEMA: Record<Design["status"], string> = {
  available: "https://schema.org/InStock",
  reserved: "https://schema.org/Reserved",
  "one-of-one": "https://schema.org/LimitedAvailability",
};

type Props = {
  design: Design;
  lang: string;
  slug: string;
  variant?: "page" | "modal";
};

export default function DesignDetail({ design, lang, slug, variant = "page" }: Props) {
  const isKa = lang === "ka";
  const isModal = variant === "modal";
  const description = getDesignDescription(design, lang);
  const related = designs.filter((d) => d.id !== design.id).slice(0, 4);

  const statusKa: Record<Design["status"], string> = {
    available: "ხელმისაწვდომი",
    reserved: "დაჯავშნული",
    "one-of-one": "უნიკალური",
  };

  const labels = isKa
    ? { back: "← უკან პორტფოლიოში", style: "სტილი", size: "ზომა", placement: "განთავსება", status: "სტატუსი", related: "სხვა დიზაინები", relatedMeta: "ჭიაბერი — ფლეშ კოლექცია", cta: "დაჯავშნე ეს დიზაინი", note: "/* ავტომატური აღწერა — შეცვალე ხელით */" }
    : { back: "← Back to portfolio", style: "Style", size: "Size", placement: "Placement", status: "Status", related: "More available designs", relatedMeta: "Tchyaber — flash collection", cta: "Book this design", note: "/* templated description — replace with custom copy */" };

  const statusLabel = isKa ? statusKa[design.status] : design.status;
  const statusClass =
    design.status === "available"
      ? styles.statusAvailable
      : design.status === "reserved"
        ? styles.statusReserved
        : styles.statusOneOfOne;

  return (
    <article className={`container ${styles.article} ${isModal ? styles.articleModal : ""}`}>
      {!isModal && (
        <Link href={`/${lang}#portfolio`} className={styles.back}>
          {labels.back}
        </Link>
      )}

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
          src="/designs/mockup.avif"
          alt={`${design.title} — ${design.style} tattoo design for ${design.placement} by Tchyaber, Tbilisi`}
          fill
          sizes="(max-width: 900px) 100vw, 1200px"
          preload={!isModal}
          fetchPriority={isModal ? "auto" : "high"}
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
          <BookCta
            label={labels.cta}
            className={styles.cta}
            context={{
              kind: "design",
              title: design.title,
              url: `${BASE}/${lang}/designs/${slug}`,
            }}
          />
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
                    src="/designs/mockup.avif"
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: design.title,
            creator: { "@type": "Person", name: "Tchyaber" },
            about: `${design.style} tattoo design`,
            image: `${BASE}/designs/mockup.avif`,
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
              url: `${BASE}/${lang}#about`,
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/${lang}` },
              { "@type": "ListItem", position: 2, name: "Portfolio", item: `${BASE}/${lang}#portfolio` },
              { "@type": "ListItem", position: 3, name: design.title },
            ],
          }),
        }}
      />
    </article>
  );
}
