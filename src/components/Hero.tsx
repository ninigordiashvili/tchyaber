"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";
import { useT } from "@/lib/i18n";

const floatCards = [
  { src: "/hero/01.avif", code: "// 042", pos: "tl", label: "FULL · 02" },
  { src: "/hero/02.avif", code: "// 037", pos: "tr", label: "TORSO · 01" },
  { src: "/hero/03.avif", code: "// 058", pos: "bl", label: "BACK · 03" },
  { src: "/hero/04.avif", code: "// 061", pos: "br", label: "LEGS · 04" },
];

export default function Hero() {
  const { t, lang } = useT();
  const portraitRef = useRef<HTMLDivElement>(null);
  const l1g = t("hero.titleL1.glitch");
  const l1t = t("hero.titleL1.tail");
  const l2h = t("hero.titleL2.head");
  const l2g = t("hero.titleL2.glitch");

  const fullL1 = l1t ? `${l1g} ${l1t}` : l1g;
  const fullL2 = l2h ? `${l2h} ${l2g}` : l2g;

  const [typed, setTyped] = useState<[string, string]>([fullL1, fullL2]);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("heroTyped") === "1") {
      return;
    }

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) =>
      new Promise<void>((r) => {
        const id = setTimeout(r, ms);
        timers.push(id);
      });
    const SPEED = 28;
    const LINE_DELAY = 140;

    const run = async () => {
      setTyped(["", ""]);
      await wait(120);
      if (cancelled) return;
      for (let i = 1; i <= fullL1.length; i++) {
        if (cancelled) return;
        setTyped((p) => [fullL1.slice(0, i), p[1]]);
        await wait(SPEED);
      }
      if (cancelled) return;
      await wait(LINE_DELAY);
      for (let i = 1; i <= fullL2.length; i++) {
        if (cancelled) return;
        setTyped((p) => [p[0], fullL2.slice(0, i)]);
        await wait(SPEED);
      }
      if (!cancelled) {
        try { sessionStorage.setItem("heroTyped", "1"); } catch {}
      }
    };

    run();
    return () => {
      cancelled = true;
      timers.forEach((t) => clearTimeout(t));
    };
  }, [fullL1, fullL2]);

  const l1Done = typed[0].length >= fullL1.length;
  const l2Done = typed[1].length >= fullL2.length;
  const activeLine = !l1Done ? 0 : !l2Done ? 1 : -1;

  const l1Typed = typed[0];
  const l1GlitchTyped = l1Typed.slice(0, l1g.length);
  const l1TailTyped = l1t && l1Typed.length > l1g.length ? l1Typed.slice(l1g.length + 1) : "";

  const l2Typed = typed[1];
  const hasHead = l2h.length > 0;
  const l2HeadTyped = hasHead ? l2Typed.slice(0, Math.min(l2Typed.length, l2h.length)) : "";
  const l2GlitchTyped = hasHead
    ? l2Typed.length > l2h.length
      ? l2Typed.slice(l2h.length + 1)
      : ""
    : l2Typed;

  const locationText = "41.7151°N · 44.8271°E";
  const [locCopied, setLocCopied] = useState(false);
  const copyLocation = async () => {
    try {
      await navigator.clipboard.writeText(locationText);
      setLocCopied(true);
      setTimeout(() => setLocCopied(false), 1600);
    } catch {}
  };

  useEffect(() => {
    const el = portraitRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / r.width;
      const dy = (e.clientY - cy) / r.height;
      el.style.setProperty("--rx", `${(-dy * 6).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(dx * 8).toFixed(2)}deg`);
      el.style.setProperty("--mx", `${(dx * 12).toFixed(0)}px`);
      el.style.setProperty("--my", `${(dy * 12).toFixed(0)}px`);
    };
    const onLeave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--mx", "0px");
      el.style.setProperty("--my", "0px");
    };
    window.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.grid} aria-hidden />
      <div className={styles.glowA} aria-hidden />
      <div className={styles.glowB} aria-hidden />

      <div className={`container ${styles.inner}`}>
        <div className={styles.topMeta}>
          <span className={styles.metaLine}>
            <span className={styles.metaKey}>{t("hero.meta.est")}</span> 2020
          </span>
          <span className={styles.metaDivider} />
          <button
            type="button"
            className={`${styles.metaLine} ${styles.metaCopy} ${locCopied ? styles.metaCopied : ""}`}
            onClick={copyLocation}
            aria-label={`Copy coordinates ${locationText}`}
          >
            <span className={styles.metaKey}>{t("hero.meta.loc")}</span>
            <span className={styles.metaCopyText}>{locCopied ? "COPIED" : locationText}</span>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <rect x="1" y="1" width="6" height="6" stroke="currentColor" strokeWidth="0.8" />
              <path d="M3 3H9V9H3" stroke="currentColor" strokeWidth="0.8" fill="none" />
            </svg>
          </button>
          <span className={styles.metaDivider} />
          <span className={styles.metaLine}>
            <span className={styles.metaKey}>{t("hero.meta.sys")}</span> tchyaber.os v3.1
          </span>
        </div>

        <div className={styles.stage}>
          <div className={styles.sideLeft}>
            <div className={styles.tag}>
              <span className={styles.tagDot} />
              <span>{t("hero.status")}</span>
            </div>
            <div className={styles.crosshair} aria-hidden>
              <span /><span /><span /><span />
            </div>
          </div>

          <div className={styles.center}>
            <motion.h1
              className={styles.headline}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
              aria-label={`${fullL1} ${fullL2}`}
            >
              <span className={styles.line}>
                <span className={styles.glitch} data-text={l1GlitchTyped}>{l1GlitchTyped}</span>
                {l1TailTyped && (
                  <>
                    {" "}
                    <span className={styles.lineWord}>{l1TailTyped}</span>
                  </>
                )}
                {activeLine === 0 && <span className={styles.cursor} aria-hidden />}
              </span>
              <span className={styles.line}>
                {l2HeadTyped && (
                  <>
                    <span className={styles.lineWord}>{l2HeadTyped}</span>
                    {l2GlitchTyped && " "}
                  </>
                )}
                <span className={styles.glitch} data-text={l2GlitchTyped}>{l2GlitchTyped}</span>
                {activeLine === 1 && <span className={styles.cursor} aria-hidden />}
              </span>
            </motion.h1>

            <h2 className={styles.subhead}>{t("hero.seoTitle")}</h2>

            <div ref={portraitRef} className={styles.portraitWrap}>
              <div className={styles.portraitInner} style={{ transform: "rotateX(var(--rx,0)) rotateY(var(--ry,0)) translate3d(var(--mx,0), var(--my,0), 0)" }}>
                <div className={styles.scanlines} aria-hidden />
                <div className={styles.portrait}>
                  <Image
                    src="/hero/portrait.avif"
                    alt="Tchyaber, tattoo artist based in Tbilisi, Georgia"
                    fill
                    sizes="(max-width: 900px) 70vw, 420px"
                    preload
                    fetchPriority="high"
                    className={styles.portraitImg}
                  />
                  <span className={styles.portraitTint} aria-hidden />
                  <span className={styles.portraitFooter}>
                    <span className={styles.portraitLabel}>{t("hero.subject")}</span>
                    <span className={styles.portraitName}>{t("hero.name")}</span>
                    <span className={styles.portraitId}>{t("hero.id")}</span>
                  </span>
                </div>
                <span className={`${styles.corner} ${styles.cornerTL}`} />
                <span className={`${styles.corner} ${styles.cornerTR}`} />
                <span className={`${styles.corner} ${styles.cornerBL}`} />
                <span className={`${styles.corner} ${styles.cornerBR}`} />
                <div className={styles.scanBeam} aria-hidden />
              </div>
              <div className={styles.ringSlow} aria-hidden>
                <svg viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 6" />
                </svg>
              </div>
              <div className={styles.ringFast} aria-hidden>
                <svg viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="40 220" />
                </svg>
              </div>

              <svg className={`${styles.wire} ${styles.wireTL}`} viewBox="0 0 350 50" preserveAspectRatio="none" aria-hidden>
                <path d="M 350 0 L 150 0 L 0 50" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
                <circle cx="350" cy="0" r="2.5" fill="currentColor" />
                <circle cx="150" cy="0" r="3" fill="currentColor" />
                <circle cx="0" cy="50" r="4" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
              <svg className={`${styles.wire} ${styles.wireTR}`} viewBox="0 0 350 50" preserveAspectRatio="none" aria-hidden>
                <path d="M 0 0 L 200 0 L 350 50" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
                <circle cx="0" cy="0" r="2.5" fill="currentColor" />
                <circle cx="200" cy="0" r="3" fill="currentColor" />
                <circle cx="350" cy="50" r="4" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
              <svg className={`${styles.wire} ${styles.wireBL}`} viewBox="0 0 350 50" preserveAspectRatio="none" aria-hidden>
                <path d="M 350 50 L 150 50 L 0 0" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
                <circle cx="350" cy="50" r="2.5" fill="currentColor" />
                <circle cx="150" cy="50" r="3" fill="currentColor" />
                <circle cx="0" cy="0" r="4" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
              <svg className={`${styles.wire} ${styles.wireBR}`} viewBox="0 0 350 50" preserveAspectRatio="none" aria-hidden>
                <path d="M 0 50 L 200 50 L 350 0" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
                <circle cx="0" cy="50" r="2.5" fill="currentColor" />
                <circle cx="200" cy="50" r="3" fill="currentColor" />
                <circle cx="350" cy="0" r="4" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>

              {floatCards.map((c, i) => (
                <motion.div
                  key={c.src}
                  className={`${styles.floatCard} ${styles[`float_${c.pos}`]}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  <div className={styles.floatInner}>
                    <Image
                      src={c.src}
                      alt=""
                      fill
                      sizes="120px"
                      className={styles.floatImg}
                    />
                    <span className={styles.floatScrim} aria-hidden />
                    <span className={styles.floatCode}>{c.code}</span>
                    <span className={styles.floatLabel}>{c.label}</span>
                    <span className={`${styles.floatCorner} ${styles.floatCornerTL}`} />
                    <span className={`${styles.floatCorner} ${styles.floatCornerBR}`} />
                  </div>
                </motion.div>
              ))}
            </div>

            <p className={styles.lede}>{t("hero.lede")}</p>

            <div className={styles.ctas}>
              <a href={`/${lang}#about`} className={styles.ctaPrimary}>
                <span>{t("hero.ctaBook")}</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </a>
              <a href="#portfolio" className={styles.ctaGhost}>
                <span>{t("hero.ctaView")}</span>
              </a>
            </div>
          </div>

          <div className={styles.sideRight}>
            <div className={styles.tag}>
              <span>{t("hero.next")}</span>
            </div>
            <div className={styles.miniLog} aria-hidden>
              <span>&gt; init.session</span>
              <span>&gt; auth.user</span>
              <span>&gt; stencil.lock</span>
              <span className={styles.miniCursor}>&gt; <i /></span>
            </div>
          </div>
        </div>

        <div className={styles.bottomMeta}>
          <span>{t("hero.scroll")}</span>
          <svg width="10" height="40" viewBox="0 0 10 40" fill="none">
            <path d="M5 0V36M5 36L1 32M5 36L9 32" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </div>
    </section>
  );
}
