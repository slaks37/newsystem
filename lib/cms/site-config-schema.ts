import { z } from "zod";
import {
  DEFAULT_LANGUAGE_SETTINGS,
  type LanguageSettings,
  type Locale,
  type LocalizedText,
} from "@/lib/i18n/locale";

export const WEBSITE_CONFIG_KEY = "website_config";

export interface BrandingConfig {
  siteName: string;
  logoUrl: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  showBrandText: boolean;
  faviconUrl: string;
}

export interface FloatingBadgeConfig {
  id: string;
  label: string;
  imageUrl: string;
}

export interface HeroVisualConfig {
  mode: "3d-robot" | "custom-image";
  robotImageUrl: string;
  robotAlt: string;
  robotVariant: number;
  showOrbitRings: boolean;
  showFloatingBadges: boolean;
  floatingBadges: FloatingBadgeConfig[];
}

export interface NavItemConfig {
  id: string;
  href: string;
  label: LocalizedText;
  visible: boolean;
  external?: boolean;
}

export interface NavigationConfig {
  items: NavItemConfig[];
  showSavedLink: boolean;
  savedLabel: LocalizedText;
  ctaVisible: boolean;
  ctaHref: string;
  ctaLabel: LocalizedText;
  mobileExtraLink: {
    visible: boolean;
    href: string;
    label: LocalizedText;
  };
}

export interface FooterLinkConfig {
  id: string;
  href: string;
  label: LocalizedText;
  external?: boolean;
}

export interface FooterColumnConfig {
  id: string;
  title: LocalizedText;
  links: FooterLinkConfig[];
}

export interface FooterConfig {
  tagline: LocalizedText;
  showContactInfo: boolean;
  contactEmail: string;
  contactPhone: string;
  whatsappUrl: string;
  columns: FooterColumnConfig[];
  copyright: LocalizedText;
  legalLinks: FooterLinkConfig[];
}

export interface PageSeoConfig {
  path: string;
  label: string;
  title: LocalizedText;
  description: LocalizedText;
  keywords: LocalizedText;
  ogTitle?: LocalizedText;
  ogDescription?: LocalizedText;
  ogImage: string;
  canonical?: string;
  noIndex?: boolean;
}

export const DEFAULT_EN_COPY = {
  question0: "How do these agents ask follow-up questions?",
  answer0:
    "NewSystem guides you through a short interview. Your answers determine which questions come next. Paste the resulting instructions into your AI app to continue the conversation, check assumptions and revise the draft.",
  question1: "Which AI apps can I use?",
  answer1:
    "Paste the text into a chat in ChatGPT, Claude, Gemini, Perplexity or another assistant that accepts text. Results and available tools depend on your app and plan.",
  question2: "Is the toolkit free?",
  answer2:
    "You can browse, customize, copy and download these templates without an account. Your AI provider may charge for its own services.",
  question3: "Can these agents run on a schedule?",
  answer3:
    "NewSystem prepares the instructions. They run when you submit them in your AI app. Scheduling, file access and external actions require separate setup and permissions in that app.",
  homeTitle: "AI Agents Toolkit for Two-Way Conversations | NewSystem",
  homeDescription:
    "Explore conversational AI agents for HR, operations, marketing and solo founders. Answer a few questions and continue in ChatGPT, Claude or Gemini.",
  explore: "Explore AI agents",
  how: "How it works",
  perk1: "Free to use",
  perk2: "No sign-up required",
  featuredTitle: "Featured AI agents",
  all: "View all agents",
  faqTitle: "Common questions",
  find: "Find an agent",
  tryAgent: "Try this agent",
  demoQ: "Would you like an action list or a recap of the decisions?",
  demoA: "An action list for the team.",
  step00: "Pick a job",
  step01:
    "Choose an agent for the work in front of you, like turning meeting notes into a follow-up.",
  step10: "Answer one question at a time",
  step11:
    "Tell the agent what you need. Your priorities shape the next question. You can always go back and refine an answer.",
  step20: "Run it in your AI app",
  step21:
    "Paste the agent into your chat. It checks what’s missing, confirms the plan with you and asks how to improve the result.",
  demoFollow:
    "Jo owns the menu update. Who should confirm printing costs, or should I leave that open?",
  searchTitle: "Ask the catalog",
  searchIntro:
    "Search agents, professions and articles in English or Indonesian. Ask for a task, a job title or a count.",
  opcIntro: "You set the goal and approve the work.",
  jobIntro:
    "Each guide pairs your role with questions about the work you do. Try an English job title or an Indonesian keyword.",
  catalogIntro:
    "Choose a task, answer a few questions and take your personalized agent into your AI chat.",
  headline: "Your AI team,",
  accent: "ready to work.",
  intro:
    "Choose an agent for your task. Answer a few questions, then continue the conversation in ChatGPT, Claude, or Gemini.",
  library: "AI Agent Library",
  opc: "One founder, eight divisions",
  jobs: "AI agents by profession",
  blog: "Panduan AI dan Operasional Bisnis",
  blogIntro:
    "Coba satu cara kerja baru. Lihat contoh percakapan, jalankan agennya, lalu bawa hasilnya ke aplikasi AI pilihanmu.",
};

