"use client";

import styles from "./Footer.module.css";
import { useT } from "@/lib/i18n";

export default function Footer() {
  const { t, lang } = useT();
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.brandLabel}>{t("footer.brand")}</span>
            <span className={styles.brandMeta}>{t("footer.meta")}</span>
          </div>
          <nav className={styles.nav} aria-label={t("footer.navLabel")}>
            <a href={`/${lang}#portfolio`}>{t("nav.portfolio")}</a>
            <a href={`/${lang}/faq`}>{t("nav.faq")}</a>
            <a href={`/${lang}#about`}>{t("nav.contact")}</a>
          </nav>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>© {year} TCHYABER · {t("footer.rights")}</span>
          <a href="/en/privacy" className={styles.legal}>
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
}
