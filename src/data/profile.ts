import type { StaticImageData } from "next/image";
import enterpriseKnowledgeEval from "@/assets/images/enterprise-knowledge-eval.png";
import enterpriseKnowledgeIngestion from "@/assets/images/enterprise-knowledge-ingestion.png";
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
    "Full-stack engineer since 2018, now building AI features people actually use: search over company data, assistants that cite their sources, the evaluations that show they can be trusted, and the interfaces around them.",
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
  { value: 90, prefix: "$", suffix: "k+", label: "Saved yearly in licenses by shipping Quantum CRM on time" },
  { value: 200, suffix: "%", label: "Faster perceived AI generation via streaming" },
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
      "PyTorch",
      "LLM Evaluation",
      "LLM-as-Judge",
      "DeepEval",
      "RAGAS",
      "LangSmith",
    ],
  },
  { name: "Frontend", items: ["React", "Next.js", "TypeScript", "HTML", "CSS", "Tailwind CSS", "Shadcn UI"] },
  { name: "Backend", items: ["Node.js", "Express.js", "NestJS", "FastAPI", "Python", "Celery"] },
  { name: "Search & Data", items: ["Azure AI Search", "pgvector", "Pinecone", "Qdrant", "PostgreSQL", "MongoDB", "SQL"] },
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
      "Lead engineer on Quantum CRM, an enterprise platform replacing Microsoft Dynamics 365. Delivering it on schedule meant the company did not have to renew a large number of licenses, saving over $90,000 a year.",
      "Building Account Intel: an AI feature that scans news about customer accounts on a schedule and surfaces sales opportunities, with every insight citing its source articles.",
      "Built its LLM evaluation pipeline (DeepEval, Vitest, GPT-4.1 as judge): 1.00 summary faithfulness and 0.93 company-match precision on a 31-article test set, and it caught a prompt-injection flaw before the pilot.",
      "Building AI-powered Search and Ask AI for Quantum CRM so users can query CRM data in natural language.",
      "Designing RAG with Azure AI Search, Azure OpenAI, embeddings and vector search.",
      "Building ingestion pipelines on Azure Blob Storage and Azure AI Search to process and index CRM data for retrieval.",
    ],
    tech: ["Azure OpenAI", "Azure AI Search", "RAG", "DeepEval", "Vitest", "Embeddings", "Vector Search", "Blob Storage"],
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
      "Implemented streaming AI responses, improving perceived generation speed by 200%.",
      "Integrated OpenAI + LangChain conversational editing, LangSmith tracing, and ElevenLabs text-to-speech for audiobook-style output.",
      "Built Puppeteer rendering workflows and contributed Azure CI/CD improvements that cut deployment time by ~30%.",
    ],
    tech: ["OpenAI", "LangChain", "LangSmith", "ElevenLabs", "React", "TypeScript", "Puppeteer", "Azure"],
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
  repoUrl?: string;
  articleUrl?: string;
  rebrand?: Rebrand;
  /** Rendered as a full-width tile (image beside the text on desktop). */
  large?: boolean;
  videos: string[];
  images: StaticImageData[];
  /** CSS object-position for the cover image. */
  coverPosition?: string;
};

/** The headline projects. `large` ones get a full-width tile; the rest sit two per row. */
export const projects: Project[] = [
  {
    name: "Enterprise Knowledge",
    kind: "Personal project · AI evaluation",
    description:
      "Ask questions about company documents and get answers that cite the passage they came from, or a plain \"the documents don't say\" when they don't. The real point: proving the answers can be trusted. Every retrieval and prompt change was scored before it shipped.",
    highlights: [
      "0.97 answer correctness on a held-out test set written blind to the system, up from 0.91",
      "LLM judge (GPT-4.1) cross-checked with RAGAS and Gemini: 71 of 73 verdicts agree",
      "Changes that didn't hold up on held-out data, like hybrid search, were reverted",
      "Syncs web pages, Google Drive, Notion and Confluence; streams cited answers over SSE",
    ],
    tech: ["FastAPI", "Next.js", "pgvector", "OpenAI", "RAGAS", "Celery", "Redis", "MinIO", "Docker"],
    url: "https://knowledge.samueloziegbe.com",
    repoUrl: "https://github.com/sammyyOzz/enterprise-knowledge-app",
    large: true,
    videos: [],
    images: [enterpriseKnowledgeEval, enterpriseKnowledgeIngestion],
  },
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
    repoUrl: "https://github.com/sammyyOzz/chess-ai-tutor",
    articleUrl:
      "https://dev.to/sammyyozz/i-built-an-ai-chess-tutor-inspired-by-wizards-chess-heres-how-it-works-5gbd",
    videos: [],
    large: true,
    images: [chessTutorHero, chessTutorVoiceMode],
  },
  {
    name: "OneDoc AI",
    kind: "AI design & presentation platform",
    description:
      "Create presentations from scratch, from templates, or from a single prompt, then refine them conversationally and record yourself presenting.",
    highlights: [
      "Streaming generation: 200% faster perceived speed",
      "Conversational editing with OpenAI + LangChain",
      "Text-to-speech audiobook export via ElevenLabs",
    ],
    tech: ["OpenAI", "LangChain", "LangSmith", "React", "TypeScript", "Azure"],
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

/** A side project still being explored; shown as a small "on the workbench" note. */
export const nowBuilding = {
  name: "GamePilot",
  subtitle: "Development Intelligence",
  description:
    "An AI assistant that understands an entire Unity game: its architecture, its dependencies and its development history. A Unity Editor package and a local agent parse the code with Roslyn into a project graph the assistant can search and reason over. Early days, and I'm happy to talk about it.",
  tech: ["Next.js", "FastAPI", "C#", "Roslyn", "PostgreSQL", "pgvector", "LangGraph", "WebSockets"],
};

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