export type PageCopyFields = typeof DEFAULT_EN_COPY;

export const PAGE_COPY_LABELS: Record<string, string> = {
  question0: "FAQ · Pertanyaan 1",
  answer0: "FAQ · Jawaban 1",
  question1: "FAQ · Pertanyaan 2",
  answer1: "FAQ · Jawaban 2",
  question2: "FAQ · Pertanyaan 3",
  answer2: "FAQ · Jawaban 3",
  question3: "FAQ · Pertanyaan 4",
  answer3: "FAQ · Jawaban 4",
  homeTitle: "SEO · Judul beranda",
  homeDescription: "SEO · Deskripsi beranda",
  explore: "Tombol utama",
  how: "Panduan",
  perk1: "Manfaat 1",
  perk2: "Manfaat 2",
  featuredTitle: "Judul unggulan",
  all: "Tautan katalog",
  faqTitle: "Judul FAQ",
  find: "Tautan FAQ",
  tryAgent: "Tombol contoh",
  demoQ: "Contoh · Pertanyaan",
  demoA: "Contoh · Jawaban",
  step00: "Langkah 1 · Judul",
  step01: "Langkah 1 · Isi",
  step10: "Langkah 2 · Judul",
  step11: "Langkah 2 · Isi",
  step20: "Langkah 3 · Judul",
  step21: "Langkah 3 · Isi",
  demoFollow: "Contoh · Tindak lanjut",
  searchTitle: "Pencarian · Judul",
  searchIntro: "Pencarian · Pengantar",
  opcIntro: "OPC · Pengantar",
  jobIntro: "Profesi · Pengantar",
  catalogIntro: "Katalog · Pengantar",
  headline: "Judul beranda",
  accent: "Aksen judul",
  intro: "Pengantar beranda",
  library: "Katalog",
  opc: "OPC",
  jobs: "Profesi",
  blog: "Blog",
  blogIntro: "Pengantar blog",
};

export interface WebsiteConfig {
  branding: BrandingConfig;
  heroVisual: HeroVisualConfig;
  language: LanguageSettings;
  navigation: NavigationConfig;
  footer: FooterConfig;
  copy: {
    en: PageCopyFields;
    id: PageCopyFields;
  };
  seoPages: Record<string, PageSeoConfig>;
}

