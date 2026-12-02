"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Download, Eye, EyeOff, Briefcase, GraduationCap } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import styles from "./about.module.css";
import CV from "../cv/cv";
import { asset } from "../lib/asset";

const ROLES = [
  "IT Support & Application Engineer",
  "SmartIn (BI-FAST) & MT-MX Integration",
  "Fullstack Developer",
];

const STATS = [
  { value: 3.5, decimals: 2, suffix: "", label: "GPA out of 4.00" },
  { value: 2, decimals: 0, suffix: "", label: "IEEE Xplore papers" },
  { value: 5, decimals: 0, suffix: "", label: "Bank clients supported" },
  { value: 24, decimals: 0, suffix: "", label: "Converter findings verified" },
];

const TIMELINE = [
  {
    icon: "work",
    period: "10/2025 – Present",
    title: "IT Support & Application Engineer",
    place: "PT Abhimata Persada",
    points: [
      "Support and extend SmartIn, the BI-FAST gateway of a bank in Indonesia (live since 15 Nov 2026): health checks, fixing new issues, and implementing additional features. Wrote its operational handbook.",
      "Incident handling, root-cause analysis, and UAT/SIT documentation for MT-to-MX (ISO 20022) conversion on WSO2.",
      "Security hardening of a banking web application: 52 of 58 controls done, 202 automated tests passing.",
    ],
  },
  {
    icon: "work",
    period: "10/2025 – 04/2026",
    title: "IT Bootcamp Trainee, Frontend Developer",
    place: "PT Abhimata Persada",
    points: [
      "Built the frontend of CISA, an internal ticketing system with SLA tracking (React.js, Tailwind CSS, Spring Boot, PostgreSQL).",
    ],
  },
  {
    icon: "work",
    period: "11/2024 – 02/2025",
    title: "Lead Fullstack Developer & Research Engineer",
    place: "Petahilirisasi.id, Bina Nusantara University",
    points: [
      "National geospatial platform on downstream mineral processing (React.js, Leaflet, FastAPI, PostGIS); co-authored an IEEE ICoDSA 2025 paper.",
    ],
  },
  {
    icon: "work",
    period: "02/2024 – 02/2025",
    title: "Frontend Developer",
    place: "GeoBee Dashboard, Bina Nusantara University",
    points: [
      "Geospatial waste-management analytics for Tangerang City; second IEEE ICoDSA 2025 paper.",
    ],
  },
  {
    icon: "edu",
    period: "09/2021 – 12/2025",
    title: "B.Sc. Computer Science, GPA 3.50",
    place: "Bina Nusantara University",
    points: ["Specialising in web, geospatial systems, and applied machine learning."],
  },
];

const TECH = [
  "React", "Next.js", "TypeScript", "Java Spring Boot", "PostgreSQL", "PostGIS", "Golang", "Docker",
  "SmartIn", "BI-FAST", "WSO2", "ISO 20022", "OPICS", "Linux", "SQL", "Tailwind CSS", "FastAPI", "Redis", "RabbitMQ",
];

/* Reveal an element once when it scrolls into view. */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

function CountUp({ value, decimals, active }: { value: number; decimals: number; active: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, value]);
  return <>{n.toFixed(decimals)}</>;
}

