import { bi, localize, type Lang } from "../lib/i18n";

export interface ProjectDetails {
  description: string;
  features: string[];
  challenges: string;
  outcome: string;
}

export interface Project {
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

/** What does not change with the language. */
const BASE = [
  { id: 6, images: [] as string[], tech: ["React.js", "Tailwind CSS", "Java Spring Boot", "PostgreSQL", "JWT", "Metabase"], status: "Completed" as const, date: "2026-02-06", github: "", demo: "" },
  { id: 7, images: [] as string[], tech: ["PHP", "Java (Tomcat)", "JSP", "AES-256-GCM", "CSRF Protection", "OTP", "Automated Testing"], status: "In Progress" as const, date: "2026-11-17", github: "", demo: "" },
  { id: 8, images: [] as string[], tech: ["SmartIn", "BI-FAST", "HSM", "HTTPS / TCP", "SQL", "Log analysis"], status: "In Progress" as const, date: "2026-11-15", github: "", demo: "" },
  { id: 9, images: [] as string[], tech: ["WSO2 Micro Integrator", "ISO 20022", "SWIFT MT/MX", "SFTP", "PostgreSQL", "UAT/SIT"], status: "In Progress" as const, date: "2026-11-12", github: "", demo: "" },
  { id: 10, images: [] as string[], tech: ["OPICS", "Treasury", "Incident Management", "Preventive Maintenance"], status: "In Progress" as const, date: "2026-11-01", github: "", demo: "" },
  {
    id: 1,
    images: ["/petahilirisasilanding.png", "/petahilirisasi.png", "/petahilirisasi_Arcitecture.png"],
    tech: ["React.js", "PostGIS", "Python", "Docker", "FastAPI", "Landsat(.tiff) Data", "Leaflet"],
    status: "Completed" as const, date: "2024-11-17", github: "https://github.com/syauqiakmal/petahilirisasi", demo: "https://petahilirisasi.id/",
  },
  {
    id: 2,
    images: ["/Chatbootapp.png", "/Chatbootapp2.png", "/Chatbootapp3.png"],
    tech: ["React Native", "Expo", "OpenAI API"],
    status: "Completed" as const, date: "2024-10-17", github: "https://github.com/syauqiakmal/Chatgpt-Clone-with-history-of-indonesia", demo: "",
  },
  {
    id: 3,
    images: ["/Geobee_about.png", "/Geobee.png", "/3DGeobee.png", "/Geobee_Layer.jpg"],
    tech: ["React.js", "PostGIS", "Python", "FastAPI", "Docker", "Clustering", "Machine Learning", "Shapfile Data", "Leaflet"],
    status: "Completed" as const, date: "2024-02-18", github: "https://github.com/syauqiakmal/Geobee_Dashboard", demo: "https://geobee.id/",
  },
  { id: 4, images: ["/Furniture_shop.png", "/Furniture_shop2.png"], tech: ["HTML", "CSS", "JavaScript"], status: "Completed" as const, date: "2024-01-10", github: "", demo: "" }, // repo not on GitHub yet
  { id: 5, images: [] as string[], tech: ["Golang", "Docker", "PostgreSQL", "Redis", "RabbitMQ"], status: "Completed" as const, date: "2025-03-01", github: "", demo: "" }, // repo not on GitHub yet
];

/** The words of every project, in both languages. */
const TEXT = {
  6: {
    title: "CISA – Internal Ticketing System (PT Abhimata Persada)",
    shortDesc: bi("Frontend for an internal support ticketing system with SLA time tracking", "Frontend sistem ticketing support internal dengan pelacakan waktu SLA"),
    details: {
      description: bi(
        "CISA is PT Abhimata Persada's internal ticketing system for recording, grouping, and monitoring support tickets, with SLA time calculation. Built by a team of four; I worked on the frontend.",
        "CISA adalah sistem ticketing internal PT Abhimata Persada untuk mencatat, mengelompokkan, dan memantau tiket support beserta perhitungan waktu SLA. Dikerjakan dalam tim beranggotakan empat orang; saya mengerjakan bagian frontend."
      ),
      features: bi(
        [
          "Create Ticket with product and customer filters",
          "Management of products, customer products, and users (with search)",
          "Profile page, login, and a sidebar that groups tickets",
          "Data export and Excel report downloads from Metabase",
          "Responsive layout for mobile",
          "UI redesign of the ticketing module and master-data caching to speed up page loads",
        ],
        [
          "Create Ticket dengan filter produk dan customer",
          "Manajemen produk, customer product, dan user (dengan pencarian)",
          "Halaman profil, login, dan sidebar pengelompokan tiket",
          "Ekspor data dan unduhan laporan Excel dari Metabase",
          "Tampilan responsif untuk mobile",
          "Redesign UI modul ticketing dan cache master data untuk mempercepat pemuatan halaman",
        ]
      ),
      challenges: bi(
        "Migrating every component from plain CSS to Tailwind CSS and unifying the visual theme without breaking the ticket flow that was already running.",
        "Memigrasikan seluruh komponen dari CSS biasa ke Tailwind CSS dan menyatukan tema tampilan tanpa merusak alur tiket yang sudah berjalan."
      ),
      outcome: bi(
        "Used as the company's internal ticketing system. The code is private to the company, so it is not published.",
        "Digunakan sebagai sistem ticketing internal perusahaan. Kode bersifat privat milik perusahaan sehingga tidak dipublikasikan."
      ),
    },
  },
  7: {
    title: "Smartfair BBA: Web Application Security Hardening (Bank Bumi Arta)",
    shortDesc: bi(
      "Security hardening of Smartfair, a banking web application, against a minimum secure-development standard: 52 of 58 controls implemented and tested",
      "Pengamanan Smartfair, aplikasi web perbankan, terhadap standar minimal pengembangan aman: 52 dari 58 kontrol diterapkan dan diuji"
    ),
    details: {
      description: bi(
        "Security hardening of a financial-reporting web application for a banking client, following the company's minimum application-development standard and reference implementations from similar applications.",
        "Pengamanan aplikasi web pelaporan keuangan milik klien perbankan dengan mengikuti standar minimal pengembangan aplikasi perusahaan dan implementasi acuan dari aplikasi sejenis."
      ),
      features: bi(
        [
          "Login: captcha, account lockout, and OTP by email",
          "CSRF token on every POST request and a new session ID after login",
          "Password rules, password history, and a change-password flow",
          "File upload validation (name, extension, size, content)",
          "AES-256-GCM data encryption with the key kept outside the code",
          "Input filtering and encoding to prevent XSS",
        ],
        [
          "Login: captcha, lockout akun, dan OTP lewat email",
          "Token CSRF di setiap request POST dan ID sesi baru setelah login",
          "Aturan password, riwayat password, dan alur ganti password",
          "Validasi unggah file (nama, ekstensi, ukuran, isi)",
          "Enkripsi data AES-256-GCM dengan kunci di luar kode",
          "Penyaringan dan encoding input untuk mencegah XSS",
        ]
      ),
      challenges: bi(
        "The application runs as PHP inside Tomcat (Quercus), so the session is shared between JSP and PHP; every step had to be tested and the original files backed up before changes.",
        "Aplikasi berjalan sebagai PHP di dalam Tomcat (Quercus) sehingga sesi dibagi antara JSP dan PHP; setiap langkah harus diuji dan berkas aslinya dicadangkan sebelum diubah."
      ),
      outcome: bi(
        "52 of 58 security controls are implemented and tested: 202 automated tests pass across 12 suites, plus 15 manual checks in Chrome. Eight real issues were also closed, including XSS on 11 pages. The rest await a decision or are handled on the server side.",
        "52 dari 58 butir standar keamanan sudah diterapkan dan teruji: 202 uji otomatis lulus di 12 rangkaian, ditambah 15 pengecekan manual di Chrome. Delapan masalah nyata ikut ditutup, termasuk XSS di 11 halaman. Sisanya menunggu keputusan atau dikerjakan di sisi server."
      ),
    },
  },
  8: {
    title: "SmartIn BI-FAST Gateway: Support & Operations Handbook (Bank UOB Indonesia)",
    shortDesc: bi(
      "Production support, new-feature implementation, and an interactive operations handbook for the SmartIn BI-FAST gateway",
      "Dukungan production, implementasi fitur baru, dan buku saku operasional interaktif untuk gateway SmartIn BI-FAST"
    ),
    details: {
      description: bi(
        "SmartIn sits between Core Banking and the BI-FAST CI-Connector: it converts TCP to HTTPS and applies and verifies digital signatures through an HSM without changing the message content. After go-live (15 November 2026), I run health checks, fix new issues in production, and implement additional features.",
        "SmartIn berada di antara Core Banking dan CI-Connector BI-FAST: mengubah TCP menjadi HTTPS serta memasang dan memeriksa tanda tangan digital melalui HSM tanpa mengubah isi pesan. Setelah go-live (15 November 2026), saya melakukan health check, memperbaiki masalah baru di production, dan mengimplementasikan fitur tambahan."
      ),
      features: bi(
        [
          "Health checks and preventive checks after go-live",
          "Transaction troubleshooting: tracing through logs and SQL by transaction ID and time",
          "Interactive operations handbook (HTML): OFI/RFI flow map, command generator, checklists, go-live runbook, and code dictionary",
          "Implementing additional features and fixing new issues",
        ],
        [
          "Health check dan cek preventif setelah go-live",
          "Troubleshooting transaksi: pelacakan lewat log dan SQL berdasarkan ID dan jam transaksi",
          "Buku saku operasional interaktif (HTML): peta alur OFI/RFI, generator command, daftar cek, runbook go-live, dan kamus kode",
          "Implementasi fitur tambahan dan perbaikan issue baru",
        ]
      ),
      challenges: bi(
        "Finding where a transaction stops between Core Banking, the gateway, the adapter, the HSM, and BI-FAST, while making sure production fixes do not disturb running transactions.",
        "Menelusuri titik berhentinya transaksi di antara Core Banking, gateway, adapter, HSM, dan BI-FAST, serta menjaga agar perbaikan di production tidak mengganggu transaksi yang berjalan."
      ),
      outcome: bi(
        "The team has a single operations guide for monitoring and tracing issues. Code and technical details are private to the company and the client.",
        "Tim memiliki panduan operasional tunggal untuk pemantauan dan penelusuran masalah. Kode dan detail teknis bersifat privat milik perusahaan dan klien."
      ),
    },
  },
  9: {
    title: "MT-to-MX (ISO 20022) Converter (Bank Mega Syariah)",
    shortDesc: bi(
      "Support, fixes, and UAT documentation for an MT-to-MX message converter on WSO2 Micro Integrator",
      "Dukungan, perbaikan, dan dokumentasi UAT untuk converter pesan MT ke MX di WSO2 Micro Integrator"
    ),
    details: {
      description: bi(
        "A converter that turns SWIFT MT messages (MT103, MT200, MT202, MT210, MT300) into ISO 20022 (pacs) messages and sends them to SWIFT Alliance Access over SFTP. I analyse logs, trace root causes, deploy fixes, and write UAT/SIT documents and incident reports.",
        "Converter yang mengubah pesan SWIFT MT (MT103, MT200, MT202, MT210, MT300) menjadi pesan ISO 20022 (pacs) dan mengirimnya ke SWIFT Alliance Access melalui SFTP. Saya menganalisis log, menelusuri akar masalah, men-deploy perbaikan, dan menyusun dokumen UAT/SIT serta incident report."
      ),
      features: bi(
        [
          "Log analysis and root-cause analysis for transaction delays, empty BICFI, and IBAN issues",
          "Hot-deploying Carbon Application fixes without restarting the service",
          "UAT/SIT documents and incident reports for every fix",
          "Verification of 24 findings (3 Critical, 6 High, 9 Medium, 6 Low) before the production deployment",
        ],
        [
          "Analisis log dan root-cause analysis untuk delay transaksi, BICFI kosong, dan masalah IBAN",
          "Hot-deploy perbaikan Carbon Application tanpa restart layanan",
          "Dokumen UAT/SIT dan incident report untuk setiap perbaikan",
          "Verifikasi perbaikan 24 temuan (3 Critical, 6 High, 9 Medium, 6 Low) sebelum deployment production",
        ]
      ),
      challenges: bi(
        "One file that fails to move can hold up the whole processing queue; the root cause was found at code level, not in the infrastructure.",
        "Satu berkas yang gagal dipindahkan dapat menahan seluruh antrean pemrosesan; akar masalah ditemukan di tingkat kode, bukan di infrastruktur."
      ),
      outcome: bi(
        "Fixes verified through UAT and scheduled for production deployment together with the client's IT Change Management.",
        "Perbaikan terverifikasi lewat UAT dan dijadwalkan untuk deployment production bersama IT Change Management klien."
      ),
    },
  },
  10: {
    title: bi("OPICS Treasury Support (Bank Jtrust Indonesia and Bank Syariah Indonesia)", "Dukungan Treasury OPICS (Bank Jtrust Indonesia dan Bank Syariah Indonesia)"),
    shortDesc: bi(
      "Production support for the OPICS treasury system: incident handling, migration runbook review, and preventive maintenance reports",
      "Dukungan production untuk sistem treasury OPICS: penanganan insiden, review runbook migrasi, dan laporan preventive maintenance"
    ),
    details: {
      description: bi(
        "Production support for OPICS, the treasury system used at Bank Jtrust Indonesia and Bank Syariah Indonesia.",
        "Dukungan production untuk OPICS, sistem treasury yang digunakan di Bank Jtrust Indonesia dan Bank Syariah Indonesia."
      ),
      features: bi(
        [
          "Handling production incidents and tracking them by severity (P1 to P4)",
          "Writing incident reports with response and resolution times",
          "Reviewing migration runbooks",
          "Preparing preventive maintenance reports",
        ],
        [
          "Menangani insiden production dan melacaknya berdasarkan tingkat keparahan (P1 sampai P4)",
          "Menulis incident report beserta waktu respons dan penyelesaian",
          "Mereview runbook migrasi",
          "Menyusun laporan preventive maintenance",
        ]
      ),
      challenges: bi(
        "Treasury problems affect daily bank operations, so each issue has to be analysed carefully and recorded clearly.",
        "Masalah pada sistem treasury memengaruhi operasional harian bank, sehingga setiap masalah harus dianalisis dengan teliti dan dicatat dengan jelas."
      ),
      outcome: bi(
        "Ongoing support, with incidents and maintenance documented for each bank.",
        "Dukungan berkelanjutan, dengan insiden dan pemeliharaan terdokumentasi untuk tiap bank."
      ),
    },
  },
  1: {
    title: bi("Internship Frontend Developer Project in Bina Nusantara Grup: Petahilirisasi.id", "Proyek Magang Frontend Developer di Bina Nusantara Grup: Petahilirisasi.id"),
    shortDesc: bi(
      "Geodashboard: Land Cover Change Detection Based on Landsat for Downstreaming Nickel, Bauxite and Silica Sand Areas",
      "Geodashboard: Deteksi Perubahan Tutupan Lahan Berbasis Landsat untuk Area Hilirisasi Nikel, Bauksit, dan Pasir Silika"
    ),
    details: {
      description: bi(
        "Petahilirisasi.id is a geospatial platform that supports the downstreaming of natural resources (nickel, bauxite, silica sand) in Indonesia.",
        "Petahilirisasi.id adalah platform berbasis teknologi geospasial yang mendukung proses hilirisasi sumber daya alam (nikel, bauksit, pasir silika) di Indonesia."
      ),
      features: bi(
        ["Interactive map visualisation (Leaflet)", "Geospatial data integration with PostGIS", "Landing page with React.js", "Data management via FastAPI"],
        ["Visualisasi peta interaktif (Leaflet)", "Integrasi data geospasial dengan PostGIS", "Landing page dengan React.js", "Pengelolaan data lewat FastAPI"]
      ),
      challenges: bi(
        "Handling real-time multi-layer rendering of geospatial data and optimising visualisation performance.",
        "Menangani multi-layer rendering data geospasial secara real-time dan optimisasi performa visualisasi."
      ),
      outcome: bi(
        "Improved data accessibility for policymakers and stakeholders.",
        "Berhasil meningkatkan aksesibilitas data bagi pembuat kebijakan dan pemangku kepentingan."
      ),
    },
  },
  2: {
    title: "Virtual Humans Framework with Emotions Model (Indonesian Folklore Storyteller)",
    shortDesc: bi("AI-driven storytelling app with emotion modeling", "Aplikasi bercerita berbasis AI dengan pemodelan emosi"),
    details: {
      description: bi(
        "A ChatGPT-based virtual human framework that acts as a storyteller of Indonesian folklore, with an emotion model to improve the storytelling experience.",
        "Framework virtual human berbasis ChatGPT yang menjadi pendongeng folklore Indonesia dengan model emosi untuk meningkatkan pengalaman bercerita."
      ),
      features: bi(
        ["Emotion-driven responses", "Cross-platform mobile app (Android & iOS)", "Secure environment variable management", "Dynamic AI storytelling"],
        ["Respons berbasis emosi", "Aplikasi mobile lintas platform (Android & iOS)", "Pengelolaan environment variable yang aman", "Cerita AI yang dinamis"]
      ),
      challenges: bi(
        "Integrating AI emotion into storytelling while keeping the mobile app performant.",
        "Mengintegrasikan emosi AI ke dalam storytelling dan menjaga performa aplikasi mobile."
      ),
      outcome: bi(
        "The app runs on Android and iOS with interactive, dynamic narration.",
        "Aplikasi berhasil berjalan di Android & iOS dengan narasi yang interaktif dan dinamis."
      ),
    },
  },
  3: {
    title: bi("Internship Frontend Developer Project in Bina Nusantara Grup: GeoBee Dashboard", "Proyek Magang Frontend Developer di Bina Nusantara Grup: GeoBee Dashboard"),
    shortDesc: bi(
      "An Intelligent Geospatial Platform for Enhancing Waste Management in Tangerang City",
      "Platform Geospasial Cerdas untuk Meningkatkan Pengelolaan Sampah di Kota Tangerang"
    ),
    details: {
      description: bi(
        "In this study, we created an Intelligent Geospatial Platform called GeoBeeDashboard. It combines advanced geospatial technologies and artificial intelligence (AI), allowing real-time data visualisation and optimised decision-making across multiple sectors. The architecture consists of a React.js front end, a FastAPI back end, and PostGIS for geospatial data. One of its primary use cases is waste management in Tangerang City, Indonesia. As rapid urbanisation increases waste generation, effective management becomes critical. The dashboard identifies critical trends and inefficiencies in Tangerang's districts by clustering waste management data from 2020 to 2023. The findings identify distinct clusters, highlighting areas with effective waste management and those that need targeted interventions. GeoBeeDashboard improves local government capabilities by providing a scalable model for other cities facing similar urban challenges.",
        "Dalam studi ini, kami membuat Intelligent Geospatial Platform bernama GeoBeeDashboard. Platform ini menggabungkan teknologi geospasial canggih dan kecerdasan buatan (AI) sehingga memungkinkan visualisasi data real-time dan pengambilan keputusan yang optimal di berbagai sektor. Arsitekturnya terdiri dari frontend React.js, backend FastAPI, dan PostGIS untuk data geospasial. Salah satu kasus penggunaan utamanya adalah pengelolaan sampah di Kota Tangerang, Indonesia. Seiring urbanisasi yang cepat meningkatkan timbulan sampah, pengelolaan yang efektif menjadi krusial. Dashboard ini mengidentifikasi tren kritis dan inefisiensi di kecamatan-kecamatan Tangerang dengan mengelompokkan data pengelolaan sampah tahun 2020 sampai 2023. Temuannya menunjukkan klaster yang berbeda, menyoroti area dengan pengelolaan sampah yang efektif dan area yang membutuhkan intervensi terarah. GeoBeeDashboard meningkatkan kapabilitas pemerintah daerah dengan menyediakan model yang dapat diskalakan bagi kota lain yang menghadapi tantangan perkotaan serupa."
      ),
      features: bi(
        [
          "Utilitarian and modern design: a balance of functionality and modern aesthetics.",
          "Layer selection and control: pick base maps and analytical layers from the left panel, and upload Shapefile and GeoJSON datasets.",
          "Interactive data visualisation: click a district on the map to see its code, recycling statistics, waste data, and clustering result.",
          "Dynamic filtering and analysis tools: filter by chosen attributes in the right panel, and the map legend updates with the filter.",
          "Data table for detailed comparison: raw data matching the current filters, side by side with the map.",
          "Additional UI elements: zoom controls, a print/export button, and a live latitude and longitude display.",
        ],
        [
          "Desain fungsional dan modern: keseimbangan antara fungsi dan estetika modern.",
          "Pemilihan dan kontrol layer: pilih peta dasar dan layer analisis dari panel kiri, serta unggah dataset Shapefile dan GeoJSON.",
          "Visualisasi data interaktif: klik kecamatan di peta untuk melihat kodenya, statistik daur ulang, data sampah, dan hasil klaster.",
          "Alat filter dan analisis dinamis: filter berdasarkan atribut pilihan di panel kanan, dan legenda peta ikut berubah sesuai filter.",
          "Tabel data untuk perbandingan rinci: data mentah yang sesuai filter, berdampingan dengan peta.",
          "Elemen UI tambahan: kontrol zoom, tombol cetak/ekspor, dan tampilan lintang dan bujur secara langsung.",
        ]
      ),
      challenges: bi(
        "Optimising the rendering of large datasets and Shapefile compatibility across sources.",
        "Optimisasi rendering data besar dan kompatibilitas Shapefile dari berbagai sumber."
      ),
      outcome: bi(
        "Published at an IEEE conference as GeoBeeDashboard: An Intelligent Geospatial Platform for Enhancing Waste Management in Tangerang City.",
        "Dipublikasikan pada konferensi IEEE sebagai GeoBeeDashboard: An Intelligent Geospatial Platform for Enhancing Waste Management in Tangerang City."
      ),
    },
  },
  4: {
    title: "Furniture Shop Website",
    shortDesc: bi("Responsive e-commerce furniture store", "Toko furnitur e-commerce yang responsif"),
    details: {
      description: bi(
        "An interactive furniture store website with a responsive design and a user-friendly UI.",
        "Website toko furnitur interaktif dengan desain responsif dan UI yang user-friendly."
      ),
      features: bi(
        ["Responsive UI (Flexbox & Grid)", "Interactive product pages", "Cross-device compatibility"],
        ["UI responsif (Flexbox & Grid)", "Halaman produk interaktif", "Kompatibel di berbagai perangkat"]
      ),
      challenges: bi("Building a responsive design that works well on many devices.", "Membuat desain responsif yang optimal di berbagai perangkat."),
      outcome: bi("The website delivers a better shopping experience.", "Website berhasil memberikan pengalaman belanja yang lebih baik."),
    },
  },
  5: {
    title: "Instagram Clone Microservice",
    shortDesc: bi("Instagram clone built with Golang microservices", "Clone Instagram dengan microservices Golang"),
    details: {
      description: bi(
        "An Instagram microservice built with Golang using Docker, PostgreSQL, Redis, and RabbitMQ. Features include user authentication, posts, comments, likes, and media handling. Optimised with Redis caching and RabbitMQ for async tasks.",
        "Instagram Microservice yang dibangun dengan Golang menggunakan Docker, PostgreSQL, Redis, dan RabbitMQ. Fitur meliputi autentikasi pengguna, postingan, komentar, like, dan penanganan media. Dioptimalkan dengan caching Redis dan RabbitMQ untuk tugas asinkron."
      ),
      features: bi(
        ["User authentication & authorisation", "Posts, comments and likes management", "Media upload & storage", "Redis caching for performance", "RabbitMQ for async processing"],
        ["Autentikasi & otorisasi pengguna", "Manajemen postingan, komentar, dan like", "Unggah & penyimpanan media", "Caching Redis untuk performa", "RabbitMQ untuk pemrosesan asinkron"]
      ),
      challenges: bi(
        "Implementing a microservices architecture with asynchronous task handling while keeping it scalable and performant.",
        "Mengimplementasikan arsitektur microservices dengan asynchronous task handling sambil menjaga skalabilitas dan performa."
      ),
      outcome: bi("A fast, scalable, and easy-to-maintain platform.", "Berhasil membangun platform dengan performa cepat, skalabel, dan mudah di-maintain."),
    },
  },
} as const;

type TextOf = (typeof TEXT)[keyof typeof TEXT];

/** All projects in one language. */
export function getProjects(lang: Lang): Project[] {
  return BASE.map((b) => {
    const text = localize(TEXT[b.id as keyof typeof TEXT] as TextOf, lang) as unknown as { title: string; shortDesc: string; details: ProjectDetails };
    return { ...b, image: "", title: text.title, shortDesc: text.shortDesc, details: text.details };
  });
}
