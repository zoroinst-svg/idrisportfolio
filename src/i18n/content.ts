export type Lang = "de" | "en";

export type Project = {
  slug: string;
  title: string;
  oneLiner: string;
  description: string;
  role: string;
  year: string;
  tags: string[];
  span?: string;
  accent?: "violet" | "blue" | "emerald" | "amber" | "rose";
  links?: { label: string; href: string }[];
  highlights?: string[];
  status?: "live" | "internal" | "archived";
};

export type Content = {
  profile: {
    name: string;
    initials: string;
    title: string;
    tagline: string;
    location: string;
    email: string;
    phone: string;
    linkedin: string;
    birthDate: string;
    availability: string;
    photo: string;
  };
  stats: { label: string; value: string; hint: string }[];
  projects: Project[];
  skills: { group: string; items: string[] }[];
  experience: {
    company: string;
    role: string;
    period: string;
    location: string;
    bullets: string[];
  }[];
  education: {
    school: string;
    qualification: string;
    period: string;
    note?: string;
  }[];
  languages: { name: string; level: string; proficiency: number }[];
  radar: { label: string; value: number }[];
  ui: {
    nav: {
      work: string;
      stack: string;
      experience: string;
      viewCV: string;
      backToPortfolio: string;
      contact: string;
    };
    hero: {
      seeWork: string;
      viewCV: string;
      linkedin: string;
    };
    sections: {
      workEyebrow: string;
      workTitle: string;
      workSub: string;
      stackEyebrow: string;
      stackTitle: string;
      stackSub: string;
      careerEyebrow: string;
      careerTitle: string;
      contactEyebrow: string;
      contactTitle1: string;
      contactTitleAccent: string;
      contactSub: string;
    };
    contact: {
      email: string;
      linkedinLabel: string;
      phone: string;
      basedIn: string;
      footerLeft: string;
      footerRight: string;
    };
    status: {
      live: string;
      internal: string;
      archived: string;
    };
    cv: {
      back: string;
      tip: string;
      print: string;
      contact: string;
      profile: string;
      experience: string;
      selectedProjects: string;
      skills: string;
      skillProfile: string;
      education: string;
      languages: string;
      references: string;
      born: string;
      basedIn: string;
      profileText: string;
      projectLines: { title: string; line: string }[];
    };
  };
};

const profileBase = {
  name: "Idris Abdulrahman",
  initials: "IA",
  email: "idrisashkr@gmail.com",
  phone: "+49 1520 4452253",
  linkedin: "https://www.linkedin.com/in/idris-abdulrahman-a239b13a6/",
  photo: "/idris.jpg",
};

