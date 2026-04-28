type Spec = {
  bg: string;
  fg: string;
  short: string;
  full?: string;
};

const TECH: Record<string, Spec> = {
  // Frontend
  "React 18 + TypeScript": { bg: "from-cyan-500/30 to-cyan-500/5", fg: "text-cyan-200", short: "R", full: "React + TS" },
  "Next.js & Vite": { bg: "from-zinc-700/40 to-zinc-700/5", fg: "text-zinc-100", short: "N", full: "Next · Vite" },
  "Tailwind CSS + shadcn/ui": { bg: "from-sky-500/30 to-sky-500/5", fg: "text-sky-200", short: "TW", full: "Tailwind" },
  "Framer Motion": { bg: "from-pink-500/30 to-pink-500/5", fg: "text-pink-200", short: "FM", full: "Framer" },
  "Responsive & accessible UI": { bg: "from-emerald-500/25 to-emerald-500/5", fg: "text-emerald-200", short: "A11y", full: "Responsive" },
  "Responsive & barrierefreie UI": { bg: "from-emerald-500/25 to-emerald-500/5", fg: "text-emerald-200", short: "A11y", full: "Responsive" },
  "UI/UX design & prototyping": { bg: "from-fuchsia-500/30 to-fuchsia-500/5", fg: "text-fuchsia-200", short: "UX", full: "UI/UX" },
  "UI/UX Design & Prototyping": { bg: "from-fuchsia-500/30 to-fuchsia-500/5", fg: "text-fuchsia-200", short: "UX", full: "UI/UX" },

  // AI
  "LLM application engineering": { bg: "from-violet-500/30 to-violet-500/5", fg: "text-violet-200", short: "LLM", full: "LLM Apps" },
  "LLM Application Engineering": { bg: "from-violet-500/30 to-violet-500/5", fg: "text-violet-200", short: "LLM", full: "LLM Apps" },
  "Voice AI pipelines (STT/LLM/TTS)": { bg: "from-purple-500/30 to-purple-500/5", fg: "text-purple-200", short: "🎙", full: "Voice AI" },
  "Voice-AI Pipelines (STT/LLM/TTS)": { bg: "from-purple-500/30 to-purple-500/5", fg: "text-purple-200", short: "🎙", full: "Voice AI" },
  "Prompt engineering & agent design": { bg: "from-indigo-500/30 to-indigo-500/5", fg: "text-indigo-200", short: "PE", full: "Prompts" },
  "Prompt Engineering & Agent Design": { bg: "from-indigo-500/30 to-indigo-500/5", fg: "text-indigo-200", short: "PE", full: "Prompts" },
  "RAG with LangChain / LlamaIndex": { bg: "from-emerald-500/30 to-emerald-500/5", fg: "text-emerald-200", short: "RAG", full: "RAG" },
  "RAG mit LangChain / LlamaIndex": { bg: "from-emerald-500/30 to-emerald-500/5", fg: "text-emerald-200", short: "RAG", full: "RAG" },
  "vLLM, Faster-Whisper, Qwen3 family": { bg: "from-orange-500/30 to-orange-500/5", fg: "text-orange-200", short: "vL", full: "vLLM · Whisper" },
  "vLLM, Faster-Whisper, Qwen3-Family": { bg: "from-orange-500/30 to-orange-500/5", fg: "text-orange-200", short: "vL", full: "vLLM · Whisper" },
  "OpenAI, Anthropic Claude, Gemini APIs": { bg: "from-amber-500/30 to-amber-500/5", fg: "text-amber-200", short: "AI", full: "AI APIs" },
  "Fine-tuning & evaluation": { bg: "from-rose-500/30 to-rose-500/5", fg: "text-rose-200", short: "FT", full: "Fine-tune" },
  "Fine-Tuning & Evaluation": { bg: "from-rose-500/30 to-rose-500/5", fg: "text-rose-200", short: "FT", full: "Fine-tune" },
  "ElevenLabs, Whisper, TTS systems": { bg: "from-teal-500/30 to-teal-500/5", fg: "text-teal-200", short: "TTS", full: "Voice" },
  "ElevenLabs, Whisper, TTS-Systeme": { bg: "from-teal-500/30 to-teal-500/5", fg: "text-teal-200", short: "TTS", full: "Voice" },

  // Backend
  "Node.js, Python": { bg: "from-green-500/30 to-green-500/5", fg: "text-green-200", short: "N+P", full: "Node · Py" },
  "Supabase (Postgres, Auth, Edge Functions, RLS)": { bg: "from-emerald-500/30 to-emerald-500/5", fg: "text-emerald-200", short: "SB", full: "Supabase" },
  "REST, Webhooks, OAuth": { bg: "from-blue-500/30 to-blue-500/5", fg: "text-blue-200", short: "API", full: "REST · OAuth" },
  "Vercel, RunPod, Docker": { bg: "from-zinc-600/40 to-zinc-600/5", fg: "text-zinc-100", short: "▲", full: "Vercel · Docker" },
  "CI/CD & deploy automation": { bg: "from-cyan-500/30 to-cyan-500/5", fg: "text-cyan-200", short: "CI", full: "CI/CD" },
  "CI/CD & Deploy-Automatisierung": { bg: "from-cyan-500/30 to-cyan-500/5", fg: "text-cyan-200", short: "CI", full: "CI/CD" },
  "Twilio voice & messaging": { bg: "from-red-500/30 to-red-500/5", fg: "text-red-200", short: "Tw", full: "Twilio" },
  "Twilio Voice & Messaging": { bg: "from-red-500/30 to-red-500/5", fg: "text-red-200", short: "Tw", full: "Twilio" },
  "Microsoft 365 & SharePoint Admin": { bg: "from-blue-600/30 to-blue-600/5", fg: "text-blue-200", short: "M365", full: "M365 · SP" },
  "Microsoft 365 & SharePoint admin": { bg: "from-blue-600/30 to-blue-600/5", fg: "text-blue-200", short: "M365", full: "M365 · SP" },

  // Automation
  "n8n, Make, Zapier": { bg: "from-orange-500/30 to-orange-500/5", fg: "text-orange-200", short: "⚡", full: "Automation" },
  "Multi-API integrations": { bg: "from-violet-500/30 to-violet-500/5", fg: "text-violet-200", short: "API", full: "Multi-API" },
  "Multi-API Integrationen": { bg: "from-violet-500/30 to-violet-500/5", fg: "text-violet-200", short: "API", full: "Multi-API" },
  "Custom ETL pipelines": { bg: "from-blue-500/30 to-blue-500/5", fg: "text-blue-200", short: "ETL", full: "ETL" },
  "Custom ETL-Pipelines": { bg: "from-blue-500/30 to-blue-500/5", fg: "text-blue-200", short: "ETL", full: "ETL" },
  "Admin dashboards & analytics": { bg: "from-indigo-500/30 to-indigo-500/5", fg: "text-indigo-200", short: "📊", full: "Dashboards" },
  "Admin-Dashboards & Analytics": { bg: "from-indigo-500/30 to-indigo-500/5", fg: "text-indigo-200", short: "📊", full: "Dashboards" },
  "CRM systems": { bg: "from-emerald-500/30 to-emerald-500/5", fg: "text-emerald-200", short: "CRM", full: "CRM" },
  "CRM-Systeme": { bg: "from-emerald-500/30 to-emerald-500/5", fg: "text-emerald-200", short: "CRM", full: "CRM" },

  // Tooling
  "Git, GitHub, GitLab": { bg: "from-orange-500/30 to-orange-500/5", fg: "text-orange-200", short: "Git", full: "Git" },
  "Claude Code (multi-session)": { bg: "from-amber-500/30 to-amber-500/5", fg: "text-amber-200", short: "C", full: "Claude" },
  "Claude Code (Multi-Session)": { bg: "from-amber-500/30 to-amber-500/5", fg: "text-amber-200", short: "C", full: "Claude" },
  "VS Code, Cursor": { bg: "from-blue-500/30 to-blue-500/5", fg: "text-blue-200", short: "VS", full: "VSCode" },
  "Bash / PowerShell scripting": { bg: "from-zinc-700/40 to-zinc-700/5", fg: "text-zinc-100", short: "$_", full: "Shell" },
  "Bash / PowerShell Scripting": { bg: "from-zinc-700/40 to-zinc-700/5", fg: "text-zinc-100", short: "$_", full: "Shell" },
  "Linux & Windows admin": { bg: "from-yellow-500/30 to-yellow-500/5", fg: "text-yellow-200", short: "OS", full: "Linux · Win" },
  "Linux & Windows Administration": { bg: "from-yellow-500/30 to-yellow-500/5", fg: "text-yellow-200", short: "OS", full: "Linux · Win" },
};

const FALLBACK: Spec = {
  bg: "from-accent/20 to-accent/5",
  fg: "text-accent-soft",
  short: "·",
};

export default function TechBadge({ name }: { name: string }) {
  const spec = TECH[name] ?? FALLBACK;
  return (
    <div
      className={`group relative flex flex-col items-center gap-2 rounded-xl border border-line bg-bg-card/60 p-3 transition-all hover:border-line-soft hover:-translate-y-0.5`}
      title={name}
    >
      <div
        className={`grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br ${spec.bg} border border-line/40`}
      >
        <span className={`h-display text-xs font-semibold ${spec.fg}`}>
          {spec.short}
        </span>
      </div>
      <div className="text-[11px] text-ink-mute leading-tight text-center line-clamp-2">
        {spec.full ?? name}
      </div>
    </div>
  );
}
