"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { socials } from "@/lib/data";
import { buildReference, buildSocialHref, type BookingContext } from "@/lib/bookingContext";
import { useT } from "@/lib/i18n";
import styles from "./BookCta.module.css";

const PREFILL = new Set(["Email", "WhatsApp", "Telegram"]);

type Props = {
  context: BookingContext;
  label: string;
  className?: string;
};

export default function BookCta({ context, label, className }: Props) {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [copiedChannel, setCopiedChannel] = useState<string | null>(null);

  const onChannelClick = async (channelName: string) => {
    try {
      await navigator.clipboard.writeText(buildReference(context));
      setCopiedChannel(channelName);
      setTimeout(() => setCopiedChannel(null), 1800);
    } catch {}
  };

  return (
    <div className={styles.wrap}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`${className ?? ""} ${styles.toggle} ${open ? styles.toggleOpen : ""}`}
        aria-expanded={open}
      >
        <span>{label}</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className={styles.chevron}
        >
          <path d="M2 5L7 10L12 5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className={styles.panel}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
            style={{ overflow: "hidden" }}
          >
            <span className={styles.panelLabel}>{t("bookCta.sendVia")}</span>
            <ul className={styles.channels}>
              {socials.map((s) => {
                const href = buildSocialHref(s.label, s.href, context);
                const isCopied = copiedChannel === s.label;
                const prefilled = PREFILL.has(s.label);
                return (
                  <li key={s.label} className={styles.channelRow}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => onChannelClick(s.label)}
                      className={styles.channelLink}
                    >
                      <span className={styles.channelName}>{s.label}</span>
                      <span className={styles.channelTag}>
                        {isCopied
                          ? t("bookCta.copied")
                          : prefilled
                            ? t("bookCta.prefilled")
                            : t("bookCta.copyOnTap")}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className={styles.hint}>{t("bookCta.hint")}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
