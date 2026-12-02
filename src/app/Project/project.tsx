"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { asset } from "../lib/asset";
import Image from "next/image";
import { Github, ExternalLink, X, ChevronLeft, ChevronRight, Calendar, Building2, FlaskConical, Rocket } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import styles from "./project.module.css";

interface ProjectDetails {
  description: string;
  features: string[];
  challenges: string;
  outcome: string;
}

interface Project {
  id: number;
  title: string;
  shortDesc: string;
  images: string[];
  image: string;
  tech: string[];
  status: "Completed" | "In Progress" | "Planning";
  date: string;
  github: string;
  demo: string;
  details: ProjectDetails;
}

type Category = "all" | "work" | "research" | "personal";

const CATEGORY_OF: Record<number, Exclude<Category, "all">> = {
  6: "work", 7: "work", 8: "work", 9: "work", 10: "work",
  1: "research", 3: "research", 2: "research",
  4: "personal", 5: "personal",
};

const FILTERS: { key: Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "work", label: "Work" },
  { key: "research", label: "Research" },
  { key: "personal", label: "Personal" },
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

const formatDate = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-GB", { month: "short", year: "numeric" });

const ProjectsPortfolio: React.FC = () => {
  const [filter, setFilter] = useState<Category>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const [imgIndex, setImgIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

    const projects = useMemo<Project[]>(() => [
  {
    id: 6,
    title: "CISA – Internal Ticketing System (PT Abhimata Persada)",
    shortDesc: "Frontend for an internal support ticketing system with SLA time tracking",
    images: [],
    image: "",
    tech: ["React.js", "Tailwind CSS", "Java Spring Boot", "PostgreSQL", "JWT", "Metabase"],
    status: "Completed",
    date: "2026-02-06",
    github: "",
    demo: "",
    details: {
      description: "CISA adalah sistem ticketing internal PT Abhimata Persada untuk mencatat, mengelompokkan, dan memantau tiket support beserta perhitungan waktu SLA. Dikerjakan dalam tim beranggotakan empat orang; saya mengerjakan bagian frontend.",
      features: [
        "Create Ticket dengan filter produk dan customer",
        "Manajemen produk, customer product, dan user (dengan pencarian)",
        "Halaman profil, login, dan sidebar pengelompokan tiket",
        "Ekspor data dan unduhan laporan Excel dari Metabase",
        "Tampilan responsif untuk mobile",
        "Redesign UI modul ticketing dan cache master data untuk mempercepat pemuatan halaman"
      ],
      challenges: "Memigrasikan seluruh komponen dari CSS biasa ke Tailwind CSS dan menyatukan tema tampilan tanpa merusak alur tiket yang sudah berjalan.",
      outcome: "Digunakan sebagai sistem ticketing internal perusahaan. Kode bersifat privat milik perusahaan sehingga tidak dipublikasikan."
    }
  },
  {
    id: 7,
    title: "Smartfair BBA: Web Application Security Hardening (Bank Bumi Arta)",
    shortDesc: "Security hardening of Smartfair, a banking web application, against a minimum secure-development standard: 52 of 58 controls implemented and tested",
    images: [],
    image: "",
    tech: ["PHP", "Java (Tomcat)", "JSP", "AES-256-GCM", "CSRF Protection", "OTP", "Automated Testing"],
    status: "In Progress",
    date: "2026-11-17",
    github: "",
    demo: "",
    details: {
      description: "Pengamanan aplikasi web pelaporan keuangan milik klien perbankan dengan mengikuti standar minimal pengembangan aplikasi perusahaan dan implementasi acuan dari aplikasi sejenis.",
      features: [
        "Login: captcha, lockout akun, dan OTP lewat email",
        "Token CSRF di setiap request POST dan ID sesi baru setelah login",
        "Aturan password, riwayat password, dan alur ganti password",
        "Validasi unggah file (nama, ekstensi, ukuran, isi)",
        "Enkripsi data AES-256-GCM dengan kunci di luar kode",
        "Penyaringan dan encoding input untuk mencegah XSS"
      ],
      challenges: "Aplikasi berjalan sebagai PHP di dalam Tomcat (Quercus) sehingga sesi dibagi antara JSP dan PHP; setiap langkah harus diuji dan berkas aslinya dicadangkan sebelum diubah.",
      outcome: "52 dari 58 butir standar keamanan sudah diterapkan dan teruji: 202 uji otomatis lulus di 12 rangkaian, ditambah 15 pengecekan manual di Chrome. Delapan masalah nyata ikut ditutup, termasuk XSS di 11 halaman. Sisanya menunggu keputusan atau dikerjakan di sisi server."
    }
  },
  {
    id: 8,
    title: "SmartIn BI-FAST Gateway: Support & Operations Handbook (Bank UOB Indonesia)",
    shortDesc: "Production support, new-feature implementation, and an interactive operations handbook for the SmartIn BI-FAST gateway",
    images: [],
    image: "",
    tech: ["SmartIn", "BI-FAST", "HSM", "HTTPS / TCP", "SQL", "Log analysis"],
    status: "In Progress",
    date: "2026-11-15",
    github: "",
    demo: "",
    details: {
      description: "SmartIn berada di antara Core Banking dan CI-Connector BI-FAST: mengubah TCP menjadi HTTPS serta memasang dan memeriksa tanda tangan digital melalui HSM tanpa mengubah isi pesan. Setelah go-live (15 November 2026), saya melakukan health check, memperbaiki masalah baru di production, dan mengimplementasikan fitur tambahan.",
      features: [
        "Health check dan cek preventif setelah go-live",
        "Troubleshooting transaksi: pelacakan lewat log dan SQL berdasarkan ID dan jam transaksi",
        "Buku saku operasional interaktif (HTML): peta alur OFI/RFI, generator command, daftar cek, runbook go-live, dan kamus kode",
        "Implementasi fitur tambahan dan perbaikan issue baru"
      ],
      challenges: "Menelusuri titik berhentinya transaksi di antara Core Banking, gateway, adapter, HSM, dan BI-FAST, serta menjaga agar perbaikan di production tidak mengganggu transaksi yang berjalan.",
      outcome: "Tim memiliki panduan operasional tunggal untuk pemantauan dan penelusuran masalah. Kode dan detail teknis bersifat privat milik perusahaan dan klien."
    }
  },
  {
    id: 9,
    title: "MT-to-MX (ISO 20022) Converter (Bank Mega Syariah)",
    shortDesc: "Support, fixes, and UAT documentation for an MT-to-MX message converter on WSO2 Micro Integrator",
    images: [],
    image: "",
    tech: ["WSO2 Micro Integrator", "ISO 20022", "SWIFT MT/MX", "SFTP", "PostgreSQL", "UAT/SIT"],
    status: "In Progress",
    date: "2026-11-12",
    github: "",
    demo: "",
    details: {
      description: "Converter yang mengubah pesan SWIFT MT (MT103, MT200, MT202, MT210, MT300) menjadi pesan ISO 20022 (pacs) dan mengirimnya ke SWIFT Alliance Access melalui SFTP. Saya menganalisis log, menelusuri akar masalah, men-deploy perbaikan, dan menyusun dokumen UAT/SIT serta incident report.",
      features: [
        "Analisis log dan root-cause analysis untuk delay transaksi, BICFI kosong, dan masalah IBAN",
        "Hot-deploy perbaikan Carbon Application tanpa restart layanan",
        "Dokumen UAT/SIT dan incident report untuk setiap perbaikan",
        "Verifikasi perbaikan 24 temuan (3 Critical, 6 High, 9 Medium, 6 Low) sebelum deployment production"
      ],
      challenges: "Satu berkas yang gagal dipindahkan dapat menahan seluruh antrean pemrosesan; akar masalah ditemukan di tingkat kode, bukan di infrastruktur.",
      outcome: "Perbaikan terverifikasi lewat UAT dan dijadwalkan untuk deployment production bersama IT Change Management klien."
    }
  },
  {
    id: 10,
      title: "OPICS Treasury Support (Bank Jtrust Indonesia and Bank Syariah Indonesia)",
      shortDesc: "Production support for the OPICS treasury system: incident handling, migration runbook review, and preventive maintenance reports",
      images: [],
      image: "",
      tech: ["OPICS", "Treasury", "Incident Management", "Preventive Maintenance"],
      status: "In Progress",
      date: "2026-11-01",
      github: "",
      demo: "",
      details: {
        description: "Production support for OPICS, the treasury system used at Bank Jtrust Indonesia and Bank Syariah Indonesia.",
        features: [
          "Handling production incidents and tracking them by severity (P1 to P4)",
          "Writing incident reports with response and resolution times",
          "Reviewing migration runbooks",
          "Preparing preventive maintenance reports"
        ],
        challenges: "Treasury problems affect daily bank operations, so each issue has to be analysed carefully and recorded clearly.",
        outcome: "Ongoing support, with incidents and maintenance documented for each bank."
      }
    },
  {
    id: 1,
    title: " Internship Frontend Developer Project in Bina Nusantara Grup: Petahilirisasi.id",
    shortDesc: "Geodashboard: Land Cover Change Detection Based-On Landsat For Downstreaming Nickel, Bauxite And Silica Sand Areas ",
    images: [ "/petahilirisasilanding.png", "/petahilirisasi.png", "/petahilirisasi_Arcitecture.png"],
    image: "",
    tech: ["React.js", "PostGIS", "Python", "Docker",  "FastAPI", "Landsat(.tiff) Data", "Leaflet"],
    status: "Completed",
    date: "2024-11-17",
    github: "https://github.com/syauqiakmal/petahilirisasi",
    demo: "https://petahilirisasi.id/",
    details: {
      description: "Petahilirisasi.id adalah platform berbasis teknologi geospasial yang mendukung proses hilirisasi sumber daya alam (nikel, bauksit, pasir silika) di Indonesia.",
      features: [
        "Interactive Map Visualization (Leaflet)",
        "Geospatial Data Integration with PostGIS",
        "Landing Page with React.js",
        "Data Management via FastAPI"
      ],
      challenges: "Menangani multi-layer rendering data geospasial secara real-time dan optimisasi performa visualisasi.",
      outcome: "Berhasil meningkatkan aksesibilitas data bagi pembuat kebijakan dan pemangku kepentingan."
    }
  },
  {
    id: 2,
    title: "Virtual Humans Framework with Emotions Model (Indonesian Folklore Storyteller)",
    shortDesc: "AI-driven storytelling app with emotion modeling",
    images: [
        "/Chatbootapp.png",
        "/Chatbootapp2.png",
        "/Chatbootapp3.png",
      ],
          image: "",
    tech: ["React Native", "Expo", "OpenAI API"],
    status: "Completed",
    date: "2024-10-17",
    github: "https://github.com/syauqiakmal/Chatgpt-Clone-with-history-of-indonesia",
    demo: "",
    details: {
      description: "Framework virtual human berbasis ChatGPT yang menjadi pendongeng folklore Indonesia dengan model emosi untuk meningkatkan pengalaman bercerita.",
      features: [
        "Emotion-driven Responses",
        "Cross-platform Mobile App (Android & iOS)",
        "Secure Environment Variable Management",
        "Dynamic AI Storytelling"
      ],
      challenges: "Mengintegrasikan emosi AI ke dalam storytelling dan menjaga performa aplikasi mobile.",
      outcome: "Aplikasi berhasil berjalan di Android & iOS dengan narasi yang interaktif dan dinamis."
    }
  },
  {
    id: 3,
    title: " Internship Frontend Developer Project in Bina Nusantara Grup: GeoBee Dashboard",
    shortDesc: "An Intelligent Geospatial Platform for Enhancing Waste Management in Tangerang City ",
    images: [ "/Geobee_about.png","/Geobee.png","/3DGeobee.png", "/Geobee_Layer.jpg"],
        image: "",
    tech: ["React.js", "PostGIS",  "Python", "FastAPI", "Docker", "Clustering", "Machine Learning", "Shapfile Data", "Leaflet"],
    status: "Completed",
    date: "2024-02-18",
    github: "https://github.com/syauqiakmal/Geobee_Dashboard",
    demo: "https://geobee.id/",
    details: {
      description: " In this study, we created an Intelligent Geospatial Platform called GeoBeeDashboard. The GeoBeeDashboard combines advanced geospatial technologies and artificial intelligence (AI), allowing real-time data visualization and optimized decision-making across multiple sectors. The system architecture consists of a React.js-based front end, a FastAPI-driven back end, and PostGIS for geospatial data management. One of the GeoBeeDashboard's primary use cases is addressing waste management issues in Tangerang City, Indonesia. As rapid urbanization increases waste generation, effective management becomes critical. The dashboard identifies critical trends and inefficiencies in Tangerang's districts by clustering waste management data from 2020 to 2023. Our findings identify distinct clusters, highlighting areas with effective waste management and those that require targeted interventions. The GeoBeeDashboard improves local government capabilities by providing a scalable model for other cities facing similar urban challenges. ",
        features: [
        
        "Utilitarian and Modern Design:<br/>",
        "The user interface is designed with a balance of functionality and modern aesthetics, following current design principles.<br/> <br/>",

        "Layer Selection and Control:<br/>",
        "Users can select various base maps and analytical layers from the left panel. It also supports dataset uploads in formats like Shapefile and GeoJSON.<br/> <br/>",

        "Interactive Data Visualization:<br/>",
        "The central map displays selected layers and allows users to click on districts to view detailed information such as district code, recycling statistics, waste data, and clustering results.<br/> <br/>",

        "Dynamic Data Filtering and Analysis Tools:<br/>",
        "The right panel includes tools to filter and analyze data based on user-selected attributes. The map's color legend updates dynamically to reflect the current filter.<br/> <br/>",

        "Data Table for Detailed Comparison:<br/>",
        "A tabular view below the analysis tools displays raw data that matches the current filters, enabling side-by-side comparison between visual and numerical data.<br/> <br/>",

        "Additional Functional UI Elements:<br/>",
        "The dashboard includes zoom controls, a print/export button for the map, and a coordinate display showing the cursor’s current latitude and longitude.<br/> <br/>"
        ],

      challenges: "Optimisasi rendering data besar dan kompatibilitas Shapefile dari berbagai sumber.",
      outcome: "Dipublikasikan pada IEEE Conference sebagai GeoBeeDashboard: An Intelligent Geospatial Platform for Enhancing Waste Management in Tangerang City."
    }
  },
  {
    id: 4,
    title: "Furniture Shop Website",
    shortDesc: "Responsive e-commerce furniture store",
    images: ["/Furniture_shop.png", "/Furniture_shop2.png"],
    image: "",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    date: "2024-01-10",
    github: "", // repo furniture-shop tidak ditemukan di GitHub (404); isi lagi kalau sudah dipublikasikan
    demo: "",
    details: {
      description: "Website toko furnitur interaktif dengan desain responsif dan UI yang user-friendly.",
      features: [
        "Responsive UI (Flexbox & Grid)",
        "Interactive Product Pages",
        "Cross-device Compatibility"
      ],
      challenges: "Membuat desain responsif yang optimal di berbagai perangkat.",
      outcome: "Website berhasil memberikan pengalaman belanja yang lebih baik."
    }
  },
  {
    id: 5,
    title: "Instagram Clone Microservice",
    shortDesc: "Instagram clone built with Golang microservices",
    images: [],
    image: "",
    tech: ["Golang", "Docker", "PostgreSQL", "Redis", "RabbitMQ"],
    status: "Completed",
    date: "2025-03-01",
    github: "", // repo instagram-microservice tidak ditemukan di GitHub (404); isi lagi kalau sudah dipublikasikan
    demo: "",
    details: {
      description: "Instagram Microservice built with Golang using Docker, PostgreSQL, Redis, and RabbitMQ. Features include user authentication, posts, comments, likes, and media handling. Optimized with Redis caching and RabbitMQ for async tasks.",
      features: [
        "User Authentication & Authorization",
        "Posts, Comments, Likes Management",
        "Media Upload & Storage",
        "Redis Caching for Performance",
        "RabbitMQ for Async Processing"
      ],
      challenges: "Mengimplementasikan arsitektur microservices dengan asynchronous task handling sambil menjaga skalabilitas dan performa.",
      outcome: "Berhasil membangun platform dengan performa cepat, skalabel, dan mudah di-maintain."
    }
  }
  ], []);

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
      setSelected(found);
    };
    window.addEventListener("open-project", show);
    return () => window.removeEventListener("open-project", show);
  }, [projects]);

  const open = (p: Project) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setImgIndex(0);
    setSelected(p);
  };
  const close = () => {
    setSelected(null);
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
          eyebrow="Selected work"
          parts={[{ text: "Things I have" }, { text: "built, secured,", accent: true }, { text: "and kept running" }]}
          lead="From banking integration systems in production to geospatial dashboards and full-stack apps."
        />

        <div data-reveal="up" className={styles.filters} role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              className={`${styles.filter} ${filter === f.key ? styles.filterActive : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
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
            <button ref={closeRef} type="button" className={styles.closeBtn} onClick={close} aria-label="Close project details">
              <X size={18} aria-hidden="true" />
            </button>

            {selected.images.length > 0 && (
              <div className={styles.gallery}>
                <Image
                  key={selected.images[imgIndex]}
                  src={asset(selected.images[imgIndex])}
                  alt={`${selected.title}, screenshot ${imgIndex + 1}`}
                  fill
                  sizes="(max-width: 900px) 100vw, 900px"
                  className={styles.galleryImg}
                />
                {selected.images.length > 1 && (
                  <>
                    <button type="button" className={`${styles.nav} ${styles.navPrev}`} aria-label="Previous image"
                      onClick={() => setImgIndex((i) => (i - 1 + selected.images.length) % selected.images.length)}>
                      <ChevronLeft size={20} aria-hidden="true" />
                    </button>
                    <button type="button" className={`${styles.nav} ${styles.navNext}`} aria-label="Next image"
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
                  {selected.status}
                </span>
                <span className={styles.date}><Calendar size={13} aria-hidden="true" /> {formatDate(selected.date)}</span>
              </div>
              <h3 id="project-modal-title" className={styles.modalTitle}>{selected.title.trim()}</h3>
              <p className={styles.modalText}>{selected.details.description}</p>

              <h4 className={styles.modalHeading}>Highlights</h4>
              <ul className={styles.featureList}>
                {selected.details.features.map((f) => <li key={f}>{f}</li>)}
              </ul>

              <div className={styles.twoCol}>
                <div>
                  <h4 className={styles.modalHeading}>Challenge</h4>
                  <p className={styles.modalText}>{selected.details.challenges}</p>
                </div>
                <div>
                  <h4 className={styles.modalHeading}>Outcome</h4>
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
                      <ExternalLink size={16} aria-hidden="true" /> Live demo
                    </a>
                  )}
                  {selected.github && selected.github.trim() !== "" && (
                    <a className={styles.btnGhost} href={selected.github} target="_blank" rel="noopener noreferrer">
                      <Github size={16} aria-hidden="true" /> Code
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
      aria-label={`Open details: ${project.title.trim()}`}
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
          {project.status}
        </span>
      </span>
      <span className={styles.cardBody}>
        <span className={styles.cardMeta}>
          <span className={styles.catLabel}>{cat}</span>
          <span className={styles.date}><Calendar size={12} aria-hidden="true" /> {formatDate(project.date)}</span>
        </span>
        <span className={styles.cardTitle}>{project.title.trim()}</span>
        <span className={styles.cardDesc}>{project.shortDesc.trim()}</span>
        <span className={styles.techRow}>
          {project.tech.slice(0, 4).map((t) => <span key={t} className={styles.tech}>{t}</span>)}
          {project.tech.length > 4 && <span className={styles.tech}>+{project.tech.length - 4}</span>}
        </span>
        <span className={styles.more}>View details →</span>
      </span>
    </button>
  );
}

export default ProjectsPortfolio;
