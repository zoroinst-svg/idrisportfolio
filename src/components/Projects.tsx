import { motion } from "framer-motion";
import { ArrowUpRight, CircleDot } from "lucide-react";
import { useLang, useT } from "../i18n/LanguageProvider";
import type { Project } from "../i18n/content";
import TenantGrid from "./projects/TenantGrid";
import TravelCategories from "./projects/TravelCategories";
import VoiceArch from "./projects/VoiceArch";

const accentBg: Record<NonNullable<Project["accent"]>, string> = {
  violet:
    "from-accent/20 via-accent/5 to-transparent before:bg-[radial-gradient(ellipse_at_top_right,rgba(124,92,255,0.25),transparent_60%)]",
  blue:
    "from-blue-500/15 via-blue-500/5 to-transparent before:bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.22),transparent_60%)]",
  emerald:
    "from-emerald-500/15 via-emerald-500/5 to-transparent before:bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.22),transparent_60%)]",
  amber:
    "from-amber-500/15 via-amber-500/5 to-transparent before:bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.22),transparent_60%)]",
  rose:
    "from-rose-500/15 via-rose-500/5 to-transparent before:bg-[radial-gradient(ellipse_at_top_right,rgba(244,63,94,0.22),transparent_60%)]",
};

const dotColor: Record<NonNullable<Project["accent"]>, string> = {
  violet: "text-accent",
  blue: "text-blue-400",
  emerald: "text-emerald-400",
  amber: "text-amber-400",
  rose: "text-rose-400",
};

function StatusPill({
  status,
  labels,
}: {
  status?: Project["status"];
  labels: { live: string; internal: string; archived: string };
}) {
  if (!status) return null;
  const map: Record<NonNullable<Project["status"]>, { label: string; cls: string }> = {
    live: { label: labels.live, cls: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" },
    internal: { label: labels.internal, cls: "bg-accent/10 text-accent-soft border-accent/20" },
    archived: { label: labels.archived, cls: "bg-ink-dim/10 text-ink-mute border-ink-dim/20" },
  };
  const m = map[status];
  return (
    <span className={`text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 rounded-full border ${m.cls}`}>
      {m.label}
    </span>
  );
}

function ProjectVisual({ slug, lang }: { slug: string; lang: "de" | "en" }) {
  if (slug === "risoniq-platform")
    return (
      <TenantGrid
        subtitle={lang === "de" ? "Production-Tenants" : "Production tenants"}
      />
    );
  if (slug === "voice-engine") return <VoiceArch />;
  if (slug === "tripora24") return <TravelCategories lang={lang} />;
  return null;
}

function ProjectCard({ p, idx, statusLabels, lang }: { p: Project; idx: number; statusLabels: { live: string; internal: string; archived: string }; lang: "de" | "en" }) {
  const accent = p.accent ?? "violet";
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.3) }}
      className={`group relative overflow-hidden rounded-2xl border border-line bg-bg-card p-6 md:p-7 transition-all hover:border-line-soft hover:-translate-y-0.5 ${p.span ?? ""}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accentBg[accent]} opacity-80`}
      />
      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <CircleDot className={`h-3.5 w-3.5 ${dotColor[accent]}`} />
            <span className="text-[11px] uppercase tracking-[0.18em] text-ink-mute">
              {p.year}
            </span>
          </div>
          <StatusPill status={p.status} labels={statusLabels} />
        </div>

        <h3 className="mt-4 h-display text-2xl md:text-[26px] font-semibold leading-tight">
          {p.title}
        </h3>
        <p className="mt-2 text-ink-mute text-[14px] leading-relaxed">
          {p.oneLiner}
        </p>

        <ProjectVisual slug={p.slug} lang={lang} />

        {p.highlights && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.highlights.slice(0, 3).map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1.5 rounded-full bg-bg-soft/60 border border-line px-2.5 py-1 text-[11px] text-ink-mute"
              >
                <span className="h-1 w-1 rounded-full bg-accent/80" />
                {h.length > 70 ? h.slice(0, 67) + "…" : h}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tags.slice(0, 6).map((t) => (
            <span key={t} className="chip text-[10.5px]">
              {t}
            </span>
          ))}
        </div>

        {p.links && p.links.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-3 text-[12px]">
            {p.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-ink hover:text-accent-soft transition-colors"
              >
                {l.label}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        )}

        <div className="mt-auto pt-5 flex items-center justify-between text-[11px] text-ink-dim">
          <span className="text-ink-mute">{p.role}</span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { projects, ui } = useT();
  const { lang } = useLang();
  return (
    <section id="work" className="container-x py-24 md:py-32">
      <div className="flex items-end justify-between gap-6 mb-10">
        <div>
          <span className="text-xs uppercase tracking-[0.22em] text-accent-soft">
            {ui.sections.workEyebrow}
          </span>
          <h2 className="mt-2 section-title">{ui.sections.workTitle}</h2>
        </div>
        <p className="hidden md:block max-w-sm text-sm text-ink-mute">
          {ui.sections.workSub}
        </p>
      </div>
      <div className="grid-bento auto-rows-[minmax(220px,auto)]">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.slug}
            p={p}
            idx={i}
            statusLabels={ui.status}
            lang={lang}
          />
        ))}
      </div>
    </section>
  );
}
