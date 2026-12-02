import { bi, localize, type Lang } from "../lib/i18n";

/**
 * Text for the hero: the dashboard and the story chapters (work first, then internships).
 * Every text is an { en, id } pair. Keep it high level: this site is public, so no internal component names, hosts, ports or findings.
 * Each step matches one animation beat in scene3d.ts.
 */
const CHAPTERS_RAW = [
  {
    nav: bi("SmartIn", "SmartIn"),
    title: bi("How a BI-FAST payment passes through SmartIn", "Perjalanan pembayaran BI-FAST melewati SmartIn"),
    role: bi(
      "At Bank UOB Indonesia I support this gateway in production, build additional features, and wrote its operational handbook.",
      "Di Bank UOB Indonesia saya mendukung gateway ini di production, membangun fitur tambahan, dan menyusun buku saku operasionalnya."
    ),
    facts: [{ value: "15 Nov", label: bi("2026, live in production", "2026, live di production") }],
    steps: [
      { label: bi("Core banking", "Core banking"), title: bi("A payment is created", "Pembayaran dibuat"), text: bi("The bank’s core system sends a payment message to the gateway.", "Sistem inti bank mengirim pesan pembayaran ke gateway.") },
      {
        label: bi("SmartIn gateway", "Gateway SmartIn"),
        title: bi("The gateway receives it", "Gateway menerimanya"),
        text: bi(
          "SmartIn takes the message in and moves it from the bank’s connection to a secure web connection, without changing its content.",
          "SmartIn menerima pesan lalu memindahkannya dari koneksi internal bank ke koneksi web yang aman, tanpa mengubah isinya."
        ),
      },
      {
        label: bi("Digital signature", "Tanda tangan digital"),
        title: bi("The message is signed", "Pesan ditandatangani"),
        text: bi(
          "A hardware security module signs the message, so the receiver can prove where it came from and that nothing was altered.",
          "Hardware security module menandatangani pesan, sehingga penerima bisa membuktikan asalnya dan bahwa isinya tidak diubah."
        ),
      },
      {
        label: bi("BI-FAST", "BI-FAST"),
        title: bi("It reaches BI-FAST", "Pesan sampai ke BI-FAST"),
        text: bi(
          "The signed message goes on to the national instant payment network. Replies are checked on the way back.",
          "Pesan yang sudah ditandatangani diteruskan ke jaringan pembayaran instan nasional. Balasannya diperiksa saat kembali."
        ),
      },
    ],
  },
  {
    nav: bi("MT to MX", "MT ke MX"),
    title: bi("How an MT message becomes ISO 20022", "Bagaimana pesan MT menjadi ISO 20022"),
    role: bi(
      "For the converter at Bank Mega Syariah, I handle incidents, trace root causes, and document UAT and SIT.",
      "Untuk converter di Bank Mega Syariah, saya menangani insiden, menelusuri akar masalah, dan mendokumentasikan UAT dan SIT."
    ),
    facts: [{ value: "24", label: bi("converter findings verified", "temuan converter terverifikasi") }],
    steps: [
      {
        label: bi("MT message", "Pesan MT"),
        title: bi("The old format arrives", "Format lama tiba"),
        text: bi("A SWIFT MT message is plain text: short numbered tags, one value per line.", "Pesan SWIFT MT berupa teks biasa: tag bernomor yang singkat, satu nilai per baris."),
        code: bi(":32A: 261201IDR1500000,\n:50K: SAMPLE SENDER", ":32A: 261201IDR1500000,\n:50K: SAMPLE SENDER"),
      },
      {
        label: bi("Converter", "Converter"),
        title: bi("Every field is read", "Setiap field dibaca"),
        text: bi(
          "The converter, running on WSO2, parses each tag and checks that required values are present.",
          "Converter yang berjalan di WSO2 membaca setiap tag dan memeriksa bahwa nilai wajib sudah terisi."
        ),
      },
      {
        label: bi("ISO 20022", "ISO 20022"),
        title: bi("Fields are mapped", "Field dipetakan"),
        text: bi("Each value moves into a named element of a structured XML message.", "Setiap nilai dipindahkan ke elemen bernama dalam pesan XML terstruktur."),
        code: bi(":32A: → IntrBkSttlmDt, IntrBkSttlmAmt\n:50K: → Dbtr\n:59:  → Cdtr", ":32A: → IntrBkSttlmDt, IntrBkSttlmAmt\n:50K: → Dbtr\n:59:  → Cdtr"),
      },
      {
        label: bi("Receiver", "Penerima"),
        title: bi("The MX message is delivered", "Pesan MX terkirim"),
        text: bi(
          "The finished message is sent on. When one fails, I trace which field or rule stopped it.",
          "Pesan yang sudah jadi diteruskan. Saat ada yang gagal, saya telusuri field atau aturan mana yang menghentikannya."
        ),
      },
    ],
  },
  {
    nav: bi("Security", "Keamanan"),
    title: bi("Four layers I added to a banking web app", "Empat lapisan yang saya tambahkan ke aplikasi web perbankan"),
    role: bi(
      "On Smartfair at Bank Bumi Arta, I implemented the security controls against a secure development standard.",
      "Di Smartfair, Bank Bumi Arta, saya menerapkan kontrol keamanan sesuai standar pengembangan aman."
    ),
    facts: [
      { value: "52/58", label: bi("controls completed", "kontrol selesai") },
      { value: "202", label: bi("automated tests passing", "uji otomatis lulus") },
    ],
    steps: [
      {
        label: bi("Login", "Login"),
        title: bi("Guarding the front door", "Menjaga pintu depan"),
        text: bi(
          "A captcha, account lockout, one-time codes by email, and password rules stop guessing attacks.",
          "Captcha, penguncian akun, kode sekali pakai lewat email, dan aturan password menghentikan serangan tebak password."
        ),
      },
      {
        label: bi("Session", "Sesi"),
        title: bi("Protecting each request", "Melindungi setiap permintaan"),
        text: bi(
          "Every form carries a CSRF token and the session ID is renewed at login, so requests cannot be forged.",
          "Setiap form membawa token CSRF dan ID sesi diperbarui saat login, sehingga permintaan tidak bisa dipalsukan."
        ),
      },
      {
        label: bi("Input", "Input"),
        title: bi("Filtering what comes in", "Menyaring yang masuk"),
        text: bi(
          "Uploads are checked by name, type, size and content. Input is filtered and encoded against script injection.",
          "Unggahan diperiksa dari nama, tipe, ukuran, dan isinya. Input disaring dan di-encode untuk mencegah injeksi skrip."
        ),
      },
      {
        label: bi("Data", "Data"),
        title: bi("Locking stored data", "Mengunci data tersimpan"),
        text: bi("Sensitive data is encrypted with AES-256-GCM, and the keys are kept outside the code.", "Data sensitif dienkripsi dengan AES-256-GCM, dan kuncinya disimpan di luar kode."),
      },
    ],
  },
  {
    nav: bi("OPICS", "OPICS"),
    title: bi("OPICS treasury support for two banks", "Dukungan treasury OPICS untuk dua bank"),
    role: bi(
      "I support OPICS, the treasury system, at Bank Jtrust Indonesia and Bank Syariah Indonesia.",
      "Saya mendukung OPICS, sistem treasury, di Bank Jtrust Indonesia dan Bank Syariah Indonesia."
    ),
    facts: [
      { value: "2", label: bi("banks: Jtrust and BSI", "bank: Jtrust dan BSI") },
      { value: "P1–P4", label: bi("incident severity levels", "tingkat keparahan insiden") },
    ],
    steps: [
      {
        label: bi("Jtrust & BSI", "Jtrust & BSI"),
        title: bi("An issue comes in", "Masalah masuk"),
        text: bi(
          "The bank’s team reports a problem in the treasury system, and it is logged with a severity level.",
          "Tim bank melaporkan masalah di sistem treasury, lalu dicatat beserta tingkat keparahannya."
        ),
      },
      {
        label: bi("Analysis", "Analisis"),
        title: bi("Finding the cause", "Mencari penyebab"),
        text: bi("I check the data and the process behind the problem to find where it starts.", "Saya memeriksa data dan proses di balik masalah untuk menemukan sumbernya."),
      },
      {
        label: bi("Fix", "Perbaikan"),
        title: bi("Solving and verifying", "Memperbaiki dan memverifikasi"),
        text: bi(
          "The fix is coordinated and then confirmed with the users. Migration runbooks are reviewed before changes.",
          "Perbaikan dikoordinasikan lalu dikonfirmasi dengan pengguna. Runbook migrasi direview sebelum perubahan."
        ),
      },
      {
        label: bi("Report", "Laporan"),
        title: bi("Writing it down", "Mendokumentasikan"),
        text: bi(
          "Incident reports record response and resolution times, alongside preventive maintenance reports.",
          "Incident report mencatat waktu respons dan penyelesaian, di samping laporan preventive maintenance."
        ),
      },
    ],
  },
  {
    nav: bi("Petahilirisasi", "Petahilirisasi"),
    title: bi("Petahilirisasi.id: mapping land change from space", "Petahilirisasi.id: memetakan perubahan lahan dari luar angkasa"),
    role: bi(
      "Internship at Bina Nusantara, Nov 2024 to Feb 2025: lead fullstack developer and research engineer.",
      "Magang di Bina Nusantara, Nov 2024 sampai Feb 2025: lead fullstack developer dan research engineer."
    ),
    facts: [
      { value: "3", label: bi("minerals: nickel, bauxite, silica sand", "mineral: nikel, bauksit, pasir silika") },
      { value: "IEEE", label: bi("ICoDSA 2025 paper", "paper ICoDSA 2025") },
    ],
    steps: [
      {
        label: bi("Satellite", "Satelit"),
        title: bi("Images from Landsat", "Citra dari Landsat"),
        text: bi("Satellite imagery of mineral areas is the raw material of the platform.", "Citra satelit area mineral adalah bahan baku platform ini."),
      },
      {
        label: bi("Processing", "Pengolahan"),
        title: bi("Detecting land cover change", "Mendeteksi perubahan tutupan lahan"),
        text: bi(
          "A Python and FastAPI back end reads the imagery and finds how the land cover has changed.",
          "Backend Python dan FastAPI membaca citra dan menemukan bagaimana tutupan lahan berubah."
        ),
        code: bi("Landsat .tiff → land cover classes", "Landsat .tiff → kelas tutupan lahan"),
      },
      {
        label: bi("PostGIS", "PostGIS"),
        title: bi("Storing the geography", "Menyimpan data geografis"),
        text: bi("Results are kept as geospatial data in PostGIS, ready to be queried by area.", "Hasilnya disimpan sebagai data geospasial di PostGIS, siap di-query per wilayah."),
      },
      {
        label: bi("Web map", "Peta web"),
        title: bi("Showing it on a map", "Menampilkannya di peta"),
        text: bi(
          "A React and Leaflet interface lets people explore the layers for downstreaming decisions.",
          "Antarmuka React dan Leaflet memungkinkan orang menelusuri layer untuk keputusan hilirisasi."
        ),
      },
    ],
  },
  {
    nav: bi("GeoBee", "GeoBee"),
    title: bi("GeoBee: seeing a city’s waste on one map", "GeoBee: melihat sampah sebuah kota dalam satu peta"),
    role: bi(
      "Internship at Bina Nusantara, Feb 2024 to Feb 2025: frontend developer for the Tangerang City dashboard.",
      "Magang di Bina Nusantara, Feb 2024 sampai Feb 2025: frontend developer untuk dashboard Kota Tangerang."
    ),
    facts: [
      { value: "2020–23", label: bi("waste data analysed", "data sampah dianalisis") },
      { value: "IEEE", label: bi("published paper", "paper terpublikasi") },
    ],
    steps: [
      {
        label: bi("Waste data", "Data sampah"),
        title: bi("Collecting the data", "Mengumpulkan data"),
        text: bi(
          "District waste and recycling data comes in, and users can upload Shapefile or GeoJSON layers.",
          "Data sampah dan daur ulang tiap kecamatan masuk, dan pengguna bisa mengunggah layer Shapefile atau GeoJSON."
        ),
      },
      {
        label: bi("Clustering", "Klaster"),
        title: bi("Grouping districts", "Mengelompokkan kecamatan"),
        text: bi("Machine learning clusters districts with similar waste management patterns.", "Machine learning mengelompokkan kecamatan dengan pola pengelolaan sampah yang mirip."),
      },
      {
        label: bi("Map", "Peta"),
        title: bi("Exploring by district", "Menelusuri per kecamatan"),
        text: bi("On the map, users switch layers and click a district to see its figures and cluster.", "Di peta, pengguna berganti layer dan mengklik kecamatan untuk melihat angka dan klasternya."),
      },
      {
        label: bi("Insight", "Wawasan"),
        title: bi("Finding where to act", "Menemukan area yang perlu ditangani"),
        text: bi("Filters, charts and a data table show which areas need targeted improvement.", "Filter, grafik, dan tabel data menunjukkan area mana yang perlu perbaikan terarah."),
      },
    ],
  },
];

