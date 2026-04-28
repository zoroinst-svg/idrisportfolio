import { useLang } from "../i18n/LanguageProvider";
import type { Lang } from "../i18n/content";

function FlagDE({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 5 3"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <rect width="5" height="1" y="0" fill="#000" />
      <rect width="5" height="1" y="1" fill="#DD0000" />
      <rect width="5" height="1" y="2" fill="#FFCE00" />
    </svg>
  );
}

function FlagGB({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 30"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <clipPath id="lang-gb-t">
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path
        d="M0,0 L60,30 M60,0 L0,30"
        stroke="#fff"
        strokeWidth="6"
      />
      <path
        d="M0,0 L60,30 M60,0 L0,30"
        clipPath="url(#lang-gb-t)"
        stroke="#C8102E"
        strokeWidth="4"
      />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

function FlagButton({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      title={label}
      className={`relative grid h-7 w-7 place-items-center overflow-hidden rounded-full border transition-all ${
        active
          ? "border-accent ring-2 ring-accent/40 scale-105"
          : "border-line opacity-60 hover:opacity-100 hover:border-line-soft"
      }`}
    >
      <span className="block h-full w-full">{children}</span>
    </button>
  );
}

export default function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  const set = (l: Lang) => () => setLang(l);
  return (
    <div className="flex items-center gap-1.5 rounded-full border border-line bg-bg-soft p-1">
      <FlagButton
        active={lang === "de"}
        onClick={set("de")}
        label="Deutsch"
      >
        <FlagDE className="h-full w-full" />
      </FlagButton>
      <FlagButton
        active={lang === "en"}
        onClick={set("en")}
        label="English"
      >
        <FlagGB className="h-full w-full" />
      </FlagButton>
    </div>
  );
}
