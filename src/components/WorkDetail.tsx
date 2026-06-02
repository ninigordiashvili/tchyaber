import Image from "next/image";
import Link from "next/link";
import { works, type Work } from "@/lib/data";
import { workSlug, getWorkDescription } from "@/lib/slug";
import BookCta from "./BookCta";
import styles from "./ItemDetail.module.css";

const BASE = "https://tchyaber.com";

type Props = {
  work: Work;
  lang: string;
  slug: string;
  variant?: "page" | "modal";
};

export default function WorkDetail({ work, lang, slug, variant = "page" }: Props) {
  const isKa = lang === "ka";
  const isModal = variant === "modal";
  const description = getWorkDescription(work, lang);
  const related = works.filter((w) => w.id !== work.id).slice(0, 4);

  const labels = isKa
    ? { back: "← უკან პორტფოლიოში", year: "წელი", format: "ფორმატი", edition: "გამოცემა", oneOfOne: "უნიკალური", related: "სხვა ნამუშევრები", relatedMeta: "ჭიაბერი — შერჩეული არქივი", cta: "დაჯავშნე მსგავსი ნამუშევარი", note: "/* ავტომატური აღწერა — შეცვალე ხელით */" }
    : { back: "← Back to portfolio", year: "Year", format: "Format", edition: "Edition", oneOfOne: "One-of-one", related: "More healed work", relatedMeta: "Tchyaber — curated archive", cta: "Book a similar piece", note: "/* templated description — replace with custom copy */" };

  return (
    <article className={`container ${styles.article} ${isModal ? styles.articleModal : ""}`}>
      {!isModal && (
        <Link href={`/${lang}#portfolio`} className={styles.back}>
          {labels.back}
        </Link>
      )}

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
            preload={!isModal}
            fetchPriority={isModal ? "auto" : "high"}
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
          <BookCta
            label={labels.cta}
            className={styles.cta}
            context={{
              kind: "work",
              title: work.title,
              url: `${BASE}/${lang}/works/${slug}`,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/${lang}` },
              { "@type": "ListItem", position: 2, name: "Portfolio", item: `${BASE}/${lang}#portfolio` },
              { "@type": "ListItem", position: 3, name: work.title },
            ],
          }),
        }}
      />
    </article>
  );
}
