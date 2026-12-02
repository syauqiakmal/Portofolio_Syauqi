"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import styles from "./home.module.css";
import ScrollFx from "../components/ScrollFx";
import ScrollBand from "../components/ScrollBand";
import HeroStory from "../components/HeroStory";
import About from "../AboutMe/about";
import Header from "../Hader/header";
import ProjectsPortfolio from "../Project/project";
import Skills from "../Skills/skills";
import Contact from "../Contact/contact";
import { useLang } from "../lib/i18n";

const Home = () => {
  const { t } = useLang();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > (document.getElementById("home")?.offsetHeight ?? 700) - 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goto = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <Header />
      <ScrollFx />
      <main id="main">
        <HeroStory goto={goto} />

        <ScrollBand words={["SmartIn BI-FAST", t("MT to MX", "MT ke MX"), t("Incident handling", "Penanganan insiden"), "Fullstack"]} />
        <div id="about" className={styles.anchor}><About /></div>
        <ScrollBand words={[t("Selected work", "Karya pilihan"), t("Banking", "Perbankan"), t("Geospatial", "Geospasial"), t("Web apps", "Aplikasi web")]} reverse />
        <div id="projects" className={styles.anchor}><ProjectsPortfolio /></div>
        <ScrollBand words={["React", "Spring Boot", "ISO 20022", "PostgreSQL"]} />
        <div id="skills" className={styles.anchor}><Skills /></div>
        <ScrollBand words={[t("Say hello", "Sapa saya"), t("Let us talk", "Ayo ngobrol"), t("Collaborate", "Berkolaborasi")]} reverse />
        <div id="contact" className={styles.anchor}><Contact /></div>
      </main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Syauqi Akmal Deffansyah. {t("Built with Next.js and React.", "Dibangun dengan Next.js dan React.")}</p>
        <a href="#home" onClick={goto("home")} className={styles.footerLink}>{t("Back to top", "Kembali ke atas")}</a>
      </footer>

      <button
        type="button"
        className={`${styles.toTop} ${showTop ? styles.toTopShow : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={t("Back to top", "Kembali ke atas")}
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </>
  );
};

export default Home;
