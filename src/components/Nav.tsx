import { Link, useLocation } from "react-router-dom";
import { useT } from "../i18n/LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Nav() {
  const { pathname } = useLocation();
  const onCV = pathname === "/cv";
  const { profile, ui } = useT();
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/70 backdrop-blur-md no-print">
      <div className="container-x flex h-14 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <div className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-accent to-accent-glow text-[11px] font-bold text-white shadow-[0_0_24px_-6px_rgba(124,92,255,0.7)]">
            {profile.initials}
          </div>
          <span className="text-sm font-medium text-ink-mute group-hover:text-ink transition-colors">
            {profile.name}
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          {!onCV && (
            <>
              <a
                href="#work"
                className="hidden md:inline-block px-3 py-1.5 text-sm text-ink-mute hover:text-ink transition-colors"
              >
                {ui.nav.work}
              </a>
              <a
                href="#stack"
                className="hidden md:inline-block px-3 py-1.5 text-sm text-ink-mute hover:text-ink transition-colors"
              >
                {ui.nav.stack}
              </a>
              <a
                href="#experience"
                className="hidden md:inline-block px-3 py-1.5 text-sm text-ink-mute hover:text-ink transition-colors"
              >
                {ui.nav.experience}
              </a>
            </>
          )}
          <div className="mx-2 hidden md:block">
            <LanguageSwitcher />
          </div>
          <Link to={onCV ? "/" : "/cv"} className="btn-ghost">
            {onCV ? ui.nav.backToPortfolio : ui.nav.viewCV}
          </Link>
          <a href={`mailto:${profile.email}`} className="btn-primary">
            {ui.nav.contact}
          </a>
        </nav>
      </div>
      <div className="md:hidden border-t border-line/60 bg-bg-soft/60">
        <div className="container-x flex h-12 items-center justify-between">
          <span className="text-xs text-ink-dim">
            {ui.nav.work} · {ui.nav.stack} · {ui.nav.experience}
          </span>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
