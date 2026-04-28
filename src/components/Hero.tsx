import { motion } from "framer-motion";
import { ArrowRight, FileText, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { useT } from "../i18n/LanguageProvider";
import HeroPhoto from "./HeroPhoto";

export default function Hero() {
  const { profile, stats, ui } = useT();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-fade pointer-events-none" />
      <div
        className="absolute inset-x-0 top-0 h-[480px] opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 0%, #000 30%, transparent 70%)",
        }}
      />
      <div className="container-x relative pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-center">
          {/* Left: text + CTAs */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs uppercase tracking-[0.18em] text-ink-mute">
                {profile.availability}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="h-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight"
            >
              {profile.name.split(" ")[0]}{" "}
              <span className="bg-gradient-to-br from-accent via-accent-soft to-white bg-clip-text text-transparent">
                {profile.name.split(" ").slice(1).join(" ")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-5 max-w-xl text-base md:text-lg text-ink-mute leading-relaxed"
            >
              {profile.title} ·{" "}
              <span className="text-ink">
                {profile.tagline.split("—")[0].trim()}
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href="#work" className="btn-primary">
                {ui.hero.seeWork}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/cv" className="btn-ghost">
                <FileText className="h-4 w-4" />
                {ui.hero.viewCV}
              </Link>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <Linkedin className="h-4 w-4" />
                {ui.hero.linkedin}
              </a>
              <a href={`mailto:${profile.email}`} className="btn-ghost">
                <Mail className="h-4 w-4" />
                <span className="hidden sm:inline">{profile.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right: photo */}
          <div className="hidden md:flex justify-end">
            <HeroPhoto />
          </div>
        </div>

        {/* Stats below — full width */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass-card p-5 transition-colors hover:border-line-soft"
            >
              <div className="h-display text-3xl md:text-4xl font-semibold text-ink leading-none">
                {s.value}
              </div>
              <div className="mt-2 text-sm text-ink-mute leading-tight">
                {s.label}
              </div>
              <div className="mt-1.5 text-[11px] text-ink-dim">{s.hint}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