export const DEFAULT_ID_COPY: PageCopyFields = {
  headline: "Tim AI Anda,",
  accent: "siap bekerja.",
  intro:
    "Pilih agen sesuai tugas Anda. Jawab beberapa pertanyaan singkat, lalu lanjutkan percakapan di ChatGPT, Claude, atau Gemini.",
  explore: "Jelajahi agen AI",
  how: "Cara kerjanya",
  perk1: "Gratis digunakan",
  perk2: "Tanpa perlu daftar",
  featuredTitle: "Agen AI unggulan",
  all: "Lihat semua agen",
  faqTitle: "Pertanyaan umum",
  find: "Temukan agen",
  tryAgent: "Coba agen ini",
  demoQ: "Apakah Anda ingin daftar tindakan atau ringkasan keputusan rapat?",
  demoA: "Daftar tindakan untuk tim.",
  demoFollow:
    "Jo menangani pembaruan menu. Siapa yang perlu mengonfirmasi biaya cetak, atau sebaiknya dibiarkan terbuka dulu?",
  step00: "Pilih pekerjaan",
  step01:
    "Pilih agen untuk pekerjaan di depan Anda, seperti mengubah catatan rapat menjadi tindak lanjut.",
  step10: "Jawab satu pertanyaan dalam satu waktu",
  step11:
    "Sampaikan apa yang Anda butuhkan. Prioritas Anda menentukan pertanyaan berikutnya, dan Anda bisa mengubah jawaban kapan saja.",
  step20: "Jalankan di aplikasi AI Anda",
  step21:
    "Tempel instruksi agen ke obrolan AI Anda. Agen akan memeriksa detail yang kurang, menyepakati rencana, lalu membantu menyempurnakan hasil.",
  question0: "Bagaimana agen ini mengajukan pertanyaan lanjutan?",
  answer0:
    "NewSystem memandu Anda lewat wawancara singkat. Jawaban Anda menentukan pertanyaan berikutnya. Tempel instruksi hasilnya ke aplikasi AI pilihan untuk melanjutkan percakapan dan merevisi draf.",
  question1: "Aplikasi AI apa saja yang bisa digunakan?",
  answer1:
    "Tempel teks instruksi ke ChatGPT, Claude, Gemini, Perplexity, atau asisten AI lain yang menerima teks. Hasil dan fitur mengikuti aplikasi serta paket yang Anda pakai.",
  question2: "Apakah toolkit ini gratis?",
  answer2:
    "Anda dapat menelusuri, menyesuaikan, menyalin, dan mengunduh template tanpa membuat akun. Penyedia aplikasi AI Anda mungkin menerapkan tarif layanannya sendiri.",
  question3: "Apakah agen ini bisa berjalan otomatis terjadwal?",
  answer3:
    "NewSystem menyiapkan instruksinya. Agen berjalan saat Anda mengirimkannya ke aplikasi AI Anda. Penjadwalan, akses file, dan aksi eksternal memerlukan pengaturan izin di aplikasi tersebut.",
  homeTitle: "Toolkit Agen AI untuk Percakapan Dua Arah | NewSystem",
  homeDescription:
    "Jelajahi agen AI percakapan untuk HR, operasional, pemasaran, dan pendiri solo. Jawab beberapa pertanyaan lalu lanjutkan di ChatGPT, Claude, atau Gemini.",
  library: "Pustaka Agen AI",
  catalogIntro:
    "Pilih tugas, jawab beberapa pertanyaan, dan bawa agen yang sudah dipersonalisasi ke obrolan AI Anda.",
  opc: "Satu pendiri, delapan divisi",
  opcIntro: "Anda menetapkan tujuan dan menyetujui hasilnya.",
  jobs: "Agen AI berdasarkan profesi",
  jobIntro:
    "Setiap panduan memasangkan peran Anda dengan pertanyaan seputar pekerjaan harian. Coba cari dengan nama jabatan bahasa Indonesia atau Inggris.",
  searchTitle: "Tanya katalog",
  searchIntro:
    "Cari agen, profesi, dan artikel dalam bahasa Indonesia atau Inggris. Tanyakan jenis tugas, nama profesi, atau jumlah agen.",
  blog: "Panduan AI dan Operasional Bisnis",
  blogIntro:
    "Coba satu cara kerja baru. Lihat contoh percakapan, jalankan agennya, lalu bawa hasilnya ke aplikasi AI pilihanmu.",
};

