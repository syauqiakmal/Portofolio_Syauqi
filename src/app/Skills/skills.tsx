"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Award, Calendar, CheckCircle, Eye, Network, Repeat, Layers, Landmark, ShieldAlert, ShieldCheck, Terminal,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { asset } from "../lib/asset";
import { useLang } from "../lib/i18n";
import styles from "./skills.module.css";

type Group = "frontend" | "backend" | "data" | "integration";

interface Skill {
  id: number;
  name: string;
  group: Group;
  level: number; // internal score; shown as a label
  description: string;
  logo?: string;
  icon?: LucideIcon;
}

const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const skills: Skill[] = [
  // Integration & support
  { id: 101, name: "SmartIn / BI-FAST", group: "integration", level: 80, description: "Gateway support, tracing, new features", icon: Network },
  { id: 102, name: "MT-to-MX (ISO 20022)", group: "integration", level: 80, description: "Conversion, RCA, UAT/SIT", icon: Repeat },
  { id: 103, name: "WSO2 Micro Integrator", group: "integration", level: 75, description: "Carbon apps, hot deploy, logs", icon: Layers },
  { id: 104, name: "OPICS", group: "integration", level: 78, description: "Treasury support, EIR, maintenance", icon: Landmark },
  { id: 105, name: "Incident & RCA", group: "integration", level: 85, description: "Incident reports, P1 to P4 handling", icon: ShieldAlert },
  { id: 106, name: "App Security Hardening", group: "integration", level: 80, description: "CSRF, OTP, AES-256-GCM, XSS", icon: ShieldCheck },
  { id: 107, name: "Linux", group: "integration", level: 75, description: "Server support, logs, maintenance", logo: `${DEV}/linux/linux-original.svg` },
  { id: 108, name: "Command line & logs", group: "integration", level: 78, description: "Log queries, SQL tracing, scripts", icon: Terminal },
  // Frontend
  { id: 1, name: "JavaScript", group: "frontend", level: 95, description: "ES6+, TypeScript, Node.js", logo: `${DEV}/javascript/javascript-original.svg` },
  { id: 2, name: "React", group: "frontend", level: 90, description: "Hooks, Context, Redux", logo: `${DEV}/react/react-original.svg` },
  { id: 3, name: "Next.js", group: "frontend", level: 85, description: "SSR, SSG, API Routes", logo: `${DEV}/nextjs/nextjs-original.svg` },
  { id: 4, name: "React Native", group: "frontend", level: 80, description: "Mobile development, Expo", logo: `${DEV}/react/react-original.svg` },
  { id: 7, name: "TypeScript", group: "frontend", level: 82, description: "Type safety, interfaces", logo: `${DEV}/typescript/typescript-original.svg` },
  { id: 8, name: "HTML5", group: "frontend", level: 95, description: "Semantic HTML, accessibility", logo: `${DEV}/html5/html5-original.svg` },
  { id: 9, name: "CSS3", group: "frontend", level: 90, description: "Flexbox, Grid, animations", logo: `${DEV}/css3/css3-original.svg` },
  { id: 10, name: "Vue.js", group: "frontend", level: 70, description: "Composition API", logo: `${DEV}/vuejs/vuejs-original.svg` },
  // Backend
  { id: 16, name: "Java Spring Boot", group: "backend", level: 75, description: "REST API, CISA ticketing backend", logo: `${DEV}/spring/spring-original.svg` },
  { id: 15, name: "Golang", group: "backend", level: 90, description: "API development, concurrency", logo: `${DEV}/go/go-original.svg` },
  { id: 5, name: "Python", group: "backend", level: 85, description: "FastAPI, Flask, Django", logo: `${DEV}/python/python-original.svg` },
  { id: 6, name: "Node.js", group: "backend", level: 88, description: "Express, APIs", logo: `${DEV}/nodejs/nodejs-original.svg` },
  { id: 11, name: "Laravel", group: "backend", level: 75, description: "MVC, Blade, API development", logo: `${DEV}/laravel/laravel-original.svg` },
  // Data & DevOps
  { id: 14, name: "PostgreSQL", group: "data", level: 90, description: "SQL, JSONB, PostGIS", logo: `${DEV}/postgresql/postgresql-original.svg` },
  { id: 13, name: "MongoDB", group: "data", level: 70, description: "NoSQL, aggregation", logo: `${DEV}/mongodb/mongodb-original.svg` },
  { id: 12, name: "Docker", group: "data", level: 80, description: "Containerization", logo: `${DEV}/docker/docker-original.svg` },
  { id: 18, name: "SQL", group: "data", level: 80, description: "Queries, troubleshooting, tracing", logo: `${DEV}/mysql/mysql-original.svg` },
];

