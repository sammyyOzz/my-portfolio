import type { StaticImageData } from "next/image";
import chessTutorHero from "@/assets/images/chess-tutor-hero.png";
import chessTutorVoiceMode from "@/assets/images/chess-tutor-voice-mode.png";
import onedocLanding from "@/assets/images/onedoc-landing.png";
import onedocProjects from "@/assets/images/onedoc-projects.png";
import onedocTemplates from "@/assets/images/onedoc-templates.png";
import onedocMedia from "@/assets/images/onedoc-media.png";
import myrkleLanding from "@/assets/images/myrkle-landing.png";
import myrkleSelectProvider from "@/assets/images/myrkle-select-provider.png";
import myrkleWallet from "@/assets/images/myrkle-wallet.png";
import myrkleTxn from "@/assets/images/myrkle-txn.png";
import myrkleTerminal from "@/assets/images/myrkle-terminal.png";
import myrkleExchange from "@/assets/images/myrkle-exchange.png";
import myrkleSettings from "@/assets/images/myrkle-settings.png";

export const profile = {
  name: "Samuel Oziegbe",
  title: "Senior Full-Stack AI Engineer",
  tagline:
    "Full-stack engineer since 2018, now building AI features people actually use: search over company data, assistants that cite their sources, and the interfaces around them.",
  summary:
    "8+ years building web applications and AI-powered products: retrieval-augmented generation, intelligent search, data ingestion pipelines and AI-driven user experiences, taken from architecture through deployment and monitoring.",
  /** Public address of the site. NEXT_PUBLIC_SITE_URL overrides it, e.g. for a preview deploy. */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://samueloziegbe.com").replace(/\/$/, ""),
  location: "Lagos, Nigeria",
  openToWork: true,
  email: "sammyoziegbe@gmail.com",
  /** Google Drive link to the resume. The "Resume" buttons only render when this is set. */
  resumeUrl: process.env.NEXT_PUBLIC_RESUME_URL?.trim() || "",
  socials: {
    github: "https://github.com/sammyyOzz",
    linkedin: "https://www.linkedin.com/in/samuel-oziegbe-1a7517155/",
    x: "https://x.com/Sammyy_Oz",
    stackoverflow: "https://stackoverflow.com/users/13772305/samuel-oziegbe",
  },
};

export const navLinks = [
  { name: "Work", id: "projects" },
  { name: "Experience", id: "experience" },
  { name: "Skills", id: "skills" },
  { name: "Contact", id: "contact" },
];

export const stats = [
  { value: 8, suffix: "+", label: "Years shipping production software" },
  { value: 8, suffix: "", label: "Engineers led on a logistics platform" },
  { value: 50, prefix: "~", suffix: "%", label: "Faster perceived AI generation via streaming" },
  { value: 30, prefix: "~", suffix: "%", label: "Shorter deploy times after CI/CD work" },
];

export const skillGroups = [
  {
    name: "AI Engineering",
    featured: true,
    items: [
      "LLM Applications",
      "RAG",
      "AI Agents",
      "LangChain",
      "LangGraph",
      "OpenAI APIs",
      "Azure OpenAI",
      "Anthropic APIs",
      "Prompt Engineering",
      "Embeddings",
      "Vector Search",
      "LangSmith",
    ],
  },
  { name: "Frontend", items: ["React", "Next.js", "TypeScript", "HTML", "CSS", "Tailwind CSS", "Shadcn UI"] },
  { name: "Backend", items: ["Node.js", "Express.js", "NestJS", "FastAPI", "Python"] },
  { name: "Search & Data", items: ["Azure AI Search", "Pinecone", "Qdrant", "PostgreSQL", "MongoDB", "SQL"] },
  { name: "Cloud & DevOps", items: ["Microsoft Azure", "AWS", "Docker", "GitHub Actions", "CI/CD", "Redis"] },
];

/** Shown when a company or product has since changed name, so recruiters can find it. */
export type Rebrand = { name: string; url: string; note: string };