export const CHAPTER_COUNT = CHAPTERS_RAW.length;

/**
 * `chapter` is the story position the row jumps to (matches CHAPTERS, starting at 1); rows without it open Projects.
 * Keep statuses truthful.
 */
type IconName = "network" | "repeat" | "shield" | "ticket" | "satellite" | "map" | "bank";
const NOW_RAW = [
  { title: bi("SmartIn BI-FAST gateway", "Gateway SmartIn BI-FAST"), note: "Bank UOB Indonesia", chip: bi("Live", "Live"), icon: "network" as IconName, chapter: 1 },
  { title: bi("MT to MX converter", "Converter MT ke MX"), note: "Bank Mega Syariah", chip: bi("Support", "Support"), icon: "repeat" as IconName, chapter: 2 },
  { title: bi("Smartfair security", "Keamanan Smartfair"), note: "Bank Bumi Arta", chip: "52 / 58", icon: "shield" as IconName, chapter: 3, progress: { done: 52, total: 58 } },
  { title: bi("OPICS treasury support", "Dukungan treasury OPICS"), note: "Bank Jtrust Indonesia", chip: bi("Support", "Support"), icon: "bank" as IconName, chapter: 4 },
  { title: bi("OPICS treasury support", "Dukungan treasury OPICS"), note: "Bank Syariah Indonesia (BSI)", chip: bi("Support", "Support"), icon: "bank" as IconName, chapter: 4 },
];