const DESC_ID: Record<number, string> = {
  101: "Dukungan gateway, penelusuran transaksi, fitur baru",
  102: "Konversi, RCA, UAT/SIT",
  103: "Carbon app, hot deploy, log",
  104: "Dukungan treasury, EIR, pemeliharaan",
  105: "Laporan insiden, penanganan P1 sampai P4",
  107: "Dukungan server, log, pemeliharaan",
  108: "Query log, penelusuran SQL, skrip",
  4: "Pengembangan mobile, Expo",
  7: "Type safety, interface",
  8: "HTML semantik, aksesibilitas",
  9: "Flexbox, Grid, animasi",
  16: "REST API, backend ticketing CISA",
  15: "Pengembangan API, konkurensi",
  6: "Express, API",
  11: "MVC, Blade, pengembangan API",
  13: "NoSQL, agregasi",
  12: "Kontainerisasi",
  18: "Query, troubleshooting, penelusuran",
};

const CERT_DESC_ID: Record<number, string> = {
  1: "Mempresentasikan paper penelitian di ICoDSA tentang penerapan data science.",
  2: "Membangun aplikasi web responsif dengan HTML, CSS, JavaScript, Firebase, dan Git dalam tim agile.",
  3: "Sistem perbankan, treasury, trade finance, dan pembayaran; membangun frontend ticketing CISA; microservices dengan Golang, Redis, RabbitMQ, PostgreSQL, dan Docker.",
};

const GROUPS: { key: "all" | Group; label: string; id: string }[] = [
  { key: "all", label: "All", id: "Semua" },
  { key: "integration", label: "Integration & Support", id: "Integrasi & Support" },
  { key: "frontend", label: "Frontend", id: "Frontend" },
  { key: "backend", label: "Backend", id: "Backend" },
  { key: "data", label: "Data & DevOps", id: "Data & DevOps" },
];

const certificates = [
  {
    id: 1,
    title: "Author & Presenter of Paper at International Conference on Data Science and Its Application (ICoDSA)",
    issuer: "Jakarta",
    date: "2024",
    status: "Completed",
    color: "#a06a2c",
    link: "https://drive.google.com/file/d/1eoydk7oQwbh5ewMr8Ge_34sKtLhDvPOt/view",
    credlyId: "ICoDSA-2024",
    description: "Presented a research paper at ICoDSA on data science applications.",
  },
  {
    id: 2,
    title: "Member in Frontend Certificate",
    issuer: "Bina Nusantara Computer Club - Jakarta",
    date: "2022",
    status: "Completed",
    color: "#4b6b78",
    link: "https://drive.google.com/file/d/1uI0nTw14mAnqISsnndK1nhwog_PpHrrV/view",
    credlyId: "BNCC-FE",
    description: "Built responsive web applications with HTML, CSS, JavaScript, Firebase, and Git in an agile team.",
  },
  {
    id: 3,
    title: "Bootcamp Certificate PT Abhimata Persada - Syauqi Akmal Deffansyah",
    issuer: "PT Abhimata Persada - Jakarta",
    date: "2026",
    status: "Completed",
    color: "#5f6e59",
    link: "/Bootcamp Certificate - Syauqi Akmal Deffansyah.pdf",
    credlyId: "PTAP-BC",
    description: "Banking, treasury, trade finance, and payment systems; built the CISA ticketing frontend; microservices with Golang, Redis, RabbitMQ, PostgreSQL, and Docker.",
  },
];

