"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { asset } from "../lib/asset";
import Image from "next/image";
import { Github, ExternalLink, X, ChevronLeft, ChevronRight, Calendar, Building2, FlaskConical, Rocket } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { useLang } from "../lib/i18n";
import { getProjects, type Project } from "./projectData";
import styles from "./project.module.css";

type Category = "all" | "work" | "research" | "personal";

const CATEGORY_OF: Record<number, Exclude<Category, "all">> = {
  6: "work", 7: "work", 8: "work", 9: "work", 10: "work",
  1: "research", 3: "research", 2: "research",
  4: "personal", 5: "personal",
};

const FILTERS: { key: Category; en: string; id: string }[] = [
  { key: "all", en: "All", id: "Semua" },
  { key: "work", en: "Work", id: "Pekerjaan" },
  { key: "research", en: "Research", id: "Riset" },
  { key: "personal", en: "Personal", id: "Pribadi" },
];

const CATEGORY_ICON = { work: Building2, research: FlaskConical, personal: Rocket };

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setVisible(true); return; }
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) { setVisible(true); io.disconnect(); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

const formatDate = (d: string, locale: string) =>
  new Date(d + "T00:00:00").toLocaleDateString(locale, { month: "short", year: "numeric" });

const ProjectsPortfolio: React.FC = () => {
  const { lang, t } = useLang();
  const locale = lang === "id" ? "id-ID" : "en-GB";
  const [filter, setFilter] = useState<Category>("all");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [imgIndex, setImgIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const projects = useMemo<Project[]>(() => getProjects(lang), [lang]);

  const selected = useMemo(() => projects.find((p) => p.id === selectedId) ?? null, [projects, selectedId]);
  const list = useMemo(
    () =>
      [...projects]
        .filter((p) => filter === "all" || CATEGORY_OF[p.id] === filter)
        .sort((a, b) => (a.date < b.date ? 1 : -1)),
    [projects, filter]
  );

  // the dashboard on the front page can ask for a project's details
  useEffect(() => {
    const show = (e: Event) => {
      const found = projects.find((p) => p.id === (e as CustomEvent<number>).detail);
      if (!found) return;
      lastFocus.current = document.activeElement as HTMLElement;
      setImgIndex(0);
      setSelectedId(found.id);
    };
    window.addEventListener("open-project", show);
    return () => window.removeEventListener("open-project", show);
  }, [projects]);

  const open = (p: Project) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setImgIndex(0);
    setSelectedId(p.id);
  };
  const close = () => {
    setSelectedId(null);
    lastFocus.current?.focus();
  };

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setImgIndex((i) => (selected.images.length ? (i + 1) % selected.images.length : 0));
      if (e.key === "ArrowLeft") setImgIndex((i) => (selected.images.length ? (i - 1 + selected.images.length) % selected.images.length : 0));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section className={styles.section} aria-labelledby="projects-heading">

      <div className={styles.inner}>
        <SectionHeading
          id="projects-heading"
          eyebrow={t("Selected work", "Karya pilihan")}
          parts={t(
            [{ text: "Things I have" }, { text: "built, secured,", accent: true }, { text: "and kept running" }],
            [{ text: "Hal-hal yang telah saya" }, { text: "bangun, amankan,", accent: true }, { text: "dan jaga tetap berjalan" }]
          )}
          lead={t("From banking integration systems in production to geospatial dashboards and full-stack apps.", "Dari sistem integrasi perbankan di production hingga dashboard geospasial dan aplikasi full-stack.")}
        />

        <div data-reveal="up" className={styles.filters} role="tablist" aria-label={t("Filter projects", "Filter proyek")}>
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              className={`${styles.filter} ${filter === f.key ? styles.filterActive : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {lang === "id" ? f.id : f.en}
              <span className={styles.count}>
                {f.key === "all" ? projects.length : projects.filter((p) => CATEGORY_OF[p.id] === f.key).length}
              </span>
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {list.map((p, i) => (
            <Card key={p.id} project={p} index={i} onOpen={() => open(p)} />
          ))}
        </div>
      </div>

      {/* rendered on <body>: the scroll-scaled section would otherwise trap the fixed overlay */}
      {selected && createPortal(
        <div className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button ref={closeRef} type="button" className={styles.closeBtn} onClick={close} aria-label={t("Close project details", "Tutup detail proyek")}>
              <X size={18} aria-hidden="true" />
            </button>

            {selected.images.length > 0 && (
              <div className={styles.gallery}>
                <Image
                  key={selected.images[imgIndex]}
                  src={asset(selected.images[imgIndex])}
                  alt={t(`${selected.title}, screenshot ${imgIndex + 1}`, `${selected.title}, tangkapan layar ${imgIndex + 1}`)}
                  fill
                  sizes="(max-width: 900px) 100vw, 900px"
                  className={styles.galleryImg}
                />
                {selected.images.length > 1 && (
                  <>
                    <button type="button" className={`${styles.nav} ${styles.navPrev}`} aria-label={t("Previous image", "Gambar sebelumnya")}
                      onClick={() => setImgIndex((i) => (i - 1 + selected.images.length) % selected.images.length)}>
                      <ChevronLeft size={20} aria-hidden="true" />
                    </button>
                    <button type="button" className={`${styles.nav} ${styles.navNext}`} aria-label={t("Next image", "Gambar berikutnya")}
                      onClick={() => setImgIndex((i) => (i + 1) % selected.images.length)}>
                      <ChevronRight size={20} aria-hidden="true" />
                    </button>
                    <div className={styles.dots} aria-hidden="true">
                      {selected.images.map((_, i) => (
                        <span key={i} className={`${styles.dot} ${i === imgIndex ? styles.dotActive : ""}`} />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            <div className={styles.modalBody}>
              <div className={styles.modalMeta}>
                <span className={`${styles.status} ${selected.status === "Completed" ? styles.done : styles.progress}`}>
                  {selected.status === "Completed" ? t("Completed", "Selesai") : selected.status === "In Progress" ? t("In Progress", "Berjalan") : t("Planning", "Direncanakan")}
                </span>
                <span className={styles.date}><Calendar size={13} aria-hidden="true" /> {formatDate(selected.date, locale)}</span>
              </div>
              <h3 id="project-modal-title" className={styles.modalTitle}>{selected.title.trim()}</h3>
              <p className={styles.modalText}>{selected.details.description}</p>

              <h4 className={styles.modalHeading}>{t("Highlights", "Poin utama")}</h4>
              <ul className={styles.featureList}>
                {selected.details.features.map((f) => <li key={f}>{f}</li>)}
              </ul>

              <div className={styles.twoCol}>
                <div>
                  <h4 className={styles.modalHeading}>{t("Challenge", "Tantangan")}</h4>
                  <p className={styles.modalText}>{selected.details.challenges}</p>
                </div>
                <div>
                  <h4 className={styles.modalHeading}>{t("Outcome", "Hasil")}</h4>
                  <p className={styles.modalText}>{selected.details.outcome}</p>
                </div>
              </div>

              <div className={styles.techRow}>
                {selected.tech.map((t) => <span key={t} className={styles.tech}>{t}</span>)}
              </div>

              {(selected.github || selected.demo) && (
                <div className={styles.linkRow}>
                  {selected.demo && (
                    <a className={styles.btnPrimary} href={selected.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} aria-hidden="true" /> {t("Live demo", "Demo langsung")}
                    </a>
                  )}
                  {selected.github && selected.github.trim() !== "" && (
                    <a className={styles.btnGhost} href={selected.github} target="_blank" rel="noopener noreferrer">
                      <Github size={16} aria-hidden="true" /> {t("Code", "Kode")}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

function Card({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const { lang, t } = useLang();
  const { ref, visible } = useReveal<HTMLButtonElement>();
  const cat = CATEGORY_OF[project.id] ?? "personal";
  const Icon = CATEGORY_ICON[cat];
  const cover = project.images[0];

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <button
      ref={ref}
      type="button"
      className={`${styles.card} ${visible ? styles.cardIn : ""}`}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
      onClick={onOpen}
      onPointerMove={onMove}
      aria-label={t(`Open details: ${project.title.trim()}`, `Buka detail: ${project.title.trim()}`)}
    >
      <span className={styles.cover}>
        {cover ? (
          <span className={styles.coverInner}>
            <Image src={asset(cover)} alt="" fill sizes="(max-width: 900px) 100vw, 360px" className={styles.coverImg} />
          </span>
        ) : (
          <span className={`${styles.coverArt} ${styles[`art_${cat}`]}`}>
            <Icon size={42} aria-hidden="true" />
          </span>
        )}
        <span className={`${styles.status} ${project.status === "Completed" ? styles.done : styles.progress}`}>
          {project.status === "Completed" ? t("Completed", "Selesai") : project.status === "In Progress" ? t("In Progress", "Berjalan") : t("Planning", "Direncanakan")}
        </span>
      </span>
      <span className={styles.cardBody}>
        <span className={styles.cardMeta}>
          <span className={styles.catLabel}>{cat === "work" ? t("work", "pekerjaan") : cat === "research" ? t("research", "riset") : t("personal", "pribadi")}</span>
          <span className={styles.date}><Calendar size={12} aria-hidden="true" /> {formatDate(project.date, lang === "id" ? "id-ID" : "en-GB")}</span>
        </span>
        <span className={styles.cardTitle}>{project.title.trim()}</span>
        <span className={styles.cardDesc}>{project.shortDesc.trim()}</span>
        <span className={styles.techRow}>
          {project.tech.slice(0, 4).map((t) => <span key={t} className={styles.tech}>{t}</span>)}
          {project.tech.length > 4 && <span className={styles.tech}>+{project.tech.length - 4}</span>}
        </span>
        <span className={styles.more}>{t("View details →", "Lihat detail →")}</span>
      </span>
    </button>
  );
}

export default ProjectsPortfolio;
