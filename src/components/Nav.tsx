"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Nav.module.css";
import { useT } from "@/lib/i18n";

export default function Nav() {
  const { t, lang, setLang } = useT();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [time, setTime] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: `/${lang}#portfolio`, label: t("nav.portfolio") },
    { href: `/${lang}/faq`, label: t("nav.faq") },
    { href: `/${lang}#about`, label: t("nav.contact") },
  ];

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        const delta = y - lastY;
        if (y < 80) {
          setHidden(false);
        } else if (delta > 4) {
          setHidden(true);
        } else if (delta < -4) {
          setHidden(false);
        }
        lastY = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [menuOpen]);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const tz = "Asia/Tbilisi";
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTime(fmt.format(d) + " TBS");
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""} ${hidden ? styles.hidden : ""}`}>
      <div className={styles.inner}>
        <button
          className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>

        <nav className={styles.links}>
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className={styles.link}>
              <span className={styles.linkIndex}>0{i + 1}</span>
              <span>{l.label}</span>
            </a>
          ))}
        </nav>

        <a href={`/${lang}#top`} className={styles.brand} aria-label="Tchyaber — home">
          <Image src="/logo.svg" alt="Tchyaber tattoo studio logo" width={140} height={50} preload />
        </a>

        <div className={styles.right}>
          <div className={styles.langSwitch} role="group" aria-label="Language">
            <button
              className={`${styles.langBtn} ${lang === "en" ? styles.langActive : ""}`}
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              aria-label="English"
            >
              EN
            </button>
            <span className={styles.langDiv} aria-hidden>/</span>
            <button
              className={`${styles.langBtn} ${lang === "ka" ? styles.langActive : ""}`}
              onClick={() => setLang("ka")}
              aria-pressed={lang === "ka"}
              aria-label="ქართული"
            >
              ქა
            </button>
          </div>
          <div className={styles.meta}>
            <span className={styles.dot} />
            <span className={styles.metaText}>{t("nav.location")} · {time || "—— TBS"}</span>
          </div>
        </div>
      </div>
    </header>

    <div
      className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`}
      aria-hidden={!menuOpen}
    >
      <nav className={styles.mobileLinks}>
        {links.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            className={styles.mobileLink}
            onClick={() => setMenuOpen(false)}
          >
            <span className={styles.mobileLinkIndex}>0{i + 1}</span>
            <span className={styles.mobileLinkLabel}>{l.label}</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </a>
        ))}
      </nav>
      <div className={styles.mobileMeta}>
        <span className={styles.dot} />
        <span>{t("nav.location")} · {time || "—— TBS"}</span>
      </div>
    </div>
    </>
  );
}