const levelLabel = (level: number, id: boolean) => (level >= 90 ? (id ? "Mahir" : "Advanced") : level >= 78 ? (id ? "Cakap" : "Proficient") : id ? "Dasar" : "Working knowledge");
const levelWidth = (level: number) => (level >= 90 ? 92 : level >= 78 ? 72 : 52);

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

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const { lang } = useLang();
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = skill.icon;
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      className={`${styles.card} ${visible ? styles.cardIn : ""}`}
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
      onPointerMove={onMove}
    >
      <div className={styles.iconBox}>
        {Icon ? (
          <Icon size={26} aria-hidden="true" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={skill.logo} alt="" width={30} height={30} loading="lazy" />
        )}
      </div>
      <div className={styles.cardText}>
        <div className={styles.nameRow}>
          <span className={styles.name}>{skill.name}</span>
          <span className={styles.levelTag}>{levelLabel(skill.level, lang === "id")}</span>
        </div>
        <span className={styles.desc}>{lang === "id" ? DESC_ID[skill.id] ?? skill.description : skill.description}</span>
        <span className={styles.bar} role="presentation">
          <span className={styles.barFill} style={{ width: visible ? `${levelWidth(skill.level)}%` : "0%" }} />
        </span>
      </div>
    </div>
  );
}

const Skills: React.FC = () => {
  const { lang, t } = useLang();
  const [group, setGroup] = useState<"all" | Group>("all");
  const list = skills.filter((s) => group === "all" || s.group === group);

  return (
    <section className={styles.section} aria-labelledby="skills-heading">

      <div className={styles.inner}>
        <SectionHeading
          id="skills-heading"
          eyebrow={t("Skills & tools", "Keahlian & alat")}
          parts={t(
            [{ text: "A toolbox for" }, { text: "production support", accent: true }, { text: "and" }, { text: "product building", accent: true }],
            [{ text: "Perangkat untuk" }, { text: "dukungan production", accent: true }, { text: "dan" }, { text: "pembuatan produk", accent: true }]
          )}
        />

        <div data-reveal="up" className={styles.tabs} role="tablist" aria-label={t("Skill groups", "Kelompok keahlian")}>
          {GROUPS.map((g) => (
            <button
              key={g.key}
              type="button"
              role="tab"
              aria-selected={group === g.key}
              className={`${styles.tab} ${group === g.key ? styles.tabActive : ""}`}
              onClick={() => setGroup(g.key)}
            >
              {lang === "id" ? g.id : g.label}
            </button>
          ))}
        </div>

        <div className={styles.grid} key={group}>
          {list.map((s, i) => (
            <SkillCard key={s.id} skill={s} index={i} />
          ))}
        </div>

        <h3 className={styles.certTitle} data-reveal="up">{t("Certifications & publications", "Sertifikasi & publikasi")}</h3>
        <div className={styles.certGrid} data-reveal="up">
          {certificates.map((c) => (
            <a key={c.id} href={asset(c.link)} target="_blank" rel="noopener noreferrer" className={styles.cert}>
              <span className={styles.certHead}>
                <Award size={26} style={{ color: c.color }} aria-hidden="true" />
                <span className={styles.certStatus}>
                  <CheckCircle size={13} aria-hidden="true" /> {t(c.status, "Selesai")}
                </span>
              </span>
              <span className={styles.certName}>{c.title}</span>
              <span className={styles.certIssuer}>{c.issuer}</span>
              <span className={styles.certDesc}>{lang === "id" ? CERT_DESC_ID[c.id] ?? c.description : c.description}</span>
              <span className={styles.certFoot}>
                <span className={styles.certDate}><Calendar size={12} aria-hidden="true" /> {c.date}</span>
                <span className={styles.certView}><Eye size={13} aria-hidden="true" /> {t("View", "Lihat")}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
