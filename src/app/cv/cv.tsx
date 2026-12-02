      import styles from "./cv.module.css";
import { asset } from "../lib/asset";

const CV = () => {
    return (
      <div className={styles.pdfViewerBox}>
        <h2 className={styles.pdfTitle}>My CV</h2>
        <iframe
          src={asset("/CV_Syauqi_Akmal_Deffansyah_2026.pdf")}
          className={styles.pdfFrame}
          title="CV Preview"
        ></iframe>


        <div className={styles.pdfActions}>
          <a href={asset("/CV_Syauqi_Akmal_Deffansyah_2026.pdf")} download="CV_Syauqi_Akmal_Deffansyah.pdf" className={styles.pdfButton}>
            Download CV
          </a>
          {/* <a href="/portfolio.pdf" download className={styles.pdfButton}>
            Download Portfolio
          </a> */}
        </div>
      </div>
    );
}

export default CV;