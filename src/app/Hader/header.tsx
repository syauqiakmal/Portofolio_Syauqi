"use client";
import { useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import styles from "./Header.module.css";
import { asset } from "../lib/asset";
import { useLang } from "../lib/i18n";

const LINK_IDS = ["home", "about", "projects", "skills", "contact"] as const;

const Header = () => {
  const { lang, setLang, t } = useLang();
  const LINKS = [
    { id: "home", label: t("Home", "Beranda") },
    { id: "about", label: t("About", "Tentang") },
    { id: "projects", label: t("Projects", "Proyek") },
    { id: "skills", label: t("Skills", "Keahlian") },
    { id: "contact", label: t("Contact", "Kontak") },
  ];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const barRef = useRef<HTMLSpanElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  /* Header style + scroll progress */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* Scroll-spy */
  useEffect(() => {
    const targets = LINK_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!targets.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.1, 0.4] }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  /* Close mobile menu on outside click or Escape */
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <a href="#main" className={styles.skip}>{t("Skip to content", "Lewati ke konten")}</a>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`} data-active={active}>
        <nav className={styles.nav} aria-label={t("Main navigation", "Navigasi utama")}>
          <div className={styles.inner} ref={wrapRef}>
            <a href="#home" onClick={go("home")} className={styles.logo} aria-label={t("Syauqi Akmal Deffansyah, back to top", "Syauqi Akmal Deffansyah, kembali ke atas")}>
              <span className={styles.mark} aria-hidden="true">S</span>
              <span className={styles.logoText}>Syauqi<span className={styles.dot}>.</span></span>
            </a>

            <ul className={styles.links}>
              {LINKS.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={go(l.id)}
                    className={`${styles.link} ${active === l.id ? styles.linkActive : ""}`}
                    aria-current={active === l.id ? "true" : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className={styles.actions}>
              <div className={styles.lang} role="group" aria-label={t("Language", "Bahasa")}>
                {(["en", "id"] as const).map((l) => (
                  <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l} lang={l}>
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
              <a href={asset("/CV_Syauqi_Akmal_Deffansyah_2026.pdf")} download="CV_Syauqi_Akmal_Deffansyah.pdf" className={styles.cta}>
                <Download size={16} aria-hidden="true" /> <span>CV</span>
              </a>
              <button
                type="button"
                className={styles.burger}
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? t("Close menu", "Tutup menu") : t("Open menu", "Buka menu")}
              >
                {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              </button>
            </div>

            <div id="mobile-menu" className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`} hidden={!open}>
              {LINKS.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  className={`${styles.drawerLink} ${active === l.id ? styles.drawerActive : ""}`}
                >
                  {l.label}
                </a>
              ))}
              <a href={asset("/CV_Syauqi_Akmal_Deffansyah_2026.pdf")} download="CV_Syauqi_Akmal_Deffansyah.pdf" className={styles.drawerCta}>
                <Download size={16} aria-hidden="true" /> {t("Download CV", "Unduh CV")}
              </a>
            </div>
          </div>
        </nav>
        <span className={styles.progress} aria-hidden="true">
          <span ref={barRef} className={styles.progressBar} />
        </span>
      </header>
    </>
  );
};

export default Header;
