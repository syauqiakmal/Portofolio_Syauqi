"use client";
import styles from "./cv.module.css";
import { asset } from "../lib/asset";
import { useLang } from "../lib/i18n";

const CV = () => {
  const { t } = useLang();
  return (
    <div className={styles.pdfViewerBox}>
      <h2 className={styles.pdfTitle}>{t("My CV", "CV Saya")}</h2>
      <iframe src={asset("/CV_Syauqi_Akmal_Deffansyah_2026.pdf")} className={styles.pdfFrame} title={t("CV Preview", "Pratinjau CV")}></iframe>

      <div className={styles.pdfActions}>
        <a href={asset("/CV_Syauqi_Akmal_Deffansyah_2026.pdf")} download="CV_Syauqi_Akmal_Deffansyah.pdf" className={styles.pdfButton}>
          {t("Download CV", "Unduh CV")}
        </a>
      </div>
    </div>
  );
};

export default CV;