export default function About() {
  const [showCV, setShowCV] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const statsReveal = useReveal<HTMLDivElement>();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, []);

  /* Subtle 3D tilt on the profile card (fine pointers only). */
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "";
  };

  return (
    <section className={styles.about} aria-labelledby="about-heading">

      <div className={styles.inner}>
        <SectionHeading
          id="about-heading"
          eyebrow="About me"
          parts={[{ text: "I turn production incidents into" }, { text: "clear fixes,", accent: true }, { text: "and ideas into" }, { text: "clean web apps.", accent: true }]}
        />

        <div className={styles.topGrid}>
          {/* Profile card */}
          <div className={styles.profileWrap} data-reveal="left">
          <div
            ref={cardRef}
            className={styles.profileCard}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
          >
            <div className={styles.avatarWrap}>
                            <Image
                src={asset("/potosidang.jpg")}
                alt="Portrait of Syauqi Akmal Deffansyah"
                width={160}
                height={160}
                className={styles.avatar}
                priority
              />
            </div>
            <h3 className={styles.name}>Syauqi Akmal Deffansyah</h3>
            <p className={styles.role} aria-live="polite" key={roleIndex}>
              {ROLES[roleIndex]}
            </p>
            <p className={styles.location}>Jakarta, Indonesia</p>

            <div className={styles.socials}>
              <a href="https://github.com/syauqiakmal" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/syauqi-akmal-deffansyah-9833261b7/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <FaLinkedin />
              </a>
              <a href="https://www.instagram.com/syauqiakm/" target="_blank" rel="noopener noreferrer" aria-label="Instagram profile">
                <FaInstagram />
              </a>
            </div>

            <div className={styles.actions}>
              <a className={styles.btnPrimary} href={asset("/CV_Syauqi_Akmal_Deffansyah_2026.pdf")} download="CV_Syauqi_Akmal_Deffansyah.pdf">
                <Download size={16} aria-hidden="true" /> Download CV
              </a>
              <button type="button" className={styles.btnGhost} aria-expanded={showCV} onClick={() => setShowCV((v) => !v)}>
                {showCV ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                {showCV ? "Hide CV" : "Preview CV"}
              </button>
            </div>
          </div>
          </div>

          {/* Bio + stats */}
          <div className={styles.bioColumn} data-reveal="right">
            <div className={styles.bioCard}>
              <p>
                I support <strong>banking integration systems</strong> in production, the SmartIn BI-FAST gateway and an MT-to-MX (ISO 20022) message converter, from incident
                response and root-cause analysis to health checks, new feature implementation, UAT documentation, and deployment coordination. I also secure banking web applications and build
                <strong> full-stack web applications</strong> with React, Next.js, Java Spring Boot, and PostgreSQL.
              </p>
              <p>
                I graduated in Computer Science from Bina Nusantara University and co-authored two IEEE Xplore-indexed papers on
                geospatial systems. I like clear documentation, calm incident handling, and interfaces that feel fast.
              </p>
            </div>

            <div ref={statsReveal.ref} className={styles.stats}>
              {STATS.map((s) => (
                <div key={s.label} className={styles.stat}>
                  <span className={styles.statValue}>
                    <CountUp value={s.value} decimals={s.decimals} active={statsReveal.visible} />
                    {s.suffix}
                  </span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tech marquee */}
        <div data-reveal="up" className={styles.marquee} aria-label="Technologies I work with">
          <div className={styles.marqueeTrack}>
            {[...TECH, ...TECH].map((t, i) => (
              <span key={`${t}-${i}`} className={styles.chip} aria-hidden={i >= TECH.length}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <h3 className={styles.sectionTitle} data-reveal="up">Experience &amp; Education</h3>
        <ol className={styles.timeline} data-progress="pass">
          {TIMELINE.map((item) => (
            <TimelineItem key={item.period + item.title} item={item} />
          ))}
        </ol>

        {showCV && (
          <div className={styles.cvPreviewContainer}>
            <CV />
          </div>
        )}
      </div>
    </section>
  );
}

function TimelineItem({ item }: { item: (typeof TIMELINE)[number] }) {
  const { ref, visible } = useReveal<HTMLLIElement>();
  return (
    <li ref={ref} className={`${styles.timelineItem} ${visible ? styles.revealed : ""}`}>
      <span className={styles.timelineIcon} aria-hidden="true">
        {item.icon === "edu" ? <GraduationCap size={16} /> : <Briefcase size={16} />}
      </span>
      <div className={styles.timelineCard}>
        <span className={styles.period}>{item.period}</span>
        <h4 className={styles.itemTitle}>{item.title}</h4>
        <p className={styles.place}>{item.place}</p>
        <ul>
          {item.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}
