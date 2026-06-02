"use client";

import { motion } from "framer-motion";
import styles from "./Contact.module.css";
import { socials } from "@/lib/data";
import { useT } from "@/lib/i18n";

const icons: Record<string, React.ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  ),
  TikTok: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 4c0 2.5 2 4.5 4.5 4.5" />
    </svg>
  ),
  Telegram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3 11l18-7-3 16-6-3-3 5-2-6 11-8" />
    </svg>
  ),
  WhatsApp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3 21l1.6-5.4A8.5 8.5 0 1 1 9 19.4L3 21z" strokeLinejoin="round" />
      <path d="M8.5 9.2c.4 1.7 1.4 3.3 2.8 4.4 1 .8 2.4 1.4 3.7 1.6.4 0 1-.2 1.4-.5l.6-.6c.2-.2.2-.4 0-.6l-1.5-1c-.2-.1-.5-.1-.7 0l-.5.4c-.2.2-.4.2-.6 0-.8-.6-1.5-1.3-2-2.1-.2-.2-.2-.4 0-.6l.4-.5c.1-.2.2-.5 0-.7l-1-1.5c-.2-.2-.4-.2-.6 0l-.6.6c-.3.4-.5 1-.4 1.5z" strokeLinejoin="round" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" strokeLinejoin="round" />
    </svg>
  ),
  Email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 7l9 7 9-7" />
    </svg>
  ),
};

export default function Contact() {
  const { t } = useT();
  return (
    <section id="about" className={`section ${styles.section}`}>
      <div className="container">
        <header className={styles.header}>
          <div>
            <span className="bracket-label">{t("contact.eyebrow")}</span>
            <h2 className="h-section">
              {t("contact.titleA")} <span className={styles.accent}>{t("contact.titleB")}</span>
            </h2>
          </div>
          <p className="body-lg">{t("contact.lede")}</p>
        </header>

        <div className={styles.grid}>
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <span className={styles.cardIcon}>{icons[s.label]}</span>
              <span className={styles.cardLabel}>{s.label}</span>
              <span className={styles.cardHandle}>{s.handle}</span>
              <span className={styles.cardMeta}>{t(`contact.socialMeta.${s.label}`)}</span>
              <span className={styles.cardArrow}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
