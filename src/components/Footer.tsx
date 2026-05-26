"use client";

import Image from "next/image";
import styles from "./Footer.module.css";
import { useT } from "@/lib/i18n";

export default function Footer() {
  const { t } = useT();
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <Image src="/logo.svg" alt="tchyaber" width={220} height={75} className={styles.logo} />
          <p className={styles.quote}>“{t("footer.quote")}”</p>
        </div>

        <div className={styles.cols}>
          <div className={styles.col}>
            <span className={styles.colTitle}>{t("footer.cols.studio")}</span>
            <p>{t("footer.studio.line1")}</p>
            <p>{t("footer.studio.line2")}</p>
            <p>{t("footer.studio.line3")}</p>
          </div>
          <div className={styles.col}>
            <span className={styles.colTitle}>{t("footer.cols.navigate")}</span>
            <a href="#top">{t("footer.nav.top")}</a>
            <a href="#portfolio">{t("footer.nav.portfolio")}</a>
            <a href="#designs">{t("footer.nav.designs")}</a>
            <a href="#process">{t("footer.nav.process")}</a>
            <a href="#about">{t("footer.nav.contact")}</a>
          </div>
          <div className={styles.col}>
            <span className={styles.colTitle}>{t("footer.cols.channels")}</span>
            <a href="https://instagram.com/tchyaber" target="_blank" rel="noreferrer">{t("footer.channels.instagram")}</a>
            <a href="https://tiktok.com/@tchyaber" target="_blank" rel="noreferrer">{t("footer.channels.tiktok")}</a>
            <a href="https://t.me/tchyaber" target="_blank" rel="noreferrer">{t("footer.channels.telegram")}</a>
            <a href="mailto:ink@tchyaber.com">{t("footer.channels.email")}</a>
          </div>
          <div className={styles.col}>
            <span className={styles.colTitle}>{t("footer.cols.signal")}</span>
            <p className={styles.signalLine}><span className={styles.dot} /> {t("footer.signal.online")}</p>
            <p>{t("footer.signal.version")}</p>
            <p>{t("footer.signal.sync")} · {new Date().toISOString().slice(0, 10)}</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>© {year} TCHYABER · {t("footer.rights")}</span>
          <span className={styles.barcode} aria-hidden>
            {Array.from({ length: 40 }).map((_, i) => (
              <i key={i} style={{ width: (i % 3) + 1 + "px" }} />
            ))}
          </span>
          <span className={styles.tag}>{t("footer.tag")}</span>
        </div>
      </div>
    </footer>
  );
}
