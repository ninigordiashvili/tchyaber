"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Faq.module.css";
import { useT } from "@/lib/i18n";

type FaqItem = { q: string; a: string };

export default function Faq() {
  const { t, tObj } = useT();
  const items = tObj<FaqItem[]>("faq.items");
  const list = Array.isArray(items) ? items : [];
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" className={`section ${styles.section}`}>
      <div className="container">
        <header className={styles.header}>
          <div>
            <span className="bracket-label">{t("faq.eyebrow")}</span>
            <h2 className="h-section">{t("faq.title")}</h2>
          </div>
          <p className="body-lg">{t("faq.lede")}</p>
        </header>

        <ul className={styles.list}>
          {list.map((item, i) => {
            const isOpen = openIdx === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <li key={i} className={styles.item}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className={styles.q}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                  >
                    <span className={styles.qIndex}>0{i + 1}</span>
                    <span className={styles.qText}>{item.q}</span>
                    <span className={styles.qIcon} aria-hidden>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7H12" stroke="currentColor" strokeWidth="1.4" />
                        <path
                          d="M7 2V12"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          className={styles.iconVertical}
                        />
                      </svg>
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <p className={styles.a}>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: list.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
    </section>
  );
}
