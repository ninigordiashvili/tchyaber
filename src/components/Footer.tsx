"use client";

import styles from "./Footer.module.css";
import { useT } from "@/lib/i18n";

export default function Footer() {
  const { t } = useT();
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.cols}>
          <div className={styles.col}>
            <span className={styles.colTitle}>{t("footer.cols.studio")}</span>
            <p>{t("footer.studio.line1")}</p>
            <p>{t("footer.studio.line2")}</p>
            <p>{t("footer.studio.line3")}</p>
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
        </div>
      </div>
    </footer>
  );
}