const DONE_RAW = [
  { title: bi("CISA ticketing system", "Sistem ticketing CISA"), note: "PT Abhimata Persada", chip: bi("Feb 2026", "Feb 2026"), icon: "ticket" as IconName, project: 6 },
  { title: bi("Petahilirisasi.id", "Petahilirisasi.id"), note: bi("Internship, BINUS, IEEE paper", "Magang, BINUS, paper IEEE"), chip: "2024 – 25", icon: "satellite" as IconName, chapter: 5 },
  { title: bi("GeoBee Dashboard", "GeoBee Dashboard"), note: bi("Internship, BINUS, IEEE paper", "Magang, BINUS, paper IEEE"), chip: "2024 – 25", icon: "map" as IconName, chapter: 6 },
];

const STATS_RAW = [
  { value: "5", label: bi("bank clients", "bank klien") },
  { value: "2", label: bi("IEEE papers", "paper IEEE") },
  { value: "2", label: bi("internships", "magang") },
];

/** Labels under the 3D miniatures, in chapter order. */
const TAGS_RAW = [
  { pin: bi("SmartIn", "SmartIn"), status: bi("Live in production", "Live di production"), current: true },
  { pin: bi("MT to MX", "MT ke MX"), status: bi("Ongoing support", "Dukungan berkelanjutan"), current: true },
  { pin: bi("Security", "Keamanan"), status: bi("52 of 58 done", "52 dari 58 selesai"), current: true },
  { pin: bi("OPICS", "OPICS"), status: bi("Jtrust and BSI", "Jtrust dan BSI"), current: true },
  { pin: bi("Petahilirisasi", "Petahilirisasi"), status: bi("Internship", "Magang"), current: false },
  { pin: bi("GeoBee", "GeoBee"), status: bi("Internship", "Magang"), current: false },
];

export type Row = { title: string; note: string; chip: string; icon: IconName; chapter?: number; progress?: { done: number; total: number }; project?: number };

export const getChapters = (lang: Lang) => localize(CHAPTERS_RAW, lang);
export const getNow = (lang: Lang): Row[] => localize(NOW_RAW, lang);
export const getDone = (lang: Lang): Row[] => localize(DONE_RAW, lang);
export const getStats = (lang: Lang) => localize(STATS_RAW, lang);
export const getTags = (lang: Lang) => localize(TAGS_RAW, lang);
