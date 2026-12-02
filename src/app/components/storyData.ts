/**
 * Text for the story chapters (work first, then internships). Each step matches one animation beat in scene3d.ts.
 * Keep it high level: this site is public, so no internal component names, hosts, ports or findings.
 */
export type Step = { label: string; title: string; text: string; code?: string };
export type Chapter = { nav: string; title: string; role: string; facts: { value: string; label: string }[]; steps: Step[] };

export const CHAPTERS: Chapter[] = [
  {
    nav: "SmartIn",
    title: "How a BI-FAST payment passes through SmartIn",
    role: "At Bank UOB Indonesia I support this gateway in production, build additional features, and wrote its operational handbook.",
    facts: [{ value: "15 Nov", label: "2026, live in production" }],
    steps: [
      { label: "Core banking", title: "A payment is created", text: "The bank’s core system sends a payment message to the gateway." },
      { label: "SmartIn gateway", title: "The gateway receives it", text: "SmartIn takes the message in and moves it from the bank’s connection to a secure web connection, without changing its content." },
      { label: "Digital signature", title: "The message is signed", text: "A hardware security module signs the message, so the receiver can prove where it came from and that nothing was altered." },
      { label: "BI-FAST", title: "It reaches BI-FAST", text: "The signed message goes on to the national instant payment network. Replies are checked on the way back." },
    ],
  },
  {
    nav: "MT to MX",
    title: "How an MT message becomes ISO 20022",
    role: "For the converter at Bank Mega Syariah, I handle incidents, trace root causes, and document UAT and SIT.",
    facts: [{ value: "24", label: "converter findings verified" }],
    steps: [
      { label: "MT message", title: "The old format arrives", text: "A SWIFT MT message is plain text: short numbered tags, one value per line.", code: ":32A: 261201IDR1500000,\n:50K: SAMPLE SENDER" },
      { label: "Converter", title: "Every field is read", text: "The converter, running on WSO2, parses each tag and checks that required values are present." },
      { label: "ISO 20022", title: "Fields are mapped", text: "Each value moves into a named element of a structured XML message.", code: ":32A: → IntrBkSttlmDt, IntrBkSttlmAmt\n:50K: → Dbtr\n:59:  → Cdtr" },
      { label: "Receiver", title: "The MX message is delivered", text: "The finished message is sent on. When one fails, I trace which field or rule stopped it." },
    ],
  },
  {
    nav: "Security",
    title: "Four layers I added to a banking web app",
    role: "On Smartfair at Bank Bumi Arta, I implemented the security controls against a secure development standard.",
    facts: [
      { value: "52/58", label: "controls completed" },
      { value: "202", label: "automated tests passing" },
    ],
    steps: [
      { label: "Login", title: "Guarding the front door", text: "A captcha, account lockout, one-time codes by email, and password rules stop guessing attacks." },
      { label: "Session", title: "Protecting each request", text: "Every form carries a CSRF token and the session ID is renewed at login, so requests cannot be forged." },
      { label: "Input", title: "Filtering what comes in", text: "Uploads are checked by name, type, size and content. Input is filtered and encoded against script injection." },
      { label: "Data", title: "Locking stored data", text: "Sensitive data is encrypted with AES-256-GCM, and the keys are kept outside the code." },
    ],
  },
  {
    nav: "OPICS",
    title: "OPICS treasury support for two banks",
    role: "I support OPICS, the treasury system, at Bank Jtrust Indonesia and Bank Syariah Indonesia.",
    facts: [
      { value: "2", label: "banks: Jtrust and BSI" },
      { value: "P1–P4", label: "incident severity levels" },
    ],
    steps: [
      { label: "Jtrust & BSI", title: "An issue comes in", text: "The bank’s team reports a problem in the treasury system, and it is logged with a severity level." },
      { label: "Analysis", title: "Finding the cause", text: "I check the data and the process behind the problem to find where it starts." },
      { label: "Fix", title: "Solving and verifying", text: "The fix is coordinated and then confirmed with the users. Migration runbooks are reviewed before changes." },
      { label: "Report", title: "Writing it down", text: "Incident reports record response and resolution times, alongside preventive maintenance reports." },
    ],
  },
  {
    nav: "Petahilirisasi",
    title: "Petahilirisasi.id: mapping land change from space",
    role: "Internship at Bina Nusantara, Nov 2024 to Feb 2025: lead fullstack developer and research engineer.",
    facts: [
      { value: "3", label: "minerals: nickel, bauxite, silica sand" },
      { value: "IEEE", label: "ICoDSA 2025 paper" },
    ],
    steps: [
      { label: "Satellite", title: "Images from Landsat", text: "Satellite imagery of mineral areas is the raw material of the platform." },
      { label: "Processing", title: "Detecting land cover change", text: "A Python and FastAPI back end reads the imagery and finds how the land cover has changed.", code: "Landsat .tiff → land cover classes" },
      { label: "PostGIS", title: "Storing the geography", text: "Results are kept as geospatial data in PostGIS, ready to be queried by area." },
      { label: "Web map", title: "Showing it on a map", text: "A React and Leaflet interface lets people explore the layers for downstreaming decisions." },
    ],
  },
  {
    nav: "GeoBee",
    title: "GeoBee: seeing a city’s waste on one map",
    role: "Internship at Bina Nusantara, Feb 2024 to Feb 2025: frontend developer for the Tangerang City dashboard.",
    facts: [
      { value: "2020–23", label: "waste data analysed" },
      { value: "IEEE", label: "published paper" },
    ],
    steps: [
      { label: "Waste data", title: "Collecting the data", text: "District waste and recycling data comes in, and users can upload Shapefile or GeoJSON layers." },
      { label: "Clustering", title: "Grouping districts", text: "Machine learning clusters districts with similar waste management patterns." },
      { label: "Map", title: "Exploring by district", text: "On the map, users switch layers and click a district to see its figures and cluster." },
      { label: "Insight", title: "Finding where to act", text: "Filters, charts and a data table show which areas need targeted improvement." },
    ],
  },
];

