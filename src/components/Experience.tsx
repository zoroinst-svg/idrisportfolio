import { motion } from "framer-motion";
import { useT } from "../i18n/LanguageProvider";

const COMPANY_BADGE: Record<string, { bg: string; fg: string; short: string }> = {
  "Risoniq GmbH": { bg: "from-accent/30 to-accent/5", fg: "text-accent-soft", short: "RQ" },
  "EC-PD": { bg: "from-amber-500/30 to-amber-500/5", fg: "text-amber-200", short: "EC" },
  "Hestonia Holding UG": { bg: "from-blue-500/30 to-blue-500/5", fg: "text-blue-200", short: "HH" },
  "Volkswagen Kassel": { bg: "from-zinc-500/30 to-zinc-500/5", fg: "text-zinc-100", short: "VW" },
  "Audi Zentrum Kassel": { bg: "from-rose-500/30 to-rose-500/5", fg: "text-rose-200", short: "A" },
};

export default function Experience() {
  const { experience, ui } = useT();
  return (
    <section id="experience" className="container-x py-24 md:py-32">
      <div className="mb-10">
        <span className="text-xs uppercase tracking-[0.22em] text-accent-soft">
          {ui.sections.careerEyebrow}
        </span>
        <h2 className="mt-2 section-title">{ui.sections.careerTitle}</h2>
      </div>

      <div className="grid gap-3">
        {experience.map((e, i) => {
          const badge = COMPANY_BADGE[e.company] ?? {
            bg: "from-line to-bg-soft",
            fg: "text-ink-mute",
            short: e.company.slice(0, 2).toUpperCase(),
          };
          return (
            <motion.div
              key={`${e.company}-${i}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.04 }}
              className="glass-card p-5 md:p-6 flex gap-5 items-start"
            >
              <div
                className={`hidden sm:grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${badge.bg} border border-line/60 shrink-0`}
              >
                <span className={`h-display text-sm font-semibold ${badge.fg}`}>
                  {badge.short}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <h3 className="h-display text-lg font-semibold">{e.role}</h3>
                    <span className="text-sm text-accent-soft">· {e.company}</span>
                  </div>
                  <div className="text-[11px] text-ink-dim uppercase tracking-[0.16em]">
                    {e.period} · {e.location}
                  </div>
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {e.bullets.slice(0, 2).map((b) => (
                    <li
                      key={b}
                      className="flex gap-2 text-[13px] text-ink-mute leading-relaxed"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-dim" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
