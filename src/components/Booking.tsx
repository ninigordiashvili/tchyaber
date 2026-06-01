"use client";

import { useRef, useState } from "react";
import styles from "./Booking.module.css";
import { useT } from "@/lib/i18n";

type Status = "idle" | "submitting" | "success" | "error";

const SIZES = ["XS (under 5 cm)", "S (5–10 cm)", "M (10–20 cm)", "L (20–40 cm)", "XL (40 cm+)"];
const CHANNELS = ["Telegram", "Instagram", "Email"];
const MAX_FILES = 5;
const MAX_FILE_BYTES = 10 * 1024 * 1024;

export default function Booking() {
  const { t, lang } = useT();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const onFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    setError("");

    const valid: File[] = [];
    for (const f of picked) {
      if (!f.type.startsWith("image/")) {
        setError(t("booking.errors.notImage").replace("{name}", f.name));
        return;
      }
      if (f.size > MAX_FILE_BYTES) {
        setError(t("booking.errors.tooLarge").replace("{name}", f.name));
        return;
      }
      valid.push(f);
    }
    const combined = [...files, ...valid].slice(0, MAX_FILES);
    if (files.length + valid.length > MAX_FILES) {
      setError(t("booking.errors.maxFiles").replace("{n}", String(MAX_FILES)));
    }
    setFiles(combined);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
    setError("");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.delete("files");
    files.forEach((f) => fd.append("files", f));
    fd.set("lang", lang);

    try {
      const res = await fetch("/api/booking", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? t("booking.errors.generic"));
        return;
      }
      setStatus("success");
      setFiles([]);
      formRef.current?.reset();
    } catch {
      setStatus("error");
      setError(t("booking.errors.network"));
    }
  };

  return (
    <section id="book" className={`section ${styles.section}`}>
      <div className="container">
        <header className={styles.header}>
          <div>
            <span className="bracket-label">{t("booking.eyebrow")}</span>
            <h2 className="h-section">{t("booking.title")}</h2>
          </div>
          <p className="body-lg">{t("booking.lede")}</p>
        </header>

        {status === "success" ? (
          <div className={styles.success} role="status">
            <span className={styles.successDot} />
            <div>
              <h3 className={styles.successTitle}>{t("booking.success.title")}</h3>
              <p className={styles.successBody}>{t("booking.success.body")}</p>
              <button
                type="button"
                className={styles.successReset}
                onClick={() => setStatus("idle")}
              >
                {t("booking.success.again")}
              </button>
            </div>
          </div>
        ) : (
          <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate>
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              className={styles.honeypot}
              aria-hidden
            />

            <div className={styles.row}>
              <label className={styles.field}>
                <span className={styles.label}>{t("booking.fields.name")} *</span>
                <input
                  type="text"
                  name="name"
                  required
                  maxLength={100}
                  autoComplete="name"
                  className={styles.input}
                  disabled={status === "submitting"}
                />
              </label>

              <label className={styles.field}>
                <span className={styles.label}>{t("booking.fields.channel")} *</span>
                <select
                  name="channel"
                  required
                  defaultValue="Telegram"
                  className={styles.input}
                  disabled={status === "submitting"}
                >
                  {CHANNELS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>

              <label className={styles.field}>
                <span className={styles.label}>{t("booking.fields.handle")} *</span>
                <input
                  type="text"
                  name="handle"
                  required
                  maxLength={100}
                  placeholder="@username / email"
                  className={styles.input}
                  disabled={status === "submitting"}
                />
              </label>
            </div>

            <div className={styles.row}>
              <label className={`${styles.field} ${styles.fieldWide}`}>
                <span className={styles.label}>{t("booking.fields.placement")} *</span>
                <input
                  type="text"
                  name="placement"
                  required
                  maxLength={100}
                  placeholder={t("booking.fields.placementHint")}
                  className={styles.input}
                  disabled={status === "submitting"}
                />
              </label>

              <label className={styles.field}>
                <span className={styles.label}>{t("booking.fields.size")} *</span>
                <select
                  name="size"
                  required
                  defaultValue=""
                  className={styles.input}
                  disabled={status === "submitting"}
                >
                  <option value="" disabled>{t("booking.fields.sizePlaceholder")}</option>
                  {SIZES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>

            <label className={styles.field}>
              <span className={styles.label}>{t("booking.fields.brief")} *</span>
              <textarea
                name="brief"
                required
                minLength={20}
                maxLength={2000}
                rows={5}
                placeholder={t("booking.fields.briefHint")}
                className={`${styles.input} ${styles.textarea}`}
                disabled={status === "submitting"}
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>{t("booking.fields.urls")}</span>
              <textarea
                name="urls"
                rows={2}
                maxLength={2000}
                placeholder={t("booking.fields.urlsHint")}
                className={`${styles.input} ${styles.textarea}`}
                disabled={status === "submitting"}
              />
            </label>

            <div className={styles.field}>
              <span className={styles.label}>
                {t("booking.fields.files")} <span className={styles.labelHint}>{t("booking.fields.filesHint")}</span>
              </span>
              <div className={styles.fileRow}>
                <label className={styles.fileBtn}>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={onFilesChange}
                    disabled={status === "submitting" || files.length >= MAX_FILES}
                    className={styles.fileInput}
                  />
                  <span>{t("booking.fields.filesBtn")}</span>
                </label>
                <span className={styles.fileCount}>
                  {files.length} / {MAX_FILES}
                </span>
              </div>
              {files.length > 0 && (
                <ul className={styles.fileList}>
                  {files.map((f, i) => (
                    <li key={`${f.name}-${i}`} className={styles.fileItem}>
                      <span className={styles.fileName}>{f.name}</span>
                      <span className={styles.fileSize}>
                        {(f.size / 1024 / 1024).toFixed(1)} MB
                      </span>
                      <button
                        type="button"
                        className={styles.fileRemove}
                        onClick={() => removeFile(i)}
                        aria-label={`Remove ${f.name}`}
                        disabled={status === "submitting"}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}

            <div className={styles.actions}>
              <button
                type="submit"
                className={styles.submit}
                disabled={status === "submitting"}
              >
                <span>
                  {status === "submitting"
                    ? t("booking.submitting")
                    : t("booking.submit")}
                </span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
              <p className={styles.reply}>{t("booking.reply")}</p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