export const DEFAULT_SEO_PAGES: Record<string, PageSeoConfig> = {
  "/": {
    path: "/",
    label: "Beranda (Home)",
    title: {
      en: "AI Agents Toolkit for Two-Way Conversations | NewSystem",
      id: "Toolkit Agen AI untuk Percakapan Dua Arah | NewSystem",
    },
    description: {
      en: "Explore conversational AI agents for HR, operations, marketing and solo founders. Answer a few questions and continue in ChatGPT, Claude or Gemini.",
      id: "Jelajahi agen AI percakapan untuk HR, operasional, pemasaran, dan pendiri solo. Jawab beberapa pertanyaan lalu lanjutkan di ChatGPT, Claude, atau Gemini.",
    },
    keywords: {
      en: "AI agents, conversational AI toolkit, ChatGPT prompts, Claude agents, Gemini workflows, NewSystem",
      id: "agen AI, toolkit AI Indonesia, prompt bisnis, ChatGPT, Claude, Gemini, NewSystem",
    },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/ai-agents-toolkit": {
    path: "/ai-agents-toolkit",
    label: "Pustaka Agen AI (/ai-agents-toolkit)",
    title: {
      en: "AI Agent Library | Interactive Agents for Work",
      id: "Pustaka Agen AI | Agen Interaktif untuk Pekerjaan",
    },
    description: {
      en: "Explore AI agent templates for HR, operations, finance, product development, marketing and sales. See examples, then copy or download instructions.",
      id: "Jelajahi template agen AI untuk HR, operasional, keuangan, produk, pemasaran, dan penjualan. Lihat contoh lalu salin atau unduh instruksinya.",
    },
    keywords: {
      en: "AI agent library, HR AI agents, operations AI, marketing AI templates",
      id: "pustaka agen AI, template agen AI, agen HR, agen operasional",
    },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/jobs": {
    path: "/jobs",
    label: "Agen per Profesi (/jobs)",
    title: {
      en: "AI Agents by Profession | 1,016 Occupations",
      id: "Agen AI Berdasarkan Profesi | 1.016 Pekerjaan",
    },
    description: {
      en: "Find an interactive AI assistant by occupation, job title or code. Explore HR, operations, education, technology, logistics and more across 23 job families.",
      id: "Temukan asisten AI interaktif berdasarkan profesi, jabatan, atau bidang kerja. Jelajahi HR, operasional, pendidikan, teknologi, dan logistik.",
    },
    keywords: {
      en: "AI assistant by profession, job AI prompts, HR, logistics, education AI",
      id: "asisten AI profesi, agen AI pekerjaan, HR, admin gudang, guru, kasir",
    },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/jobs/custom": {
    path: "/jobs/custom",
    label: "Buat Agen Profesi Kustom (/jobs/custom)",
    title: {
      en: "Build a Custom Role AI Agent | NewSystem",
      id: "Buat Agen AI Peran Kustom | NewSystem",
    },
    description: {
      en: "Design a personalized conversational AI agent tailored to your unique job title, responsibilities, and workflow.",
      id: "Rancang agen AI percakapan khusus yang disesuaikan dengan jabatan, tanggung jawab, dan alur kerja Anda.",
    },
    keywords: {
      en: "custom AI agent, role assistant generator, workflow AI",
      id: "buat agen AI kustom, asisten kerja AI, workflow AI",
    },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/opc": {
    path: "/opc",
    label: "Skill OPC (/opc)",
    title: {
      en: "30 AI Skills for a One-Person Company",
      id: "30 Skill AI untuk Perusahaan Satu Orang (OPC)",
    },
    description: {
      en: "Build a solo founder's AI team with 30 interactive skills in strategy, market research, product, marketing, content, sales, operations and finance.",
      id: "Bangun tim AI untuk pendiri solo dengan 30 skill interaktif di strategi, riset pasar, produk, pemasaran, konten, penjualan, operasional, dan keuangan.",
    },
    keywords: {
      en: "one person company AI, solo founder AI team, OPC skills",
      id: "perusahaan satu orang, solo founder AI, skill OPC",
    },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/search": {
    path: "/search",
    label: "Pencarian Katalog (/search)",
    title: {
      en: "Search AI agents, professions and articles",
      id: "Cari agen AI, profesi, dan artikel",
    },
    description: {
      en: "Search the NewSystem catalog with a question in English or Indonesian. Find an agent, compare skill counts and explore articles.",
      id: "Cari katalog NewSystem dengan pertanyaan dalam bahasa Indonesia atau Inggris. Temukan agen, bandingkan skill, dan jelajahi artikel.",
    },
    keywords: {
      en: "search AI agents, text to sql catalog, find AI assistant",
      id: "cari agen AI, pencarian katalog AI, asisten kerja",
    },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/blog": {
    path: "/blog",
    label: "Blog & Panduan (/blog)",
    title: {
      en: "AI & Business Operations Guides",
      id: "Panduan AI dan Operasional Bisnis",
    },
    description: {
      en: "Practical guides on using AI agents for HR, operations, solo founders, and everyday business workflows.",
      id: "Panduan menggunakan agen AI untuk HR, operasional, bisnis solo, dan pekerjaan sehari-hari. Coba langsung lalu bawa hasilnya ke aplikasi AI pilihanmu.",
    },
    keywords: {
      en: "AI guides, business operations blog, AI workflows",
      id: "panduan AI, blog operasional bisnis, otomasi kerja",
    },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/about": {
    path: "/about",
    label: "Tentang NewSystem (/about)",
    title: {
      en: "About NewSystem",
      id: "Tentang NewSystem",
    },
    description: {
      en: "Learn how NewSystem designs conversational AI agents and workflow tools to help people use AI for everyday work.",
      id: "Pelajari bagaimana NewSystem merancang agen AI percakapan dan alat kerja untuk membantu Anda memakai AI secara praktis.",
    },
    keywords: {
      en: "about NewSystem, AI system generator, conversational AI team",
      id: "tentang NewSystem, pembuat sistem bisnis AI, agen AI",
    },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/contact": {
    path: "/contact",
    label: "Kontak (/contact)",
    title: {
      en: "Contact NewSystem",
      id: "Hubungi NewSystem",
    },
    description: {
      en: "Get in touch with the NewSystem team for partnerships, consultations, or custom business system blueprints.",
      id: "Hubungi tim NewSystem untuk konsultasi, kemitraan, atau perancangan blueprint sistem bisnis khusus.",
    },
    keywords: {
      en: "contact NewSystem, AI consultation, business system partner",
      id: "kontak NewSystem, konsultasi AI, kemitraan sistem bisnis",
    },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/platforms": {
    path: "/platforms",
    label: "Platform AI (/platforms)",
    title: {
      en: "Compatible AI Platforms | NewSystem",
      id: "Platform AI yang Didukung | NewSystem",
    },
    description: {
      en: "Use NewSystem blueprints and agents with ChatGPT, Claude, Gemini, Google AI Studio, Cursor, and other AI platforms.",
      id: "Gunakan blueprint dan agen NewSystem di ChatGPT, Claude, Gemini, Google AI Studio, Cursor, dan platform AI lainnya.",
    },
    keywords: {
      en: "ChatGPT, Claude, Gemini, Google AI Studio, Cursor",
      id: "platform AI, ChatGPT, Claude, Gemini, Google AI Studio",
    },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/modules": {
    path: "/modules",
    label: "Modul Bisnis (/modules)",
    title: {
      en: "Integrated Business Modules | NewSystem",
      id: "Modul Bisnis Terintegrasi | NewSystem",
    },
    description: {
      en: "Reference modules covering ERP, production, inventory, quality, purchasing, HR, and finance.",
      id: "Modul referensi mencakup ERP, produksi, inventori, kualitas, pembelian, HR, dan keuangan.",
    },
    keywords: {
      en: "business modules, ERP, manufacturing, inventory, finance",
      id: "modul bisnis, ERP, produksi, inventori, keuangan",
    },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/solutions": {
    path: "/solutions",
    label: "Solusi Industri (/solutions)",
    title: {
      en: "Industry Solutions | NewSystem",
      id: "Solusi Industri | NewSystem",
    },
    description: {
      en: "Explore tailored operational blueprints for manufacturing, F&B, retail, logistics, and service businesses.",
      id: "Jelajahi blueprint operasional untuk manufaktur, F&B, ritel, logistik, dan bisnis jasa.",
    },
    keywords: {
      en: "industry solutions, manufacturing ERP, F&B operations",
      id: "solusi industri, manufaktur, F&B, operasional pabrik",
    },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/saved": {
    path: "/saved",
    label: "Agen Tersimpan (/saved)",
    title: {
      en: "Saved AI agents",
      id: "Agen AI Tersimpan",
    },
    description: {
      en: "Access the AI agents you bookmarked in this browser.",
      id: "Akses daftar agen AI yang telah Anda simpan di peramban ini.",
    },
    keywords: { en: "saved agents, bookmarks", id: "agen tersimpan, bookmark" },
    ogImage: "/team/share.jpg",
    noIndex: true,
  },
  "/privacy": {
    path: "/privacy",
    label: "Kebijakan Privasi (/privacy)",
    title: {
      en: "Privacy Policy | NewSystem",
      id: "Kebijakan Privasi | NewSystem",
    },
    description: {
      en: "How NewSystem handles data privacy, cookies, and security.",
      id: "Bagaimana NewSystem mengelola privasi data, cookie, dan keamanan pengguna.",
    },
    keywords: { en: "privacy policy, NewSystem", id: "kebijakan privasi, NewSystem" },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
  "/terms": {
    path: "/terms",
    label: "Syarat & Ketentuan (/terms)",
    title: {
      en: "Terms of Service | NewSystem",
      id: "Syarat & Ketentuan | NewSystem",
    },
    description: {
      en: "Terms of service for using NewSystem AI agents and blueprint generators.",
      id: "Syarat dan ketentuan penggunaan agen AI dan generator blueprint NewSystem.",
    },
    keywords: { en: "terms of service, NewSystem", id: "syarat ketentuan, NewSystem" },
    ogImage: "/team/share.jpg",
    noIndex: false,
  },
};

export const DEFAULT_WEBSITE_CONFIG: WebsiteConfig = {
  branding: {
    siteName: "NewSystem",
    logoUrl: "/brand/logo-mark.svg",
    logoAlt: "NewSystem",
    logoWidth: 45,
    logoHeight: 45,
    showBrandText: true,
    faviconUrl: "/brand/app-icon.png",
  },
  heroVisual: {
    mode: "3d-robot",
    robotImageUrl: "/team/0.webp",
    robotAlt: "NewSystem AI Robot Assistant",
    robotVariant: 0,
    showOrbitRings: true,
    showFloatingBadges: true,
    floatingBadges: [
      { id: "openai", label: "ChatGPT / OpenAI", imageUrl: "/team/openai.svg" },
      { id: "claude", label: "Claude", imageUrl: "/team/claude-color.svg" },
      { id: "gemini", label: "Gemini", imageUrl: "/team/gemini-color.svg" },
      { id: "perplexity", label: "Perplexity", imageUrl: "/team/perplexity-color.svg" },
    ],
  },
  language: { ...DEFAULT_LANGUAGE_SETTINGS },
  navigation: {
    items: [
      {
        id: "nav-library",
        href: "/ai-agents-toolkit",
        label: { en: "Agent Library", id: "Pustaka Agen" },
        visible: true,
      },
      {
        id: "nav-jobs",
        href: "/jobs",
        label: { en: "By profession", id: "Per Profesi" },
        visible: true,
      },
      {
        id: "nav-opc",
        href: "/opc",
        label: { en: "OPC skills", id: "Skill OPC" },
        visible: true,
      },
      {
        id: "nav-search",
        href: "/search",
        label: { en: "Search", id: "Pencarian" },
        visible: true,
      },
      {
        id: "nav-blog",
        href: "/blog",
        label: { en: "Blog", id: "Blog" },
        visible: true,
      },
    ],
    showSavedLink: true,
    savedLabel: { en: "Saved", id: "Tersimpan" },
    ctaVisible: true,
    ctaHref: "/ai-agents-toolkit",
    ctaLabel: { en: "Get started", id: "Mulai sekarang" },
    mobileExtraLink: {
      visible: true,
      href: "/jobs/custom",
      label: { en: "Custom agent", id: "Agen kustom" },
    },
  },
  footer: {
    tagline: {
      en: "Practical AI tools for everyday work.",
      id: "Perangkat AI praktis untuk pekerjaan sehari-hari.",
    },
    showContactInfo: false,
    contactEmail: "stefen@newsystem.space",
    contactPhone: "+62 822-9675-6759",
    whatsappUrl: "https://wa.me/6282296756759",
    columns: [
      {
        id: "col-toolkit",
        title: { en: "Toolkit", id: "Toolkit" },
        links: [
          { id: "ft-1", href: "/ai-agents-toolkit", label: { en: "Agent Library", id: "Pustaka Agen" } },
          { id: "ft-2", href: "/jobs", label: { en: "By profession", id: "Per Profesi" } },
          { id: "ft-3", href: "/opc", label: { en: "OPC skills", id: "Skill OPC" } },
          { id: "ft-4", href: "/search", label: { en: "Search", id: "Pencarian" } },
          { id: "ft-5", href: "/blog", label: { en: "Blog", id: "Blog" } },
        ],
      },
      {
        id: "col-resources",
        title: { en: "Resources", id: "Sumber Daya" },
        links: [
          { id: "fr-1", href: "/search", label: { en: "Search the catalog", id: "Cari di katalog" } },
          { id: "fr-2", href: "/platforms", label: { en: "AI platforms", id: "Platform AI" } },
          { id: "fr-3", href: "/guides/google-ai-studio", label: { en: "AI Studio guide", id: "Panduan AI Studio" } },
          { id: "fr-4", href: "/modules", label: { en: "Business modules", id: "Modul bisnis" } },
        ],
      },
      {
        id: "col-company",
        title: { en: "NewSystem", id: "NewSystem" },
        links: [
          { id: "fc-1", href: "/about", label: { en: "About", id: "Tentang" } },
          { id: "fc-2", href: "/contact", label: { en: "Contact", id: "Kontak" } },
          { id: "fc-3", href: "/jobs/custom", label: { en: "Custom agent", id: "Agen kustom" } },
          { id: "fc-4", href: "/saved", label: { en: "Saved agents", id: "Agen tersimpan" } },
        ],
      },
    ],
    copyright: {
      en: "© NewSystem",
      id: "© NewSystem",
    },
    legalLinks: [
      { id: "fl-privacy", href: "/privacy", label: { en: "Privacy", id: "Privasi" } },
      { id: "fl-terms", href: "/terms", label: { en: "Terms", id: "Ketentuan" } },
    ],
  },
  copy: {
    en: { ...DEFAULT_EN_COPY },
    id: { ...DEFAULT_ID_COPY },
  },
  seoPages: { ...DEFAULT_SEO_PAGES },
};

const localizedTextSchema = z.object({
  en: z.string().max(1200),
  id: z.string().max(1200),
});

const safeAssetUrl = z
  .string()
  .trim()
  .max(1000)
  .refine(
    (v) =>
      v === "" ||
      v.startsWith("/") ||
      v.startsWith("https://") ||
      v.startsWith("http://"),
    "URL harus dimulai dengan /, https://, atau http://",
  );

const safeHref = z
  .string()
  .trim()
  .min(1)
  .max(500)
  .refine(
    (v) =>
      v.startsWith("/") ||
      v.startsWith("#") ||
      v.startsWith("https://") ||
      v.startsWith("http://") ||
      v.startsWith("mailto:") ||
      v.startsWith("tel:"),
    "Tautan tidak valid",
  );

export const websiteConfigSchema = z.object({
  branding: z.object({
    siteName: z.string().trim().min(1).max(120),
    logoUrl: safeAssetUrl,
    logoAlt: z.string().trim().max(200),
    logoWidth: z.number().int().min(16).max(320),
    logoHeight: z.number().int().min(16).max(160),
    showBrandText: z.boolean(),
    faviconUrl: safeAssetUrl,
  }),
  heroVisual: z.object({
    mode: z.enum(["3d-robot", "custom-image"]),
    robotImageUrl: safeAssetUrl,
    robotAlt: z.string().trim().max(200),
    robotVariant: z.number().int().min(0).max(6),
    showOrbitRings: z.boolean(),
    showFloatingBadges: z.boolean(),
    floatingBadges: z
      .array(
        z.object({
          id: z.string().trim().min(1).max(60),
          label: z.string().trim().max(80),
          imageUrl: safeAssetUrl,
        }),
      )
      .max(6),
  }),
  language: z.object({
    autoDetectByIp: z.boolean(),
    indonesiaLocale: z.enum(["id", "en"]),
    internationalLocale: z.enum(["id", "en"]),
    fallbackLocale: z.enum(["id", "en"]),
    showLanguageSwitcher: z.boolean(),
    enabledLocales: z.array(z.enum(["id", "en"])).min(1),
  }),
  navigation: z.object({
    items: z
      .array(
        z.object({
          id: z.string().trim().min(1).max(60),
          href: safeHref,
          label: localizedTextSchema,
          visible: z.boolean(),
          external: z.boolean().optional(),
        }),
      )
      .max(12),
    showSavedLink: z.boolean(),
    savedLabel: localizedTextSchema,
    ctaVisible: z.boolean(),
    ctaHref: safeHref,
    ctaLabel: localizedTextSchema,
    mobileExtraLink: z.object({
      visible: z.boolean(),
      href: safeHref,
      label: localizedTextSchema,
    }),
  }),
  footer: z.object({
    tagline: localizedTextSchema,
    showContactInfo: z.boolean(),
    contactEmail: z.string().trim().max(200),
    contactPhone: z.string().trim().max(80),
    whatsappUrl: z.string().trim().max(400),
    columns: z
      .array(
        z.object({
          id: z.string().trim().min(1).max(60),
          title: localizedTextSchema,
          links: z
            .array(
              z.object({
                id: z.string().trim().min(1).max(60),
                href: safeHref,
                label: localizedTextSchema,
                external: z.boolean().optional(),
              }),
            )
            .max(15),
        }),
      )
      .max(6),
    copyright: localizedTextSchema,
    legalLinks: z
      .array(
        z.object({
          id: z.string().trim().min(1).max(60),
          href: safeHref,
          label: localizedTextSchema,
          external: z.boolean().optional(),
        }),
      )
      .max(8),
  }),
  copy: z.object({
    en: z.record(z.string(), z.string().max(1000)),
    id: z.record(z.string(), z.string().max(1000)),
  }),
  seoPages: z.record(
    z.string(),
    z.object({
      path: z.string().trim().min(1).max(200),
      label: z.string().trim().min(1).max(150),
      title: localizedTextSchema,
      description: localizedTextSchema,
      keywords: localizedTextSchema,
      ogTitle: localizedTextSchema.optional(),
      ogDescription: localizedTextSchema.optional(),
      ogImage: safeAssetUrl,
      canonical: z.string().trim().max(400).optional(),
      noIndex: z.boolean().optional(),
    }),
  ),
});

export function mergeWebsiteConfig(
  raw: Partial<WebsiteConfig> | null | undefined,
  legacyEnCopy?: Partial<PageCopyFields> | null,
): WebsiteConfig {
  const base = DEFAULT_WEBSITE_CONFIG;
  const incoming = raw ?? {};

  const mergedSeo: Record<string, PageSeoConfig> = {};
  for (const [key, def] of Object.entries(base.seoPages)) {
    const over = incoming.seoPages?.[key];
    mergedSeo[key] = over
      ? {
          ...def,
          ...over,
          title: { ...def.title, ...over.title },
          description: { ...def.description, ...over.description },
          keywords: { ...def.keywords, ...over.keywords },
        }
      : { ...def };
  }
  if (incoming.seoPages) {
    for (const [key, over] of Object.entries(incoming.seoPages)) {
      if (!mergedSeo[key] && over) {
        mergedSeo[key] = over;
      }
    }
  }

  return {
    branding: {
      ...base.branding,
      ...(incoming.branding ?? {}),
    },
    heroVisual: {
      ...base.heroVisual,
      ...(incoming.heroVisual ?? {}),
      floatingBadges:
        incoming.heroVisual?.floatingBadges ?? base.heroVisual.floatingBadges,
    },
    language: {
      ...base.language,
      ...(incoming.language ?? {}),
      enabledLocales:
        incoming.language?.enabledLocales?.length
          ? incoming.language.enabledLocales
          : base.language.enabledLocales,
    },
    navigation: {
      ...base.navigation,
      ...(incoming.navigation ?? {}),
      items: incoming.navigation?.items ?? base.navigation.items,
      savedLabel: {
        ...base.navigation.savedLabel,
        ...(incoming.navigation?.savedLabel ?? {}),
      },
      ctaLabel: {
        ...base.navigation.ctaLabel,
        ...(incoming.navigation?.ctaLabel ?? {}),
      },
      mobileExtraLink: {
        ...base.navigation.mobileExtraLink,
        ...(incoming.navigation?.mobileExtraLink ?? {}),
        label: {
          ...base.navigation.mobileExtraLink.label,
          ...(incoming.navigation?.mobileExtraLink?.label ?? {}),
        },
      },
    },
    footer: {
      ...base.footer,
      ...(incoming.footer ?? {}),
      tagline: {
        ...base.footer.tagline,
        ...(incoming.footer?.tagline ?? {}),
      },
      copyright: {
        ...base.footer.copyright,
        ...(incoming.footer?.copyright ?? {}),
      },
      columns: incoming.footer?.columns ?? base.footer.columns,
      legalLinks: incoming.footer?.legalLinks ?? base.footer.legalLinks,
    },
    copy: {
      en: {
        ...base.copy.en,
        ...(legacyEnCopy ?? {}),
        ...(incoming.copy?.en ?? {}),
      },
      id: {
        ...base.copy.id,
        ...(incoming.copy?.id ?? {}),
      },
    },
    seoPages: mergedSeo,
  };
}

export function getLocalizedPageCopy(
  config: WebsiteConfig,
  locale: Locale,
): PageCopyFields {
  return locale === "id" ? config.copy.id : config.copy.en;
}