/**
 * The front page dashboard. Keep statuses truthful.
 * `chapter` is the story position the row jumps to (matches CHAPTERS, starting at 1); rows without it open Projects.
 */
export type Row = { title: string; note: string; chip: string; icon: "network" | "repeat" | "shield" | "ticket" | "satellite" | "map" | "bank"; chapter?: number; progress?: { done: number; total: number }; project?: number };

export const NOW: Row[] = [
  { title: "SmartIn BI-FAST gateway", note: "Bank UOB Indonesia", chip: "Live", icon: "network", chapter: 1 },
  { title: "MT to MX converter", note: "Bank Mega Syariah", chip: "Support", icon: "repeat", chapter: 2 },
  { title: "Smartfair security", note: "Bank Bumi Arta", chip: "52 / 58", icon: "shield", chapter: 3, progress: { done: 52, total: 58 } },
  { title: "OPICS treasury support", note: "Bank Jtrust Indonesia", chip: "Support", icon: "bank", chapter: 4 },
  { title: "OPICS treasury support", note: "Bank Syariah Indonesia (BSI)", chip: "Support", icon: "bank", chapter: 4 },
];

export const DONE: Row[] = [
  { title: "CISA ticketing system", note: "PT Abhimata Persada", chip: "Feb 2026", icon: "ticket", project: 6 },
  { title: "Petahilirisasi.id", note: "Internship, BINUS, IEEE paper", chip: "2024 – 25", icon: "satellite", chapter: 5 },
  { title: "GeoBee Dashboard", note: "Internship, BINUS, IEEE paper", chip: "2024 – 25", icon: "map", chapter: 6 },
];

export const STATS = [
  { value: "5", label: "bank clients" },
  { value: "2", label: "IEEE papers" },
  { value: "2", label: "internships" },
];

/** Labels under the 3D miniatures, in chapter order. */
export const TAGS = [
  { pin: "SmartIn", status: "Live in production", current: true },
  { pin: "MT to MX", status: "Ongoing support", current: true },
  { pin: "Security", status: "52 of 58 done", current: true },
  { pin: "OPICS", status: "Jtrust and BSI", current: true },
  { pin: "Petahilirisasi", status: "Internship", current: false },
  { pin: "GeoBee", status: "Internship", current: false },
];
