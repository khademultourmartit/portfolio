// Client-side data store using localStorage
// All data persists in the browser — works on Netlify with no server

export interface ResearchImage {
  url: string;       // base64 data URL or hosted URL
  caption?: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  description: string;
  images: ResearchImage[];
  tags: string[];
  date: string;
  createdAt: string;
}

export interface SiteProfile {
  name: string;
  subtitle: string;
  taglines: string[];   // typing animation texts
  heroBio: string;
  aboutBio: string;
  aboutBio2: string;
  profileImage: string; // base64 or URL
  institution: string;
  location: string;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  orcid: string;
  github: string;
  researchGate?: string;
  phone?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  emoji: string;
  image: string;   // base64
  detail?: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  journal: string;
  year: string;
  authors: string;
  link?: string;
  pdfBase64?: string;  // uploaded PDF as base64
  pdfName?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: { name: string; pct: number; level: string }[];
}

export interface GalleryItem {
  id: string;
  image: string;  // base64
  caption: string;
  category: string;
}

export interface SiteTheme {
  primary: string;
  secondary: string;
  accent: string;
}

export interface SiteData {
  profile: SiteProfile;
  contact: ContactInfo;
  projects: ProjectItem[];
  publications: PublicationItem[];
  skills: SkillGroup[];
  gallery: GalleryItem[];
  research: ResearchItem[];
  theme: SiteTheme;
  cvBase64?: string;
  cvName?: string;
}

// ── defaults ──────────────────────────────────────────────────────────────────

export const DEFAULT_DATA: SiteData = {
  profile: {
    name: "Md Fahad Ali",
    subtitle: "Plant Scientist",
    taglines: ["Plant Physiologist", "Molecular Biologist", "Crop Researcher", "MSc Student at Bonn"],
    heroBio: "Exploring plant biology from field to molecule. Passionate about Plant Physiology, Plant Biotechnology, Crop Improvement, and Molecular Plant Biology.",
    aboutBio: "I am Md Fahad Ali, a plant scientist currently pursuing my MSc in Plant Science at the University of Bonn, Germany. My passion lies in understanding the complex mechanisms that govern plant life — from field-level crop responses to molecular-level cellular processes.",
    aboutBio2: "My academic journey began with a BSc in Agriculture, where I developed a strong foundation in crop science and agronomy. I then conducted research on sunflower cultivation and muskmelon introduction in Bangladesh, which deepened my appreciation for applied plant science.",
    profileImage: "",
    institution: "University of Bonn",
    location: "Bonn, Germany",
  },
  contact: {
    email: "fahad@example.com",
    linkedin: "https://linkedin.com/in/fahadali",
    orcid: "https://orcid.org/0000-0000-0000-0000",
    github: "https://github.com/fahad",
    researchGate: "",
    phone: "",
  },
  projects: [
    { id: "p1", title: "Sunflower Cultivation", description: "Yield, profitability and future prospects of sunflower cultivation in Bangladesh.", emoji: "🌻", image: "", detail: "" },
    { id: "p2", title: "Muskmelon Introduction", description: "Growth and yield performance of muskmelon in the Barind Tract.", emoji: "🍈", image: "", detail: "" },
    { id: "p3", title: "Current MSc Research", description: "My ongoing research project at the University of Bonn, Germany.", emoji: "🔬", image: "", detail: "" },
  ],
  publications: [],
  skills: [
    { id: "s1", title: "🧪 Laboratory", skills: [{ name: "PCR", pct: 45, level: "Learning" }, { name: "DNA Extraction", pct: 50, level: "Learning" }, { name: "Microscopy", pct: 65, level: "Intermediate" }] },
    { id: "s2", title: "🌾 Field Research", skills: [{ name: "Experimental Design", pct: 90, level: "Advanced" }, { name: "Crop Evaluation", pct: 90, level: "Advanced" }, { name: "Yield Analysis", pct: 88, level: "Advanced" }] },
    { id: "s3", title: "💻 Software", skills: [{ name: "Microsoft Excel", pct: 92, level: "Advanced" }, { name: "PowerPoint", pct: 95, level: "Advanced" }, { name: "R / Python", pct: 35, level: "Learning" }] },
  ],
  gallery: [],
  research: [],
  theme: { primary: "#1B5E20", secondary: "#12355B", accent: "#4CAF50" },
};

// ── storage helpers ────────────────────────────────────────────────────────────

const KEY = "fahad_portfolio_data";

export function loadData(): SiteData {
  if (typeof window === "undefined") return DEFAULT_DATA;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_DATA;
    return { ...DEFAULT_DATA, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_DATA;
  }
}

export function saveData(data: SiteData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function useSiteData() {
  return { load: loadData, save: saveData };
}

// ── auth ──────────────────────────────────────────────────────────────────────

const AUTH_KEY = "fahad_portfolio_auth";
const CREDENTIALS = { username: "fahad", password: "fahad998877" };

export function login(username: string, password: string): boolean {
  if (username === CREDENTIALS.username && password === CREDENTIALS.password) {
    sessionStorage.setItem(AUTH_KEY, "1");
    return true;
  }
  return false;
}

export function logout(): void {
  sessionStorage.removeItem(AUTH_KEY);
}

export function isLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(AUTH_KEY) === "1";
}

// ── image helpers ─────────────────────────────────────────────────────────────

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