const oneDocRebrand: Rebrand = {
  name: "RevOpsN",
  url: "https://revopsn.com",
  note: "OneDoc AI has since rebranded as RevOpsN (after my time there).",
};

export type Experience = {
  role: string;
  company: string;
  url?: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
  tech: string[];
  rebrand?: Rebrand;
};

export const experience: Experience[] = [
  {
    role: "AI Enabled Full Stack Developer",
    company: "Teknowledge",
    url: "https://teknowledge.com/",
    location: "Lagos, Nigeria · Hybrid",
    start: "Jul 2026",
    end: "Present",
    highlights: [
      "Building AI-powered Search and Ask AI for Quantum CRM, an enterprise platform replacing Microsoft Dynamics 365, so users can query CRM data in natural language.",
      "Designing RAG with Azure AI Search, Azure OpenAI, embeddings and vector search.",
      "Building ingestion pipelines on Azure Blob Storage and Azure AI Search to process and index CRM data for retrieval.",
    ],
    tech: ["Azure OpenAI", "Azure AI Search", "RAG", "Embeddings", "Vector Search", "Blob Storage"],
  },
  {
    role: "AI Engineer (Full Stack)",
    company: "OneDoc AI",
    url: oneDocRebrand.url,
    rebrand: oneDocRebrand,
    location: "Lagos, Nigeria · Remote",
    start: "Feb 2023",
    end: "Jul 2026",
    highlights: [
      "Built a Canva-style AI design and presentation platform: drag-and-drop editor, rich-text editing, templates and AI-assisted content creation.",
      "Implemented streaming AI responses, improving perceived generation speed by ~50%.",
      "Integrated OpenAI + LangChain conversational editing, LangSmith tracing, and ElevenLabs text-to-speech for audiobook-style output.",
      "Built Puppeteer rendering workflows and contributed AWS CI/CD improvements that cut deployment time by ~30%.",
    ],
    tech: ["OpenAI", "LangChain", "LangSmith", "ElevenLabs", "React", "TypeScript", "Puppeteer", "AWS"],
  },
  {
    role: "Senior Software Engineer (Contract)",
    company: "E-Global Consulting Group",
    url: "https://www.egcgllc.com/",
    location: "Orlando, USA · Remote",
    start: "Mar 2024",
    end: "Sep 2025",
    highlights: [
      "Led a team of 8 engineers building a virtual lane management platform for logistics operations.",
      "Prototyped GPT + LangChain workflows to classify driver behaviour, and hybrid retrieval (Pinecone + BM25) over geofence violation history.",
      "Shipped real-time GPS tracking with WebSockets and SSE on AWS microservices.",
      "Cut manual deployment effort by ~50% and release cycles by ~30% with Docker and GitHub Actions.",
    ],
    tech: ["LangChain", "Pinecone", "WebSockets", "SSE", "AWS", "Docker", "GitHub Actions", "Next.js"],
  },
  {
    role: "Software Engineer",
    company: "Myrkle",
    url: "https://myrkle.app/",
    location: "Lagos, Nigeria · Remote",
    start: "May 2020",
    end: "Feb 2023",
    highlights: [
      "Built React applications for digital wallet management and XRP Ledger integrations.",
      "Built and maintained Node.js / Express APIs with JWT authentication.",
      "Reduced application load time by ~20% through code optimisation and lazy loading.",
    ],
    tech: ["React", "Node.js", "Express", "JWT", "XRP Ledger", "Redux"],
  },
  {
    role: "Frontend Developer",
    company: "Feedfo",
    location: "USA · Remote",
    start: "Sep 2018",
    end: "May 2020",
    highlights: [
      "Built a custom interactive map on the Google Maps API so users could explore data geographically.",
      "Helped build a reusable UI component library (accordions, dropdowns, modals, inputs) that sped up delivery and kept the UI consistent.",
      "Owned Redux state management and worked closely with backend, design and leadership in an Agile team.",
    ],
    tech: ["React", "Next.js", "Redux", "Material UI", "Google Maps", "TypeScript"],
  },
];

