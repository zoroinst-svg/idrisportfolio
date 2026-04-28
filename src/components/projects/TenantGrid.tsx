import { motion } from "framer-motion";

type Tenant = {
  code: string;
  hue: string;
  text: string;
};

const tenants: Tenant[] = [
  { code: "T01", hue: "from-amber-500/30 to-amber-500/5", text: "text-amber-200" },
  { code: "T02", hue: "from-blue-500/30 to-blue-500/5", text: "text-blue-200" },
  { code: "T03", hue: "from-rose-500/30 to-rose-500/5", text: "text-rose-200" },
  { code: "T04", hue: "from-emerald-500/30 to-emerald-500/5", text: "text-emerald-200" },
  { code: "T05", hue: "from-accent/30 to-accent/5", text: "text-accent-soft" },
];

export default function TenantGrid({ subtitle = "Production tenants" }: { subtitle?: string }) {
  return (
    <div className="mt-5">
      <div className="flex items-center justify-between mb-2">
        <div className="text-[10px] uppercase tracking-[0.18em] text-ink-dim">
          {subtitle}
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-ink-dim">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          all live
        </div>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {tenants.map((t, i) => (
          <motion.div
            key={t.code}
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 + i * 0.05 }}
            className={`group relative aspect-square rounded-xl border border-line bg-gradient-to-br ${t.hue} overflow-hidden`}
          >
            <div className="absolute inset-0 grid place-items-center">
              <span className={`h-display text-sm font-semibold ${t.text}`}>
                {t.code}
              </span>
            </div>
            <div className="absolute right-1.5 top-1.5 h-1 w-1 rounded-full bg-emerald-400/80" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
