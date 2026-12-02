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

const Home = () => {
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

        <ScrollBand words={["SmartIn BI-FAST", "MT to MX", "Incident handling", "Fullstack"]} />
        <div id="about" className={styles.anchor}><About /></div>
        <ScrollBand words={["Selected work", "Banking", "Geospatial", "Web apps"]} reverse />
        <div id="projects" className={styles.anchor}><ProjectsPortfolio /></div>
        <ScrollBand words={["React", "Spring Boot", "ISO 20022", "PostgreSQL"]} />
        <div id="skills" className={styles.anchor}><Skills /></div>
        <ScrollBand words={["Say hello", "Let us talk", "Collaborate"]} reverse />
        <div id="contact" className={styles.anchor}><Contact /></div>
      </main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Syauqi Akmal Deffansyah. Built with Next.js and React.</p>
        <a href="#home" onClick={goto("home")} className={styles.footerLink}>Back to top</a>
      </footer>

      <button
        type="button"
        className={`${styles.toTop} ${showTop ? styles.toTopShow : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </>
  );
};

export default Home;