export type Project = {
  name: string;
  kind: string;
  description: string;
  highlights: string[];
  tech: string[];
  url?: string;
  articleUrl?: string;
  rebrand?: Rebrand;
  videos: string[];
  images: StaticImageData[];
  /** CSS object-position for the cover image. */
  coverPosition?: string;
};

/** The headline projects. The first one is rendered as the large bento tile. */
export const projects: Project[] = [
  {
    name: "AI Chess Tutor",
    kind: "Personal project · AI",
    description:
      "Play Stockfish with an AI tutor that explains every move. Ask questions in plain English or by voice and get answers grounded in the actual board position.",
    highlights: [
      "Stockfish analysis fed to GPT-4.1 for context-aware coaching",
      "LangGraph tool calling keeps structured board state across turns",
      "Hands-free voice mode with Whisper, processed async on Celery + Redis",
    ],
    tech: ["LangGraph", "OpenAI", "Stockfish", "Whisper", "FastAPI", "React", "Redis", "PostgreSQL", "LangSmith"],
    url: "https://www.thechesstutor.com/",
    articleUrl:
      "https://dev.to/sammyyozz/i-built-an-ai-chess-tutor-inspired-by-wizards-chess-heres-how-it-works-5gbd",
    videos: [],
    images: [chessTutorHero, chessTutorVoiceMode],
  },
  {
    name: "OneDoc AI",
    kind: "AI design & presentation platform",
    description:
      "Create presentations from scratch, from templates, or from a single prompt, then refine them conversationally and record yourself presenting.",
    highlights: [
      "Streaming generation: ~50% faster perceived speed",
      "Conversational editing with OpenAI + LangChain",
      "Text-to-speech audiobook export via ElevenLabs",
    ],
    tech: ["OpenAI", "LangChain", "LangSmith", "React", "TypeScript", "AWS"],
    url: oneDocRebrand.url,
    rebrand: oneDocRebrand,
    videos: ["/onedoc-screen-recording.mp4"],
    images: [onedocLanding, onedocTemplates, onedocMedia, onedocProjects],
  },
  {
    name: "Myrkle",
    kind: "XRP Ledger hub",
    description:
      "A central hub that makes the XRP Ledger approachable: discover wallets, exchanges and services, explore projects in development, and connect with the community.",
    highlights: [
      "Wallet integrations: Xaman, Crossmark and GemWallet",
      "~20% faster load times via code-splitting and lazy loading",
      "Node.js / Express APIs with JWT authentication",
    ],
    tech: ["React", "Redux", "Node.js", "Express", "XRP Ledger"],
    url: "https://myrkle.app/",
    videos: [],
    images: [myrkleLanding, myrkleSelectProvider, myrkleWallet, myrkleTxn, myrkleTerminal, myrkleExchange, myrkleSettings],
  },
];

export type ArchivedProject = { name: string; kind: string; description: string; url?: string };

/** Early work, tucked into a collapsible "time capsule" below the main projects. */
export const archivedProjects: ArchivedProject[] = [
  {
    name: "Mint Engine",
    kind: "Multi-ledger gateway",
    description: "Send, receive, create and manage digital assets on ledgers such as Algorand.",
    url: "https://www.mintengine.org/",
  },
  {
    name: "Xamm Finance",
    kind: "Exchange UI",
    description: "Exchange interface for Xamm Finance.",
    url: "https://xamm.netlify.app/exchange",
  },
  {
    name: "African Community Orlando Catholic Church",
    kind: "Website + CMS",
    description: "Public website and content management system for a church community in Orlando.",
    url: "https://church-city-of-grace.netlify.app/",
  },
  {
    name: "Evoke eClinic",
    kind: "Telehealth",
    description: "Patients and doctors interact online and book appointments only when necessary.",
    url: "https://e-health-frontend.netlify.app/",
  },
  {
    name: "Evoke eHealth",
    kind: "Telehealth",
    description: "A second-opinion platform giving patients and doctors a direct channel to interact.",
    url: "https://www.evokeehealth.com/",
  },
];
