"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Catalogue.module.css";
import { works, designs } from "@/lib/data";
import { useT } from "@/lib/i18n";

const rowWorks = works.slice(0, 4);
const rowDesigns = designs.slice(0, 5);

export default function Catalogue() {
  const { t } = useT();
  const [active, setActive] = useState<{ kind: "work" | "design"; id: string } | null>(null);

  const activeWork = active?.kind === "work" ? works.find((w) => w.id === active.id) : undefined;
  const activeDesign = active?.kind === "design" ? designs.find((d) => d.id === active.id) : undefined;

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
          <div className={styles.grid}>
            {rowWorks.map((w, i) => {
              const isFeatured = i === 0;
              return (
                <motion.button
                  key={w.id}
                  className={`${styles.card} ${isFeatured ? styles.cardFeatured : ""}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
                  onClick={() => setActive({ kind: "work", id: w.id })}
                  aria-label={`Open ${w.title}`}
                >
                  <div className={styles.cardImage}>
                    {w.image ? (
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
                </motion.button>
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
              <motion.button
                key={d.id}
                className={styles.card}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
                onClick={() => setActive({ kind: "design", id: d.id })}
                aria-label={`Open ${d.title}`}
              >
                <div className={styles.cardImage}>
                  <Image
                    src="/designs/mockup.png"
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
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {(activeWork || activeDesign) && (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className={styles.lightboxInner}
              initial={{ scale: 0.96, y: 8 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 8 }}
              transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className={styles.lightboxClose} onClick={() => setActive(null)} aria-label="Close">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
              <div className={styles.lightboxImage}>
                {activeWork?.image && (
                  <Image
                    src={activeWork.image}
                    alt={`${activeWork.title} — tattoo by Tchyaber, Tbilisi ${activeWork.year}`}
                    fill
                    sizes="(max-width: 900px) 100vw, 540px"
                    className={styles.lightboxPhoto}
                    style={{ objectPosition: activeWork.focal ?? "50% 35%" }}
                  />
                )}
                {activeDesign && (
                  <Image
                    src="/designs/mockup.png"
                    alt={`${activeDesign.title} — ${activeDesign.style} tattoo design for ${activeDesign.placement} (${activeDesign.size}) by Tchyaber, Tbilisi`}
                    fill
                    sizes="(max-width: 900px) 100vw, 540px"
                    className={styles.lightboxDesign}
                  />
                )}
                {!activeWork?.image && !activeDesign && <span className={styles.cardGlyph} />}
              </div>
              <div className={styles.lightboxMeta}>
                {activeWork && (
                  <>
                    <span className="mono" style={{ color: "var(--accent)" }}>// {activeWork.index}</span>
                    <h3 className={styles.lightboxTitle}>{activeWork.title}</h3>
                    <dl className={styles.dl}>
                      <div><dt>{t("catalogue.lb.year")}</dt><dd>{activeWork.year}</dd></div>
                      <div><dt>{t("catalogue.lb.format")}</dt><dd>{activeWork.span}</dd></div>
                      <div><dt>{t("catalogue.lb.edition")}</dt><dd>{t("catalogue.lb.oneOfOne")}</dd></div>
                    </dl>
                  </>
                )}
                {activeDesign && (
                  <>
                    <span className="mono" style={{ color: "var(--accent)" }}>{activeDesign.code}</span>
                    <h3 className={styles.lightboxTitle}>{activeDesign.title}</h3>
                    <dl className={styles.dl}>
                      <div><dt>{t("catalogue.lb.style")}</dt><dd>{activeDesign.style}</dd></div>
                      <div><dt>{t("catalogue.lb.size")}</dt><dd>{activeDesign.size}</dd></div>
                      <div><dt>{t("catalogue.lb.placement")}</dt><dd>{activeDesign.placement}</dd></div>
                      <div><dt>{t("catalogue.lb.status")}</dt><dd>{t(`catalogue.status.${activeDesign.status}`)}</dd></div>
                    </dl>
                  </>
                )}

                <a
                  href="https://t.me/tchyaber"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.lightboxCta}
                  onClick={() => setActive(null)}
                >
                  <span>{t("hero.ctaBook")}</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
