import { motion } from "framer-motion";
import { useT } from "../i18n/LanguageProvider";
import TechBadge from "./TechBadge";

export default function Skills() {
  const { skills, ui } = useT();
  return (
    <section id="stack" className="border-t border-line/60 bg-bg-soft/40">
      <div className="container-x py-24 md:py-32">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-accent-soft">
              {ui.sections.stackEyebrow}
            </span>
            <h2 className="mt-2 section-title">{ui.sections.stackTitle}</h2>
          </div>
          <p className="hidden md:block max-w-sm text-sm text-ink-mute">
            {ui.sections.stackSub}
          </p>
        </div>

        <div className="space-y-8">
          {skills.map((cat, i) => (
            <motion.div
              key={cat.group}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.04 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[11px] uppercase tracking-[0.18em] text-ink-dim">
                  {cat.group}
                </span>
                <span className="h-px flex-1 bg-line/60" />
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
                {cat.items.map((item) => (
                  <TechBadge key={item} name={item} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
