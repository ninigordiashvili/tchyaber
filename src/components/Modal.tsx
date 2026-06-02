"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import styles from "./Modal.module.css";
import { lockScroll, unlockScroll } from "@/lib/smoothScroll";

export default function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const contentRef = useRef<HTMLDivElement>(null);

  const close = () => router.back();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        router.back();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lockScroll();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [router]);

  return (
    <motion.div
      className={styles.backdrop}
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={close}
      role="dialog"
      aria-modal="true"
    >
      <motion.div
        ref={contentRef}
        className={styles.content}
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 16 }}
        transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className={styles.close}
          onClick={close}
          aria-label="Close"
          type="button"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
        {children}
      </motion.div>
    </motion.div>
  );
}