export const content: Record<Lang, Content> = {
  de: {
    profile: {
      ...profileBase,
      title: "KI-Engineer & Full-Stack Entwickler",
      tagline:
        "Ich entwickle und liefere produktionsreife KI-Systeme — Voice Agents, Multi-Tenant SaaS-Plattformen und selbst gehostete ML-Infrastruktur.",
      location: "Kassel, Deutschland",
      birthDate: "12. Januar 2005",
      availability: "Offen für Teilzeit- / Remote-Rollen in IT & KI",
    },
    stats: [
      { label: "Jahre Software-Entwicklung", value: "8+", hint: "Code seit dem 13. Lebensjahr" },
      { label: "Jahre mit KI", value: "7+", hint: "ML-Erfahrung seit 2019" },
      { label: "Live SaaS-Apps", value: "6+", hint: "Eigene & Customer Production-Apps" },
      { label: "Unternehmen", value: "3", hint: "Co-Founder, IT-Admin, Holding-Owner" },
    ],
    projects: [
      {
        slug: "risoniq-platform",
        title: "Risoniq KI-Calling-Plattform",
        oneLiner: "White-Label Voice-AI SaaS — 5 Production-Tenants, eine Codebase",
        description:
          "Multi-Tenant Calling-Plattform für automatisierte Outbound- und Inbound-Voice-AI. Jeder Tenant hat sein eigenes Supabase-Backend, Branding und Feature-Flags — alles über eine env-getriebene React-App. Ich habe den kompletten Stack architekturiert (Auth, Billing, Agent-Builder, Kampagnen-Engine, Lead-Pipelines, Analytics) und jedes Customer-Dashboard solo gebaut.",
        role: "Co-Founder & Head of Technology Product",
        year: "2025 — heute",
        tags: ["React", "TypeScript", "Vite", "Supabase", "Edge Functions", "VAPI", "Tailwind", "shadcn/ui"],
        span: "md:col-span-4 md:row-span-2",
        accent: "violet",
        status: "live",
        highlights: [
          "5 White-Label-Tenants live in Production",
          "29 geteilte Supabase Edge Functions mit Checksum-basierter Change-Detection",
          "Idempotente SQL-Migrations-Pipeline über alle Tenants verteilt",
          "End-to-end Deploy-Skript: Code-Sync → Build → Vercel → Migrationen → Functions",
        ],
      },
      {
        slug: "voice-engine",
        title: "Self-Hosted Voice Engine",
        oneLiner: "Komplette STT → LLM → TTS Pipeline, ohne Drittanbieter-Voice-API",
        description:
          "Custom Real-Time Voice-Pipeline als VAPI-Ersatz. Faster-Whisper für STT, vLLM mit Qwen3-8B als Agent-Brain, Qwen3-TTS 0.6B mit Voice Cloning für Output, plus emotion2vec für Affect-Detection. Vier Services orchestriert über einen Node.js-Layer der mit Twilio spricht. Läuft auf einer einzelnen RTX A6000 auf RunPod.",
        role: "Architektur & Implementierung",
        year: "2025 — heute",
        tags: ["Python", "Node.js", "vLLM", "Faster-Whisper", "Qwen3", "Twilio", "RunPod", "CUDA"],
        span: "md:col-span-2 md:row-span-2",
        accent: "blue",
        status: "internal",
        highlights: [
          "4-Service Orchestrator-Architektur (STT, LLM, TTS, Control Plane)",
          "Voice Cloning via Qwen3-TTS, FULL_TEXT Generation Mode",
          "Filler-Word-System für natürliches Turn-Taking & Latenz-Maskierung",
        ],
      },
      {
        slug: "admin-dashboard",
        title: "Risoniq Admin-Konsole",
        oneLiner: "Internes Command-Center — Customer Health, Deploys, Billing, Team",
        description:
          "Separate Vite+React Control-Plane unter admin.risoniq.ai. Spricht direkt mit jedem Customer-Supabase-Projekt (service-role Keys, keine Management API), zeigt Live-Stats, managed Quotas und triggert One-Click-Deploys. Gebaut mit RLS-sicheren SECURITY DEFINER Helpers und einem Approval-Flow Auth-Modell.",
        role: "Solo-Build",
        year: "2025",
        tags: ["React", "Vite", "Supabase", "RLS", "Vercel"],
        span: "md:col-span-3",
        accent: "emerald",
        status: "live",
        highlights: [
          "Live Cross-Tenant Stats über direkte Supabase-Clients (CORS-sicher)",
          "Deploy-Panel zum Triggern customer-weiter Rollouts aus dem UI",
          "Approval-basiertes Admin-Onboarding (erster User → Auto-Admin)",
        ],
      },
      {
        slug: "ec-pd",
        title: "EC-PD — IT-Administration",
        oneLiner: "Kompletter Microsoft-Stack + tägliche IT-Operations",
        description:
          "Verantwortlich für den gesamten Microsoft-Stack — SharePoint-Setup und -Pflege, Excel-Workflows und Automatisierung, M365-Tenant, Account- und Berechtigungsmanagement. Dazu die tägliche IT-Administration: Workstation-Provisioning, Netzwerk, Endpoint-Management, interner User-Support und internes Tooling. Alles selbst aufgesetzt.",
        role: "IT-Administrator",
        year: "2024 — heute",
        tags: ["SharePoint", "Microsoft 365", "Excel", "Support", "Networking", "Tooling"],
        span: "md:col-span-3",
        accent: "amber",
        status: "live",
        highlights: [
          "M365-Tenant inkl. SharePoint selbst aufgesetzt",
          "Excel-Workflows & interne Automatisierungen",
          "User-Support, Endpoints, Netzwerk & Tooling",
        ],
        links: [{ label: "ec-pd.com", href: "https://www.ec-pd.com" }],
      },
      {
        slug: "custom-llm",
        title: "Eigene Fine-Tuned LLM",
        oneLiner: "Domain-spezifisches Sprachmodell auf eigenen Konversationsdaten",
        description:
          "Fine-Tuning eines Open-Source-LLMs auf interne Konversations- und Anrufdaten — bessere Domain-Genauigkeit, kontrollierbarer Tone-of-Voice und niedrigere Inferenz-Kosten als generische Modelle. Im Voice-Engine-Stack im Produktiveinsatz.",
        role: "Datasets, Training & Eval",
        year: "2025",
        tags: ["PyTorch", "LoRA / QLoRA", "Hugging Face", "vLLM", "Datasets", "Eval"],
        span: "md:col-span-3",
        accent: "rose",
        status: "internal",
        highlights: [
          "Bessere Antwortqualität auf Domain-Tasks vs. Base-Modell",
          "Trainiert auf kuratierten internen Konversationsdaten",
          "Im Production-Voice-Stack deployed",
        ],
      },
      {
        slug: "tripora24",
        title: "Tripora24",
        oneLiner: "Mehrsprachige Reise-Plattform — Flüge, Hotels, Pauschal & Deals",
        description:
          "Travel-Suchportal mit Flug-, Hotel- und Pauschalreisen-Modulen, Preisalarmen, Deal-Feed und Blog. Next.js 16 App Router mit React 19, Tailwind 4 und next-intl für mehrsprachige Auslieferung.",
        role: "Solo Build",
        year: "2025",
        tags: ["Next.js 16", "React 19", "Tailwind 4", "next-intl", "Radix UI"],
        span: "md:col-span-3",
        accent: "emerald",
        status: "live",
        highlights: [
          "5 Module: Flüge, Hotels, Pauschalreisen, Alerts, Deals",
          "Mehrsprachiges SEO inkl. Sitemap & Robots",
          "Next.js App Router mit React Server Components",
        ],
        links: [{ label: "tripora24.com", href: "https://tripora24.com" }],
      },
      {
        slug: "content-engine",
        title: "Content Engine",
        oneLiner: "AI-Content-Produktionssystem — Personas, Playbooks, Batch-Pipeline",
        description:
          "Internes Tool für AI-gestützte Content-Erstellung über Personas, Brand-Voice-Playbooks (Instagram, TikTok, Hooks, Repurposing), Batch-Generation, Multi-Account-Verwaltung und Calendar-Scheduling.",
        role: "Architektur & Implementation",
        year: "2025",
        tags: ["Next.js 16", "React 19", "Tailwind 4", "AI Generation", "Multi-Account"],
        span: "md:col-span-3",
        accent: "amber",
        status: "internal",
        highlights: [
          "Persona-System mit individuellen Brand-Voices",
          "Playbook-Library für IG, TikTok, Hooks, Repurposing, Quality Checks",
          "Batch + Calendar für planbare Content-Ausspielung",
        ],
      },
      {
        slug: "client-websites",
        title: "Kundenwebseiten & Web-Apps",
        oneLiner: "Jahre Freelance-Webarbeit — baue seit dem 13. Lebensjahr",
        description:
          "Marketing-Sites, interne Tools, Landing-Pages und kleine Web-Apps für Kleinunternehmen und Creators. Mit 13 angefangen Webseiten zu bauen, über die Jahre auf den gleichen React/TypeScript-Stack professionalisiert.",
        role: "Freelance Entwickler",
        year: "2018 — heute",
        tags: ["React", "Next.js", "Tailwind", "WordPress", "Webflow"],
        span: "md:col-span-2",
        accent: "violet",
      },
      {
        slug: "hestonia",
        title: "Hestonia Holding UG",
        oneLiner: "Eigenes Holding für Projekte, Beteiligungen und digitale Ventures",
        description:
          "Gründer und Geschäftsführer. Beherbergt persönliche Projekte und Equity-Positionen über digitale Ventures. Wird als sauberer Operating-Shell betrieben.",
        role: "Gründer & Geschäftsführer",
        year: "2024 — heute",
        tags: ["UG", "Operations", "Strategie"],
        span: "md:col-span-2",
        accent: "blue",
      },
    ],
    skills: [
      {
        group: "KI & Machine Learning",
        items: [
          "LLM Application Engineering",
          "Voice-AI Pipelines (STT/LLM/TTS)",
          "Prompt Engineering & Agent Design",
          "RAG mit LangChain / LlamaIndex",
          "vLLM, Faster-Whisper, Qwen3-Family",
          "OpenAI, Anthropic Claude, Gemini APIs",
          "Fine-Tuning & Evaluation",
          "ElevenLabs, Whisper, TTS-Systeme",
        ],
      },
      {
        group: "Frontend",
        items: [
          "React 18 + TypeScript",
          "Next.js & Vite",
          "Tailwind CSS + shadcn/ui",
          "Framer Motion",
          "Responsive & barrierefreie UI",
          "UI/UX Design & Prototyping",
        ],
      },
      {
        group: "Backend & Infrastruktur",
        items: [
          "Node.js, Python",
          "Supabase (Postgres, Auth, Edge Functions, RLS)",
          "REST, Webhooks, OAuth",
          "Vercel, RunPod, Docker",
          "CI/CD & Deploy-Automatisierung",
          "Microsoft 365 & SharePoint Admin",
          "Twilio Voice & Messaging",
        ],
      },
      {
        group: "Automatisierung & Daten",
        items: [
          "n8n, Make, Zapier",
          "Multi-API Integrationen",
          "Custom ETL-Pipelines",
          "Admin-Dashboards & Analytics",
          "CRM-Systeme",
        ],
      },
      {
        group: "Tooling",
        items: [
          "Git, GitHub, GitLab",
          "Claude Code (Multi-Session)",
          "VS Code, Cursor",
          "Bash / PowerShell Scripting",
          "Linux & Windows Administration",
        ],
      },
    ],
    experience: [
      {
        company: "Risoniq GmbH",
        role: "Co-Founder & Head of Technology Product",
        period: "2025 — heute",
        location: "Remote",
        bullets: [
          "Architektur und Auslieferung einer Multi-Tenant White-Label KI-Calling-Plattform — 5 Production-Customer-Deployments, eine Codebase, vollständig env-gesteuert.",
          "Design und Bau einer self-hosted Real-Time Voice-Pipeline (STT, LLM, TTS, Orchestrator) auf RunPod als Ersatz für Drittanbieter-Voice-Infra.",
          "Jedes Customer-Dashboard, die Admin-Konsole und die Deploy-Automatisierung alleine gebaut — Code-Sync, Build, Vercel, Supabase-Migrationen, Edge Functions, alles geskriptet.",
          "Verantwortlich für die technische Roadmap, Infrastruktur-Entscheidungen und Customer-facing Engineering im gesamten Unternehmen.",
        ],
      },
      {
        company: "EC-PD",
        role: "IT-Administrator",
        period: "2024 — heute",
        location: "Kassel, Deutschland",
        bullets: [
          "Kompletten Microsoft-365-Stack selbst aufgesetzt — SharePoint, Excel-Workflows, M365-Tenant, Berechtigungs- und Account-Management.",
          "Tägliche IT-Administration: Workstation-Provisioning, Netzwerk, Endpoint-Management, interner Support und internes Tooling.",
        ],
      },
      {
        company: "Hestonia Holding UG",
        role: "Gründer & Geschäftsführer",
        period: "2024 — heute",
        location: "Kassel, Deutschland",
        bullets: [
          "Eigenes Holding gegründet — beherbergt persönliche Projekte und Equity-Positionen.",
          "Verantwortlich für rechtliches, finanzielles und strategisches Gerüst über alle Ventures.",
        ],
      },
      {
        company: "Volkswagen Kassel",
        role: "IT-Systemelektroniker (Praktikum)",
        period: "Aug 2021 — Jul 2022",
        location: "Kassel, Deutschland",
        bullets: [
          "Einjähriges Praktikum als Wirtschaftsinformatiker im IT-Systemumfeld.",
          "Hands-on mit Enterprise-Hardware, Netzwerken und Ticket-Workflows.",
        ],
      },
      {
        company: "Audi Zentrum Kassel",
        role: "Kaufmännisches Praktikum",
        period: "Aug — Sep 2019",
        location: "Kassel, Deutschland",
        bullets: ["Dreiwöchiges Praktikum im kaufmännischen Bereich."],
      },
    ],
    education: [
      {
        school: "Universität Kassel",
        qualification: "B.Sc. Informatik",
        period: "Okt 2023 — heute",
      },
      {
        school: "Paul Julius von Reuter Schule",
        qualification: "Fachhochschulreife",
        period: "2023",
      },
      {
        school: "Offene Schule Waldau",
        qualification: "Realschulabschluss",
        period: "2021",
      },
    ],
    languages: [
      { name: "Deutsch", level: "Muttersprache", proficiency: 5 },
      { name: "Englisch", level: "Fließend", proficiency: 4 },
      { name: "Russisch", level: "Konversation", proficiency: 3 },
      { name: "Kurdisch", level: "Konversation", proficiency: 3 },
    ],
    radar: [
      { label: "KI / ML", value: 0.92 },
      { label: "Frontend", value: 0.95 },
      { label: "Backend", value: 0.88 },
      { label: "DevOps", value: 0.82 },
      { label: "Automation", value: 0.86 },
      { label: "IT-Admin", value: 0.8 },
    ],
    ui: {
      nav: {
        work: "Projekte",
        stack: "Stack",
        experience: "Erfahrung",
        viewCV: "Lebenslauf",
        backToPortfolio: "← Portfolio",
        contact: "Kontakt",
      },
      hero: {
        seeWork: "Ausgewählte Projekte ansehen",
        viewCV: "Lebenslauf",
        linkedin: "LinkedIn",
      },
      sections: {
        workEyebrow: "Ausgewählte Arbeit",
        workTitle: "Was ich gebaut habe",
        workSub:
          "Ein Ausschnitt der KI-Systeme, SaaS-Plattformen und Infrastruktur die ich kürzlich entwickelt habe — das meiste davon in Production.",
        stackEyebrow: "Stack",
        stackTitle: "Tools die ich nutze",
        stackSub:
          "Ich bin Framework-pragmatisch. Das hier sind die, die ich am häufigsten nutze und produktiv ausliefere.",
        careerEyebrow: "Karriere",
        careerTitle: "Wo ich gearbeitet habe",
        contactEyebrow: "Kontakt aufnehmen",
        contactTitle1: "Du baust etwas, wo KI wirklich",
        contactTitleAccent: "in Production funktionieren muss?",
        contactSub:
          "Ich bin offen für Teilzeit- und Remote-Rollen. Der schnellste Weg mich zu erreichen ist E-Mail — ich antworte meistens noch am selben Tag.",
      },
      contact: {
        email: "E-Mail",
        linkedinLabel: "LinkedIn",
        phone: "Telefon",
        basedIn: "Standort",
        footerLeft: "Mit Sorgfalt gebaut.",
        footerRight: "Gebaut mit React, Tailwind & Framer Motion.",
      },
      status: {
        live: "Live",
        internal: "Intern",
        archived: "Archiviert",
      },
      cv: {
        back: "← Zurück zum Portfolio",
        tip: "Tipp: Drucken → 'Als PDF speichern' für sauberen Export",
        print: "Drucken / Als PDF",
        contact: "Kontakt",
        profile: "Profil",
        experience: "Berufserfahrung",
        selectedProjects: "Ausgewählte Projekte",
        skills: "Kenntnisse",
        skillProfile: "Kompetenzprofil",
        education: "Ausbildung",
        languages: "Sprachen",
        references: "Referenzen auf Anfrage",
        born: "Geb.",
        basedIn: "Standort",
        profileText:
          "KI-Engineer und Full-Stack Entwickler mit acht Jahren Hands-on Erfahrung und der Fähigkeit Production-Systeme alleine auszuliefern. Co-Founder und Head of Technology Product bei Risoniq, wo ich eine Multi-Tenant White-Label KI-Calling-SaaS architekturiert, jedes Customer-Dashboard gebaut und eine self-hosted Real-Time Voice-Pipeline betreibe. Komfortabel mit dem End-to-end Owning eines Stacks — von Infrastruktur und Backend bis UI und UX. Offen für Teilzeit- und Remote-Rollen in IT und KI.",
        projectLines: [
          {
            title: "Risoniq KI-Calling-Plattform",
            line: "Multi-Tenant Voice-AI SaaS — 5 White-Label Production-Tenants, eine Codebase.",
          },
          {
            title: "Self-Hosted Voice Engine",
            line: "Real-Time STT → LLM → TTS Pipeline auf RunPod (Whisper, vLLM/Qwen3, Qwen3-TTS).",
          },
          {
            title: "Eigene Fine-Tuned LLM",
            line: "Domain-spezifisches LLM auf eigenen Konversationsdaten — im Production-Voice-Stack.",
          },
          {
            title: "Tripora24 (tripora24.com)",
            line: "Mehrsprachige Reise-Plattform — Flüge, Hotels, Pauschal, Deals, Alerts.",
          },
          {
            title: "Content Engine",
            line: "AI-Content-Produktionssystem mit Personas, Playbooks und Calendar-Scheduling.",
          },
          {
            title: "Risoniq Admin-Konsole",
            line: "Cross-Tenant Control-Plane mit Live-Stats und One-Click-Deploys.",
          },
        ],
      },
    },
  },
  en: {
    profile: {
      ...profileBase,
      title: "AI Engineer & Full-Stack Developer",
      tagline:
        "I design and ship production AI systems — voice agents, multi-tenant SaaS platforms, and self-hosted ML infrastructure.",
      location: "Kassel, Germany",
      birthDate: "12 January 2005",
      availability: "Open to part-time / remote roles in IT & AI",
    },
    stats: [
      { label: "Years building software", value: "8+", hint: "Coding since age 13" },
      { label: "Years working with AI", value: "7+", hint: "Started exploring ML in 2019" },
      { label: "Live SaaS apps", value: "6+", hint: "Own & customer production apps" },
      { label: "Companies", value: "3", hint: "Co-founder, IT admin, holding owner" },
    ],
    projects: [
      {
        slug: "risoniq-platform",
        title: "Risoniq AI Calling Platform",
        oneLiner: "White-label AI voice SaaS — 5 production tenants, single codebase",
        description:
          "Multi-tenant calling platform powering automated outbound and inbound voice AI. Each tenant gets its own Supabase backend, branding, and feature flags driven by a single environment-driven React app. I architected the full stack — auth, billing, agent builder, campaign engine, lead pipelines, analytics — and built every customer-facing dashboard solo.",
        role: "Co-Founder & Head of Technology Product",
        year: "2025 — Present",
        tags: ["React", "TypeScript", "Vite", "Supabase", "Edge Functions", "VAPI", "Tailwind", "shadcn/ui"],
        span: "md:col-span-4 md:row-span-2",
        accent: "violet",
        status: "live",
        highlights: [
          "5 white-label tenants live in production",
          "29 shared Supabase Edge Functions with checksum-based change detection",
          "Idempotent SQL migration pipeline distributed across all tenants",
          "End-to-end deploy script: code sync → build → Vercel → migrations → functions",
        ],
      },
      {
        slug: "voice-engine",
        title: "Self-Hosted Voice Engine",
        oneLiner: "Full STT → LLM → TTS pipeline, no third-party voice API",
        description:
          "Custom real-time voice pipeline replacing VAPI. Faster-Whisper for STT, vLLM serving Qwen3-8B for the agent brain, Qwen3-TTS 0.6B with voice cloning for output, plus emotion2vec for affect detection. All four services orchestrated through a Node.js layer talking to Twilio. Runs on a single RTX A6000 on RunPod.",
        role: "Architecture & Implementation",
        year: "2025 — Present",
        tags: ["Python", "Node.js", "vLLM", "Faster-Whisper", "Qwen3", "Twilio", "RunPod", "CUDA"],
        span: "md:col-span-2 md:row-span-2",
        accent: "blue",
        status: "internal",
        highlights: [
          "4-service orchestrator architecture (STT, LLM, TTS, control plane)",
          "Voice cloning via Qwen3-TTS, FULL_TEXT generation mode",
          "Filler-word system for natural turn-taking latency masking",
        ],
      },
      {
        slug: "admin-dashboard",
        title: "Risoniq Admin Console",
        oneLiner: "Internal command center — customer health, deploys, billing, team",
        description:
          "Separate Vite+React control plane at admin.risoniq.ai. Talks to every customer Supabase project directly (service-role keys, no Management API), surfaces live usage stats, manages quotas, and drives one-click deploys. Built around RLS-safe SECURITY DEFINER helpers and an approval-flow auth model.",
        role: "Solo Build",
        year: "2025",
        tags: ["React", "Vite", "Supabase", "RLS", "Vercel"],
        span: "md:col-span-3",
        accent: "emerald",
        status: "live",
        highlights: [
          "Live cross-tenant stats via direct Supabase clients (CORS-safe)",
          "Deploy panel for triggering customer-wide rollouts from the UI",
          "Approval-based admin onboarding (first user → auto-admin)",
        ],
      },
      {
        slug: "ec-pd",
        title: "EC-PD — IT Administration",
        oneLiner: "Full Microsoft stack + day-to-day IT operations",
        description:
          "Owner of the entire Microsoft stack — SharePoint setup and maintenance, Excel workflows and automation, M365 tenant, account and permission management. Plus day-to-day IT administration: workstation provisioning, networking, endpoint management, internal user support, and internal tooling. All set up myself.",
        role: "IT Administrator",
        year: "2024 — Present",
        tags: ["SharePoint", "Microsoft 365", "Excel", "Support", "Networking", "Tooling"],
        span: "md:col-span-3",
        accent: "amber",
        status: "live",
        highlights: [
          "Built the full M365 tenant including SharePoint myself",
          "Excel workflows & internal automations",
          "User support, endpoints, networking & tooling",
        ],
        links: [{ label: "ec-pd.com", href: "https://www.ec-pd.com" }],
      },
      {
        slug: "custom-llm",
        title: "Custom Fine-Tuned LLM",
        oneLiner: "Domain-specific language model trained on our own conversation data",
        description:
          "Fine-tuned an open-source LLM on internal conversation and call data — better domain accuracy, controllable tone of voice, and lower inference cost than generic models. In production inside the Voice Engine stack.",
        role: "Datasets, training & eval",
        year: "2025",
        tags: ["PyTorch", "LoRA / QLoRA", "Hugging Face", "vLLM", "Datasets", "Eval"],
        span: "md:col-span-3",
        accent: "rose",
        status: "internal",
        highlights: [
          "Better response quality on domain tasks vs the base model",
          "Trained on curated internal conversation data",
          "Deployed in the production voice stack",
        ],
      },
      {
        slug: "tripora24",
        title: "Tripora24",
        oneLiner: "Multi-language travel platform — flights, hotels, packages & deals",
        description:
          "Travel search portal with flight, hotel, and package booking modules, price alerts, deal feed, and blog. Next.js 16 App Router with React 19, Tailwind 4, and next-intl for multi-language delivery.",
        role: "Solo Build",
        year: "2025",
        tags: ["Next.js 16", "React 19", "Tailwind 4", "next-intl", "Radix UI"],
        span: "md:col-span-3",
        accent: "emerald",
        status: "live",
        highlights: [
          "5 verticals: flights, hotels, packages, alerts, deals",
          "Multi-language SEO with sitemap & robots",
          "Next.js App Router with React Server Components",
        ],
        links: [{ label: "tripora24.com", href: "https://tripora24.com" }],
      },
      {
        slug: "content-engine",
        title: "Content Engine",
        oneLiner: "AI content production system — personas, playbooks, batch pipeline",
        description:
          "Internal tool for AI-driven content creation across personas, brand-voice playbooks (Instagram, TikTok, hooks, repurposing), batch generation, multi-account handling, and calendar scheduling.",
        role: "Architecture & implementation",
        year: "2025",
        tags: ["Next.js 16", "React 19", "Tailwind 4", "AI Generation", "Multi-Account"],
        span: "md:col-span-3",
        accent: "amber",
        status: "internal",
        highlights: [
          "Persona system with individual brand voices",
          "Playbook library for IG, TikTok, hooks, repurposing, quality checks",
          "Batch + calendar for scheduled content delivery",
        ],
      },
      {
        slug: "client-websites",
        title: "Client Websites & Web Apps",
        oneLiner: "Years of freelance web work — building since age 13",
        description:
          "Marketing sites, internal tools, landing pages, and small web apps for small businesses and creators. Started building websites at 13, professionalised over the years into the same React/TypeScript stack I use today.",
        role: "Freelance Developer",
        year: "2018 — Present",
        tags: ["React", "Next.js", "Tailwind", "WordPress", "Webflow"],
        span: "md:col-span-2",
        accent: "violet",
      },
      {
        slug: "hestonia",
        title: "Hestonia Holding UG",
        oneLiner: "Own holding for projects, partnerships, and digital ventures",
        description:
          "Founder and managing director. Houses my personal projects and equity positions across digital ventures. Run as a clean operating shell.",
        role: "Founder & Managing Director",
        year: "2024 — Present",
        tags: ["UG", "Operations", "Strategy"],
        span: "md:col-span-2",
        accent: "blue",
      },
    ],
    skills: [
      {
        group: "AI & Machine Learning",
        items: [
          "LLM application engineering",
          "Voice AI pipelines (STT/LLM/TTS)",
          "Prompt engineering & agent design",
          "RAG with LangChain / LlamaIndex",
          "vLLM, Faster-Whisper, Qwen3 family",
          "OpenAI, Anthropic Claude, Gemini APIs",
          "Fine-tuning & evaluation",
          "ElevenLabs, Whisper, TTS systems",
        ],
      },
      {
        group: "Frontend",
        items: [
          "React 18 + TypeScript",
          "Next.js & Vite",
          "Tailwind CSS + shadcn/ui",
          "Framer Motion",
          "Responsive & accessible UI",
          "UI/UX design & prototyping",
        ],
      },
      {
        group: "Backend & Infra",
        items: [
          "Node.js, Python",
          "Supabase (Postgres, Auth, Edge Functions, RLS)",
          "REST, Webhooks, OAuth",
          "Vercel, RunPod, Docker",
          "CI/CD & deploy automation",
          "Microsoft 365 & SharePoint admin",
          "Twilio voice & messaging",
        ],
      },
      {
        group: "Automation & Data",
        items: [
          "n8n, Make, Zapier",
          "Multi-API integrations",
          "Custom ETL pipelines",
          "Admin dashboards & analytics",
          "CRM systems",
        ],
      },
      {
        group: "Tooling",
        items: [
          "Git, GitHub, GitLab",
          "Claude Code (multi-session)",
          "VS Code, Cursor",
          "Bash / PowerShell scripting",
          "Linux & Windows admin",
        ],
      },
    ],
    experience: [
      {
        company: "Risoniq GmbH",
        role: "Co-Founder & Head of Technology Product",
        period: "2025 — Present",
        location: "Remote",
        bullets: [
          "Architected and shipped a multi-tenant white-label AI calling platform — 5 production customer deployments, single codebase, fully env-driven.",
          "Designed and built a self-hosted real-time voice pipeline (STT, LLM, TTS, orchestrator) on RunPod, replacing third-party voice infra for our internal stack.",
          "Built every customer dashboard, the admin console, and the deploy automation solo — code sync, build, Vercel, Supabase migrations, edge functions, all scripted.",
          "Own the technical roadmap, infrastructure decisions, and customer-facing engineering across the company.",
        ],
      },
      {
        company: "EC-PD",
        role: "IT Administrator",
        period: "2024 — Present",
        location: "Kassel, Germany",
        bullets: [
          "Set up the entire Microsoft 365 stack myself — SharePoint, Excel workflows, M365 tenant, permissions and account management.",
          "Day-to-day IT administration: workstation provisioning, networking, endpoint management, internal support and tooling.",
        ],
      },
      {
        company: "Hestonia Holding UG",
        role: "Founder & Managing Director",
        period: "2024 — Present",
        location: "Kassel, Germany",
        bullets: [
          "Founded and operate my own holding company housing personal projects and equity positions.",
          "Responsible for legal, financial, and strategic scaffolding across ventures.",
        ],
      },
      {
        company: "Volkswagen Kassel",
        role: "IT Systems Electronician (Apprenticeship)",
        period: "Aug 2021 — Jul 2022",
        location: "Kassel, Germany",
        bullets: [
          "One-year apprenticeship in IT systems and Wirtschaftsinformatik.",
          "Hands-on with enterprise hardware, networks, and ticket workflows.",
        ],
      },
      {
        company: "Audi Zentrum Kassel",
        role: "Commercial Internship",
        period: "Aug — Sep 2019",
        location: "Kassel, Germany",
        bullets: ["Three-week placement in commercial operations."],
      },
    ],
    education: [
      {
        school: "University of Kassel",
        qualification: "B.Sc. Computer Science",
        period: "Oct 2023 — Present",
      },
      {
        school: "Paul Julius von Reuter Schule",
        qualification: "Fachhochschulreife (university of applied sciences entrance)",
        period: "2023",
      },
      {
        school: "Offene Schule Waldau",
        qualification: "Realschulabschluss (secondary school certificate)",
        period: "2021",
      },
    ],
    languages: [
      { name: "German", level: "Native", proficiency: 5 },
      { name: "English", level: "Fluent", proficiency: 4 },
      { name: "Russian", level: "Conversational", proficiency: 3 },
      { name: "Kurdish", level: "Conversational", proficiency: 3 },
    ],
    radar: [
      { label: "AI / ML", value: 0.92 },
      { label: "Frontend", value: 0.95 },
      { label: "Backend", value: 0.88 },
      { label: "DevOps", value: 0.82 },
      { label: "Automation", value: 0.86 },
      { label: "IT-Admin", value: 0.8 },
    ],
    ui: {
      nav: {
        work: "Work",
        stack: "Stack",
        experience: "Experience",
        viewCV: "View CV",
        backToPortfolio: "← Portfolio",
        contact: "Contact",
      },
      hero: {
        seeWork: "See selected work",
        viewCV: "View CV",
        linkedin: "LinkedIn",
      },
      sections: {
        workEyebrow: "Selected work",
        workTitle: "Things I've shipped",
        workSub:
          "A snapshot of the AI systems, SaaS platforms, and infrastructure I've designed and built recently — most of it in production.",
        stackEyebrow: "Stack",
        stackTitle: "Tools I reach for",
        stackSub:
          "I'm framework-pragmatic. These are the ones I use most and ship to production with.",
        careerEyebrow: "Career",
        careerTitle: "Where I've been working",
        contactEyebrow: "Get in touch",
        contactTitle1: "Building something where AI actually has to",
        contactTitleAccent: "work in production?",
        contactSub:
          "I'm open to part-time and remote roles. The fastest way to reach me is email — I usually reply the same day.",
      },
      contact: {
        email: "Email",
        linkedinLabel: "LinkedIn",
        phone: "Phone",
        basedIn: "Based in",
        footerLeft: "Crafted with care.",
        footerRight: "Built with React, Tailwind & Framer Motion.",
      },
      status: {
        live: "Live",
        internal: "Internal",
        archived: "Archived",
      },
      cv: {
        back: "← Back to portfolio",
        tip: "Tip: print → 'Save as PDF' for a clean export",
        print: "Print / Save PDF",
        contact: "Contact",
        profile: "Profile",
        experience: "Experience",
        selectedProjects: "Selected Projects",
        skills: "Skills",
        skillProfile: "Skill profile",
        education: "Education",
        languages: "Languages",
        references: "References available on request",
        born: "Born",
        basedIn: "Based in",
        profileText:
          "AI engineer and full-stack developer with eight years of hands-on experience and a track record of shipping production systems alone. Co-Founder and Head of Technology Product at Risoniq, where I architected a multi-tenant white-label AI calling SaaS, built every customer dashboard, and run a self-hosted real-time voice pipeline. Comfortable owning a stack end-to-end — from infrastructure and backend to UI and UX. Open to part-time and remote roles in IT and AI.",
        projectLines: [
          {
            title: "Risoniq AI Calling Platform",
            line: "Multi-tenant voice-AI SaaS — 5 white-label production tenants, single codebase.",
          },
          {
            title: "Self-Hosted Voice Engine",
            line: "Real-time STT → LLM → TTS pipeline on RunPod (Whisper, vLLM/Qwen3, Qwen3-TTS).",
          },
          {
            title: "Custom Fine-Tuned LLM",
            line: "Domain-specific LLM on internal conversation data — running in the production voice stack.",
          },
          {
            title: "Tripora24 (tripora24.com)",
            line: "Multi-language travel platform — flights, hotels, packages, deals, alerts.",
          },
          {
            title: "Content Engine",
            line: "AI content production system with personas, playbooks, and calendar scheduling.",
          },
          {
            title: "Risoniq Admin Console",
            line: "Cross-tenant control plane with live stats and one-click deploys.",
          },
        ],
      },
    },
  },
};
