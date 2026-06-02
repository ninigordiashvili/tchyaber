"use client";

import { motion } from "framer-motion";
import styles from "./Process.module.css";
import { processSteps } from "@/lib/data";
import { useT } from "@/lib/i18n";

type StepT = { title: string; duration: string; body: string };

export default function Process() {
  const { t, tObj } = useT();
  const stepsTrans = tObj<StepT[]>("process.steps");

  return (
    <section id="process" className={`section ${styles.section}`}>
      <div className="container">
        <header className={styles.header}>
          <div>
            <span className="bracket-label">{t("process.eyebrow")}</span>
            <h2 className="h-section">{t("process.title")}</h2>
          </div>
          <p className="body-lg">{t("process.lede")}</p>
        </header>

        <ol className={styles.steps}>
          {processSteps.map((s, i) => {
            const tr = Array.isArray(stepsTrans) ? stepsTrans[i] : undefined;
            return (
              <motion.li
                key={s.step}
                className={styles.step}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <div className={styles.stepIndex}>
                  <span className={styles.stepNum}>{s.step}</span>
                  <span className={styles.stepLine} />
                </div>
                <div className={styles.stepContent}>
                  <div className={styles.stepHead}>
                    <h3 className={styles.stepTitle}>{tr?.title ?? s.title}</h3>
                    <span className={styles.stepMeta}>{tr?.duration ?? s.duration}</span>
                  </div>
                  <p className={styles.stepBody}>{tr?.body ?? s.body}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
