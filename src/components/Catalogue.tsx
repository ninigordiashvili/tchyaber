"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./Catalogue.module.css";
import { works, designs } from "@/lib/data";
import { workSlug, designSlug } from "@/lib/slug";
import { useT } from "@/lib/i18n";

const rowWorks = works.slice(0, 4);
const rowDesigns = designs.slice(0, 5);

export default function Catalogue() {
  const { t, lang } = useT();

  return (
    <section id="portfolio" className={`section ${styles.section}`}>
      <span id="designs" className={styles.anchor} aria-hidden />
      <div className="container">
        <header className={styles.header}>
          <div>
            <span className="bracket-label">{t("catalogue.eyebrow")}</span>
            <h2 className="h-section">{t("catalogue.title")}</h2>
          </div>
          <p className="body-lg">{t("catalogue.lede")}</p>
        </header>

        <div className={styles.row}>
          <div className={styles.rowHead}>
            <span className={styles.rowTitle}>{t("catalogue.worksTitle")}</span>
            <span className={styles.rowMeta}>// {works.length} {t("catalogue.archived")}</span>
          </div>
          <div className={`${styles.grid} ${styles.gridWorks}`}>
            {rowWorks.map((w, i) => {
              const isFeatured = i === 0;
              return (
                <motion.div
                  key={w.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
                  className={isFeatured ? styles.cardFeaturedWrap : undefined}
                >
                  <Link
                    href={`/${lang}/works/${workSlug(w)}`}
                    className={`${styles.card} ${isFeatured ? styles.cardFeatured : ""}`}
                    aria-label={`Open ${w.title}`}
                  >
                    <div className={styles.cardImage}>
                      {isFeatured && w.video ? (
                        <video
                          src={w.video}
                          poster={w.image}
                          muted
                          playsInline
                          loop
                          autoPlay
                          preload="metadata"
                          aria-label={`${w.title} — tattoo by Tchyaber, Tbilisi ${w.year}`}
                          className={styles.cardVideo}
                          style={{ objectPosition: w.focal ?? "50% 35%" }}
                        />
                      ) : w.image ? (
                        <Image
                          src={w.image}
                          alt={`${w.title} — tattoo by Tchyaber, Tbilisi ${w.year}`}
                          fill
                          sizes={isFeatured ? "(max-width: 900px) 100vw, 40vw" : "(max-width: 900px) 50vw, 20vw"}
                          className={styles.cardPhoto}
                          style={{ objectPosition: w.focal ?? "50% 35%" }}
                        />
                      ) : (
                        <span className={styles.cardGlyph} />
                      )}
                      <span className={styles.cardScrim} aria-hidden />
                      <span className={styles.cardCode}>// {w.index}</span>
                      <span className={`${styles.cardStatus} ${styles.statusHealed}`}>{t("catalogue.status.healed")}</span>
                      {isFeatured && (
                        <span className={styles.featuredBadge}>
                          <span>{t("catalogue.featured")}</span>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M1 6H11M11 6L6 1M11 6L6 11" stroke="currentColor" strokeWidth="1.4" />
                          </svg>
                        </span>
                      )}
                    </div>
                    <div className={styles.cardMeta}>
                      <span className={styles.cardTitle}>{w.title}</span>
                      <span className={styles.cardSub}>{t("catalogue.yearLabel")} {w.year}</span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.rowHead}>
            <span className={styles.rowTitle}>{t("catalogue.designsTitle")}</span>
            <span className={styles.rowMeta}>// {designs.length} {t("catalogue.live")}</span>
          </div>
          <div className={styles.grid}>
            {rowDesigns.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <Link
                  href={`/${lang}/designs/${designSlug(d)}`}
                  className={styles.card}
                  aria-label={`Open ${d.title}`}
                >
                  <div className={styles.cardImage}>
                    <Image
                      src="/designs/mockup.avif"
                      alt={`${d.title} — ${d.style} tattoo design for ${d.placement} (${d.size}) by Tchyaber, Tbilisi`}
                      fill
                      sizes="(max-width: 900px) 50vw, 20vw"
                      className={styles.designPhoto}
                    />
                    <span className={styles.cardScrim} aria-hidden />
                    <span className={styles.cardCode}>{d.code}</span>
                    <span className={`${styles.cardStatus} ${styles[`status_${d.status.replace("-", "_")}`]}`}>
                      {t(`catalogue.status.${d.status}`)}
                    </span>
                  </div>
                  <div className={styles.cardMeta}>
                    <span className={styles.cardTitle}>{d.title}</span>
                    <span className={styles.cardSub}>{d.style} · {d.size} · {d.placement}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
