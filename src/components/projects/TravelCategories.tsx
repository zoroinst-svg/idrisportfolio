import { motion } from "framer-motion";
import { Bell, Hotel, Plane, Sparkles, Sun } from "lucide-react";

const cats = [
  { Icon: Plane, key: "flights", label: { de: "Flüge", en: "Flights" } },
  { Icon: Hotel, key: "hotels", label: { de: "Hotels", en: "Hotels" } },
  { Icon: Sun, key: "packages", label: { de: "Pauschal", en: "Packages" } },
  { Icon: Sparkles, key: "deals", label: { de: "Deals", en: "Deals" } },
  { Icon: Bell, key: "alerts", label: { de: "Alerts", en: "Alerts" } },
];

export default function TravelCategories({ lang }: { lang: "de" | "en" }) {
  return (
    <div className="mt-5">
      <div className="text-[10px] uppercase tracking-[0.18em] text-ink-dim mb-2">
        {lang === "de" ? "Module" : "Verticals"}
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {cats.map((c, i) => (
          <motion.div
            key={c.key}
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 + i * 0.04 }}
            className="flex flex-col items-center gap-1 rounded-lg border border-line bg-bg-soft/50 py-2 px-1"
          >
            <c.Icon className="h-4 w-4 text-emerald-300" />
            <span className="text-[10px] text-ink-mute leading-none">
              {c.label[lang]}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
