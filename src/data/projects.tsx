import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
// Brand chips sourced from thesvg CLI mono SVGs in /public/assets/logos,
// rendered via MaskIcon so each one inherits the dock's currentColor.
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const PROJECT_SKILLS = {
  next: brand("Next.js", "nextdotjs-mono.svg"),
  chakra: brand("Chakra UI", "chakra-ui-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  prisma: brand("Prisma", "prisma-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  mongo: brand("MongoDB", "mongodb-mono.svg"),
  express: brand("Express", "express-mono.svg"),
  reactQuery: brand("React Query", "react-query-mono.svg"),
  shadcn: brand("shadcn/ui", "shadcn-ui-mono.svg"),
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: brand("Tailwind", "tailwind-css-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: brand("Firebase", "firebase-mono.svg"),
  sockerio: brand("Socket.io", "socketdotio-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  vue: brand("Vue.js", "vuedotjs-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  sanity: brand("Sanity", "sanity-mono.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
  motion: brand("Motion", "motion.svg"),
  supabase: brand("Supabase", "supabase-mono.svg"),
  trpc: brand("tRPC", "trpc-mono.svg"),
  drizzle: brand("Drizzle ORM", "drizzle-mono.svg"),
  hono: brand("Hono", "hono-mono.svg"),
  redis: brand("Redis / BullMQ", "redis-mono.svg"),
  cloudflare: brand("Cloudflare", "cloudflare-mono.svg"),
  reactNative: brand("React Native", "react-mono.svg"),
  betterAuth: brand("Better Auth", "better-auth-mono.svg"),
  zustand: {
    title: "Zustand",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Zu</span>,
  },
  partykit: {
    title: "PartyKit",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Pk</span>,
  },
  hocuspocus: {
    title: "Hocuspocus",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Hp</span>,
  },
  reactFlow: brand("React Flow", "xyflow-mono.svg"),
  codemirror: brand("CodeMirror", "codemirror-mono.svg"),
  satori: brand("Satori / sharp", "sharp-mono.svg"),
  turborepo: brand("Turborepo", "turborepo-mono.svg"),
  aiSDK: brand("Vercel AI SDK", "vercel-mono.svg"),
  anthropic: brand("Anthropic Claude", "anthropic-mono.svg"),
  mistral: brand("Mistral AI", "mistral-ai-mono.svg"),
  electron: brand("Electron", "electron-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  astro: brand("Astro", "astro-mono.svg"),
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  ffmpeg: brand("FFmpeg", "ffmpeg-mono.svg"),
  ollama: brand("Ollama", "ollama-mono.svg"),
  nextIntl: {
    title: "next-intl",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">i18n</span>,
  },
  expo: {
    title: "Expo",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Expo</span>,
  },
  django: { title: "Django", bg: "black", fg: "white", icon: <span className="text-xs font-bold">dj</span> },
  go: { title: "Go", bg: "black", fg: "white", icon: <span className="text-xs font-bold">Go</span> },
  java: { title: "Java", bg: "black", fg: "white", icon: <span className="text-xs font-bold">Java</span> },
  flutter: { title: "Flutter", bg: "black", fg: "white", icon: <span className="text-xs font-bold">Fl</span> },
  dart: { title: "Dart", bg: "black", fg: "white", icon: <span className="text-xs font-bold">Dt</span> },
  bloc: { title: "BLoC / Cubit", bg: "black", fg: "white", icon: <span className="text-xs font-bold">BL</span> },
  glsl: { title: "GLSL Shader", bg: "black", fg: "white", icon: <span className="text-xs font-bold">GL</span> },
  ai: { title: "AI / Vector Search", bg: "black", fg: "white", icon: <span className="text-xs font-bold">AI</span> },
  mcp: {
    title: "MCP",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">MCP</span>,
  },
};
export type ProjectDomain =
  | "AI"
  | "Web Applications"
  | "Mobile Applications"
  | "Data & Analytics";

export const PROJECT_FILTERS = [
  "All",
  "AI",
  "Web Applications",
  "Mobile Applications",
  "Data & Analytics",
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export type Project = {
  id: string;
  category: string;
  domains: ProjectDomain[];
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "cris",
    category: "Graduation Project",
    domains: ["Web Applications", "Data & Analytics"],
    title: "Islamic University CRIS",
    src: "/me/projects/cris_showcase.png",
    screenshots: ["cris_showcase.png"],
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.postgres, PROJECT_SKILLS.supabase],
    },
    github: "https://github.com/Abdulqader-Alshihabi/Islamic-University-CRIS",
    live: "https://iu-cris-system.vercel.app/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Islamic University CRIS - Research Intelligence &amp; Big Data Platform (Dec 2026)
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Problem &amp; Scale</TypographyH3>
          <p className="font-mono mb-2">
            Reconciled 7,359 verified publications, 71,567 citations, and 1,375 researcher profiles across Scopus, OpenAlex, and ARCIF - isolating 98 duplicate preprints and resolving an 86% cross-source citation count discrepancy.
          </p>
          <TypographyH3 className="my-4 mt-8">Architecture &amp; Impact</TypographyH3>
          <p className="font-mono mb-2">
            Built with React 19, TypeScript, TanStack Start (SSR), and PL/pgSQL: delivers an Empirical Bayes hierarchical forecast (R-squared = 0.98 across 13 colleges &amp; 29 departments), a bilingual pg_trgm matcher across 49,654 journals, and an immutable 4-stage reward engine governed by 8 PostgreSQL RLS roles.
          </p>
          <SlideShow images={["/me/projects/cris_showcase.png"]} />
        </div>
      );
    },
  },
  {
    id: "asaqefah-analytics",
    category: "Financial & Admin BI",
    domains: ["Web Applications", "Data & Analytics"],
    title: "Asaqefah Clubs Analytics",
    src: "/me/projects/asaqefah_analytics_cover.png",
    screenshots: [
      "asaqefah_analytics_cover.png",
      "asaqefah_analytics_engine.png",
      "asaqefah_analytics_pipeline.png",
    ],
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.react],
      backend: [PROJECT_SKILLS.postgres, PROJECT_SKILLS.supabase],
    },
    github: "https://github.com/Abdulqader-Alshihabi/asaqefah-clubs-analytics",
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Asaqefah Clubs - Financial, Custody &amp; Administrative Analytics Platform
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">From Paper &amp; Scattered Excel to Visual BI</TypographyH3>
          <p className="font-mono mb-2">
            Replaced fragmented paper enrollment forms, ad-hoc financial spreadsheets, paper evaluations, and memory-based attendance with a unified PostgreSQL &amp; Recharts PWA spanning 22 administrative modules, 6 supervisor screens, and 6 real-time executive financial KPIs computed in exact integer halalas.
          </p>
          <TypographyH3 className="my-4 mt-8">Auditable 12-Sheet Reporting &amp; Verified Quality</TypographyH3>
          <p className="font-mono mb-2">
            Features diff-preview Excel ingestion preserving Cash vs. Network splits, Arabic-normalized per-person custody statements, a Break-Even Budget Simulator, 12-sheet ExcelJS executive workbooks with embedded 2x Retina Canvas charts, multi-season RLS isolation, 352 passing Vitest tests, and 65.5% smaller mobile registration payload (LCP 6.0s to 2.2s). All figures shown in visuals are synthetic illustrative demo data; source code remains private.
          </p>
          <SlideShow
            images={[
              "/me/projects/asaqefah_analytics_cover.png",
              "/me/projects/asaqefah_analytics_engine.png",
              "/me/projects/asaqefah_analytics_pipeline.png",
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "iu-mushaf",
    category: "Institutional Mobile App",
    domains: ["Mobile Applications"],
    title: "IU Mushaf (10 Qira'at)",
    src: "/me/projects/iu_mushaf_cover.png",
    screenshots: [
      "iu_mushaf_cover.png",
      "iu_mushaf_riwayat.jpg",
      "iu_mushaf_page.jpg",
      "iu_mushaf_differences.jpg",
      "iu_mushaf_ayah.jpg",
      "iu_mushaf_night.jpg",
    ],
    skills: {
      frontend: [PROJECT_SKILLS.flutter, PROJECT_SKILLS.dart, PROJECT_SKILLS.bloc],
      backend: [],
    },
    github: "https://github.com/Abdulqader-Alshihabi/iu-mushaf-showcase",
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            IU Mushaf - First Institutional Quran App Supporting All 10 Qira&apos;at (20 Riwayat)
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Lineage &amp; Institutional Redesign</TypographyH3>
          <p className="font-mono mb-2">
            Continued from a previous cohort&apos;s graduation project at the Islamic University of Madinah: completely redesigned the UI/UX across phone, iPad two-page spreads, and foldables, and modernized the stack onto Flutter 3.47.9, Dart 3.9, flutter_bloc 9.1, get_it 9.3, just_audio 0.10, and a jcenter-free local flutter_qiblah patch across 198 commits and 145 automated test suites.
          </p>
          <TypographyH3 className="my-4 mt-8">10 Qira&apos;at Typography &amp; Scholarly Engine</TypographyH3>
          <p className="font-mono mb-2">
            First institutional Mushaf application supporting all 10 Canonical Qira&apos;at (7 Riwayat live + 13 staged behind College of Quran approval gates). Renders 604 dedicated King Fahd Complex per-page QCF fonts alongside delta-synthesized Riwayat matching printed Madinah line breaks, color-highlighted inline differences, Al-Shatibiyyah and Al-Durrah proofs, Tafsir, Khatma planner, prayer times, Qibla, and background audio. Source code remains private.
          </p>
          <SlideShow
            images={[
              "/me/projects/iu_mushaf_cover.png",
              "/me/projects/iu_mushaf_ayah.jpg",
              "/me/projects/iu_mushaf_night.jpg",
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "iron-glass",
    category: "Mobile Fitness & GLSL",
    domains: ["Mobile Applications"],
    title: "Iron Glass",
    src: "/me/projects/iron_glass_overview.png",
    screenshots: [
      "iron_glass_overview.png",
      "iron_glass_workout.png",
      "iron_glass_dock.png",
      "iron_glass_stats.png",
    ],
    skills: {
      frontend: [PROJECT_SKILLS.flutter, PROJECT_SKILLS.dart, PROJECT_SKILLS.glsl],
      backend: [PROJECT_SKILLS.sqlite],
    },
    github: "https://github.com/Abdulqader-Alshihabi/iron-glass-showcase",
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Iron Glass - Offline-First Strength Training &amp; Gym Analytics App (Android &amp; iOS)
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Market Differentiation</TypographyH3>
          <p className="font-mono mb-2">
            Eliminates subscription paywalls, cloud lock-in, and cluttered workout tables through 100% local SQLite persistence, 1-2 tap gym floor set logging, an inverted full-screen draining rest timer with native background notifications, rotation-based plans, and a 1,014-exercise bilingual catalog scoring 20/20 first-result hits on colloquial Arabic gym search.
          </p>
          <TypographyH3 className="my-4 mt-8">Shader Craft &amp; Strength Analytics</TypographyH3>
          <p className="font-mono mb-2">
            Engineered with Flutter 3.47, Dart 3.13, a custom GLSL 460 Liquid Glass refracting dock shader (shaders/lens.frag), deterministic 7-state progressive overload suggestions with per-side barbell plate breakdown, 90-day 1RM and plateau analytics, 99.8% timer rebuild reduction (3,400 to 6/sec), 14 automated test suites, and dual Android APK + cloud iOS IPA CI/CD. Source code remains private.
          </p>
          <SlideShow
            images={[
              "/me/projects/iron_glass_overview.png",
              "/me/projects/iron_glass_workout.png",
              "/me/projects/iron_glass_dock.png",
              "/me/projects/iron_glass_stats.png",
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "res-handler",
    category: "AI Search & R&D",
    domains: ["AI", "Web Applications"],
    title: "res-handler",
    src: "/me/projects/res_handler.jpg",
    screenshots: ["res_handler.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.ts],
      backend: [PROJECT_SKILLS.go, PROJECT_SKILLS.postgres, PROJECT_SKILLS.docker, PROJECT_SKILLS.ai],
    },
    github: "https://github.com/Abdulqader-Alshihabi/res-handler",
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Research Commercialization &amp; Semantic Matching Platform
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Problem</TypographyH3>
          <p className="font-mono mb-2">
            University research remained siloed inside institutional archives with no automated pathway to discover interdisciplinary synergies or connect faculties directly with corporate market needs.
          </p>
          <TypographyH3 className="my-4 mt-8">Solution &amp; Architecture</TypographyH3>
          <p className="font-mono mb-2">
            Engineered in Go 1.25.4, Chi, htmx, and PostgreSQL 18.6: implements dual-tier pgvector HNSW retrieval (3,072-dim halfvec + 1,536-dim fallback), Hybrid Reciprocal Rank Fusion over a 400-candidate lexical/dense pool within a 1.5s SLA, a 5-round citation-verified AI assistant, PIN-locked partner portals, and strategic support for 17 specialized institutional Expert Houses.
          </p>
          <SlideShow images={["/me/projects/res_handler.jpg"]} />
        </div>
      );
    },
  },
  {
    id: "saaed",
    category: "Enterprise ERP",
    domains: ["Web Applications", "Data & Analytics"],
    title: "Saaed HR & Payroll ERP",
    src: "/me/projects/saaed_erp.png",
    screenshots: ["saaed_erp.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.ts, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.django, PROJECT_SKILLS.python, PROJECT_SKILLS.postgres, PROJECT_SKILLS.redis],
    },
    github: "https://github.com/Abdulqader-Alshihabi/Sync-ERP-HR",
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Saaed Enterprise HR &amp; Payroll ERP (Proprietary - NDA Protected)
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Enterprise Engineering</TypographyH3>
          <p className="font-mono mb-2">
            Built across 14 modular Django 5 / DRF apps, React 19 Arabic RTL UI, PostgreSQL 16, and Redis 7 serving 30+ employees - replacing manual spreadsheets and accelerating monthly payroll reconciliation by over 4x.
          </p>
          <TypographyH3 className="my-4 mt-8">Security &amp; Statutory Compliance</TypographyH3>
          <p className="font-mono mb-2">
            Enforces Saudi Labor Law GOSI step-ups, Article 84 End-of-Service gratuity, and in-memory Al Rajhi WPS (.xlsm) generation, backed by Fernet AES-128 PII encryption with HMAC-SHA256 blind indexing, 7-role RBAC + org-tree BOLA scoping, and &gt;=80% CI diff-cover gates. Screenshots withheld under corporate NDA.
          </p>
          <SlideShow images={["/me/projects/saaed_erp.png"]} />
        </div>
      );
    },
  },
  {
    id: "shakkel-learn",
    category: "Corporate LMS",
    domains: ["Web Applications"],
    title: "Shakkel LMS Platform",
    src: "/me/projects/shakkel_learn.jpg",
    screenshots: ["shakkel_learn.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.supabase, PROJECT_SKILLS.postgres],
    },
    github: "https://github.com/Abdulqader-Alshihabi/shakkel-learn",
    live: "https://learn.shakkel.store/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Shakkel Learn - Bilingual SSR Corporate Training &amp; CAD LMS
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Architecture &amp; Compliance</TypographyH3>
          <p className="font-mono mb-2">
            Engineered with React 19, TanStack Router, static Arabic RTL / English SSR prerendering, and Supabase PostgreSQL governed by 155+ RLS policies across 7 database roles and 7 Deno Edge Functions.
          </p>
          <TypographyH3 className="my-4 mt-8">Key Capabilities</TypographyH3>
          <p className="font-mono mb-2">
            Integrates an integer-halala Moyasar billing ledger with ZATCA Phase-1 TLV QR invoices, stripped-key locked exam delivery, Three.js 3D STL CAD lesson previews, and Saudi PDPL data export &amp; erasure workflows.
          </p>
          <SlideShow images={["/me/projects/shakkel_learn.jpg"]} />
        </div>
      );
    },
  },
  {
    id: "shakkel-store",
    category: "B2B E-Commerce",
    domains: ["Web Applications"],
    title: "Shakkel Industrial Store",
    src: "/me/projects/shakkel_store.png",
    screenshots: ["shakkel_store.png"],
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.supabase, PROJECT_SKILLS.postgres],
    },
    github: "https://github.com/Abdulqader-Alshihabi/Industrial_Shakkel",
    live: "https://shakkel.store/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Shakkel Industrial &amp; Packaging B2B Procurement Storefront
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Transactional B2B Workflows</TypographyH3>
          <p className="font-mono mb-2">
            Automated bilingual Arabic/English bulk packaging RFQ procurement across 17 PostgreSQL tables and 64 Saudi cities, cutting manual quotation turnaround time by over 70%.
          </p>
          <TypographyH3 className="my-4 mt-8">Inventory Locks &amp; Live Sync</TypographyH3>
          <p className="font-mono mb-2">
            Enforces atomic SECURITY DEFINER quote RPCs and FOR UPDATE row-locked inventory triggers across a 7-state RFQ funnel, paired with Realtime WebSocket admin alerts and a dynamic Edge XML sitemap indexing up to 5,000 SKUs.
          </p>
          <SlideShow images={["/me/projects/shakkel_store.png"]} />
        </div>
      );
    },
  },
  {
    id: "sitesight",
    category: "Edge AI & Vision",
    domains: ["AI"],
    title: "SiteSight - PPE Safety AI",
    src: "/me/projects/sitesight_ui.png",
    screenshots: ["sitesight_ui.png", "sitesight_showcase.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.ai],
    },
    github: "https://github.com/Abdulqader-Alshihabi/SiteSight-Safety-Vision",
    live: "https://abdulqader-alshihabi.github.io/SiteSight-Safety-Vision/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            SiteSight - Zero-Cloud Edge PPE Construction Safety Vision
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Model &amp; Evaluation</TypographyH3>
          <p className="font-mono mb-2">
            Trained a 101-layer fused YOLO11n detector (2.60M parameters, 10.18 MiB ONNX) across 17 construction PPE and heavy-machinery classes, achieving 0.873 held-out test box precision, 0.465 mAP@0.50, and 4.7 ms A100 inference latency.
          </p>
          <TypographyH3 className="my-4 mt-8">Browser WASM Runtime</TypographyH3>
          <p className="font-mono mb-2">
            Runs in-browser ONNX Runtime Web WASM inference across 8,400 candidate predictions per 640x640 frame with critical violation alerts (no-hardhat, no-mask, no-safety vest) and downloadable JSON compliance reports.
          </p>
          <SlideShow images={["/me/projects/sitesight_ui.png", "/me/projects/sitesight_showcase.png"]} />
        </div>
      );
    },
  },
  {
    id: "faster-rcnn",
    category: "Deep Learning",
    domains: ["AI"],
    title: "Faster R-CNN Detection",
    src: "/me/projects/faster_rcnn_diagram.png",
    screenshots: ["faster_rcnn_diagram.png", "faster_rcnn_showcase.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.ai],
    },
    github: "https://github.com/Abdulqader-Alshihabi/Faster-RCNN-Object-Detection",
    live: "https://abdulqader-alshihabi.github.io/Faster-RCNN-Object-Detection/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Faster R-CNN ResNet-50 FPN Pipeline &amp; Chunked ONNX Runtime
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Benchmark Performance</TypographyH3>
          <p className="font-mono mb-2">
            Fine-tuned Faster R-CNN ResNet-50 FPN (41.40M total / 107,625 trainable head parameters) across 21 PASCAL VOC 2007 label indices, achieving 81.75% held-out Test mAP@0.50 across 4,952 images at 24.45 ms median A100 latency.
          </p>
          <TypographyH3 className="my-4 mt-8">Static Shard &amp; API Engineering</TypographyH3>
          <p className="font-mono mb-2">
            Sharded the 158.39 MiB ONNX model into three SHA-256 verified 60 MiB binary parts for static Web Worker assembly alongside a hardened FastAPI /predict microservice restoring FrozenBatchNorm2d epsilon parameters.
          </p>
          <SlideShow images={["/me/projects/faster_rcnn_diagram.png", "/me/projects/faster_rcnn_showcase.png"]} />
        </div>
      );
    },
  },
  {
    id: "bone-fracture",
    category: "Medical AI",
    domains: ["AI", "Data & Analytics"],
    title: "Bone Fracture Classifier",
    src: "/me/projects/fracturescope_ui.png",
    screenshots: ["fracturescope_ui.png", "bone_fracture_showcase.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.ai],
    },
    github: "https://github.com/Abdulqader-Alshihabi/Bone-Fracture-Classifier",
    live: "https://abdulqader-alshihabi.github.io/Bone-Fracture-Classifier/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Leakage-Audited Medical Radiograph Classifier (EfficientNet-B0)
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Forensic Leakage Audit</TypographyH3>
          <p className="font-mono mb-2">
            Audited 1,686 raw X-ray radiographs via post-EXIF pixel hashing to eliminate 288 cross-split duplicates and 124 conflicting-label clusters, locking a zero-leakage 1,398-image split across 12 fracture morphologies.
          </p>
          <TypographyH3 className="my-4 mt-8">Training &amp; ONNX Parity</TypographyH3>
          <p className="font-mono mb-2">
            Progressive 3-stage EfficientNet-B0 training (4.02M params) delivered 49.07% honest held-out test accuracy (86.1% Compression-Crush recall), exported as a 15.34 MiB embedded-normalization ONNX graph verified within 7.75e-7 max logit error.
          </p>
          <SlideShow images={["/me/projects/fracturescope_ui.png", "/me/projects/bone_fracture_showcase.png"]} />
        </div>
      );
    },
  },
  {
    id: "visual-search",
    category: "Multimodal AI",
    domains: ["AI", "Data & Analytics"],
    title: "Visual Similarity Search",
    src: "/me/projects/visual_search_showcase.png",
    screenshots: ["visual_search_showcase.png", "visual_search_diagram.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.ai],
    },
    github: "https://github.com/Abdulqader-Alshihabi/Visual-Similarity-Search",
    live: "https://abdulqader-alshihabi.github.io/Visual-Similarity-Search/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            LensVector - Serverless CLIP ViT-B/32 Vector Search
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Zero-DB Vector Engine</TypographyH3>
          <p className="font-mono mb-2">
            Packs 2,000 unit-L2-normalized 512-dimensional OpenAI CLIP (ViT-B/32 q8) embeddings into a 3.91 MiB Float32 binary matrix loaded directly into browser RAM for deterministic linear dot-product cosine ranking without external vector DB infrastructure.
          </p>
          <TypographyH3 className="my-4 mt-8">Disjoint Evaluation</TypographyH3>
          <p className="font-mono mb-2">
            Evaluated on 200 unseen queries across 200 Tiny-ImageNet categories, achieving 27.1% Precision@5 and 59.0% Hit@5 - a 22.6x Precision@5 lift over raw 8x8 RGB pixel baselines.
          </p>
          <SlideShow images={["/me/projects/visual_search_showcase.png", "/me/projects/visual_search_diagram.png"]} />
        </div>
      );
    },
  },
  {
    id: "learnhub",
    category: "LMS",
    domains: ["Web Applications"],
    title: "LearnHub LMS Platform",
    src: "/me/projects/learning_hub.png",
    screenshots: ["learning_hub.png"],
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.supabase, PROJECT_SKILLS.postgres],
    },
    github: "https://github.com/Abdulqader-Alshihabi/LearningHub",
    live: "https://abdulqader-alshihabi.github.io/LearningHub/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            LearnHub - Multi-Role Enterprise LMS Platform
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Schema &amp; Media Security</TypographyH3>
          <p className="font-mono mb-2">
            Built with React 18.3, TanStack Query v5, and a consolidated 21-table PostgreSQL schema spanning 6 storage buckets - isolating private course videos (500 MB) and PDFs via enrollment-checked folder RLS policies.
          </p>
          <TypographyH3 className="my-4 mt-8">Resilient Demo Architecture</TypographyH3>
          <p className="font-mono mb-2">
            Features a 5-step course authoring approval log, timed MCQ quizzes, Realtime chat/notifications, and an automatic offline seed-data fallback layer keeping evaluator demos responsive cleanly.
          </p>
          <SlideShow images={["/me/projects/learning_hub.png"]} />
        </div>
      );
    },
  },
  {
    id: "cinevault",
    category: "Desktop & Web",
    domains: ["Web Applications"],
    title: "CineVault Movies",
    src: "/me/projects/cinevault.png",
    screenshots: ["cinevault.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.sqlite],
    },
    github: "https://github.com/Abdulqader-Alshihabi/Movie-Organizer-Desktop-App",
    live: "https://abdulqader-alshihabi.github.io/Movie-Organizer-Desktop-App/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            CineVault - Python PyQt5 Desktop Organizer &amp; Web Companion
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Desktop Engineering</TypographyH3>
          <p className="font-mono mb-2">
            Engineered in Python 3, PyQt5 (6 Qt Designer XML views), and SQLite3 (movies.db) using fixed 150x150 container boxing for zero-jitter QPropertyAnimation hover scaling and dynamic QSS glow shadows.
          </p>
          <TypographyH3 className="my-4 mt-8">Multi-Profile Security &amp; Showcase</TypographyH3>
          <p className="font-mono mb-2">
            Supports dual 1-click family access or SHA-256 locked profiles, rollback-safe transactional deletion cleanup, multi-genre tag parsing, and a companion interactive HTML5/JS catalog presentation.
          </p>
          <SlideShow images={["/me/projects/cinevault.png"]} />
        </div>
      );
    },
  },
];
export default projects;
