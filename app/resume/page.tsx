import type { Metadata } from "next";
import React, { ViewTransition } from "react";
import Image from "next/image";
import { RESUME_PDF } from "../components/links";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Resume | Suyog Dahal",
  description: "Suyog Dahal's resume: AI/ML engineering experience, projects, skills, and education.",
};

function delay(ms: number) {
  return { "--d": `${ms}ms` } as React.CSSProperties;
}

export default function ResumePage() {
  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <main className={styles.page}>
        <header className={styles.header}>
          <h1 className={`${styles.title} ${styles.loadIn}`}>Resume</h1>
          <p className={`${styles.lead} ${styles.loadIn}`} style={delay(150)}>
            Experience, projects, skills and education on one page.
          </p>
          <div className={`${styles.actions} ${styles.loadIn}`} style={delay(280)}>
            <a href={RESUME_PDF} download className={styles.ctaPrimary}>
              <span className="material-symbols-outlined" aria-hidden="true">download</span>
              Download PDF
            </a>
            <a href={RESUME_PDF} target="_blank" rel="noreferrer" className={styles.ctaSecondary}>
              <span className="material-symbols-outlined" aria-hidden="true">open_in_new</span>
              Open in new tab
            </a>
          </div>
        </header>

        <div className={`${styles.viewer} ${styles.loadIn}`} style={delay(400)}>
          {/* Desktop: the browser's own PDF viewer, so text and links stay live */}
          <object
            data={`${RESUME_PDF}#navpanes=0&view=FitH`}
            type="application/pdf"
            aria-label="Suyog Dahal's resume (PDF)"
            className={styles.pdf}
          >
            <p className={styles.fallback}>
              Your browser can&rsquo;t show PDFs here.{" "}
              <a href={RESUME_PDF} download>
                Download the resume
              </a>{" "}
              instead.
            </p>
          </object>

          {/* Phones render embedded PDFs poorly, so they get an image of the page */}
          <a href={RESUME_PDF} target="_blank" rel="noreferrer" className={styles.preview}>
            <Image
              src="/resume-preview.png"
              alt="Suyog Dahal's one-page resume. Open the PDF to read it."
              width={1275}
              height={1650}
              sizes="(max-width: 767px) 100vw, 56rem"
              className={styles.previewImg}
            />
          </a>
        </div>
      </main>
    </ViewTransition>
  );
}
