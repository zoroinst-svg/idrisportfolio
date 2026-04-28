import { Cake, Linkedin, Mail, MapPin, Phone, Printer } from "lucide-react";
import { Link } from "react-router-dom";
import LanguageSwitcher from "../components/LanguageSwitcher";
import RadarChart from "../components/RadarChart";
import { useT } from "../i18n/LanguageProvider";

export default function CV() {
  const { profile, experience, education, languages, skills, ui, radar } = useT();
  return (
    <div className="min-h-screen bg-bg-soft text-ink">
      {/* Toolbar */}
      <div className="no-print sticky top-0 z-30 border-b border-line/60 bg-bg/80 backdrop-blur-md">
        <div className="container-x flex h-14 items-center justify-between gap-3">
          <Link to="/" className="text-sm text-ink-mute hover:text-ink">
            {ui.cv.back}
          </Link>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <span className="hidden md:inline text-xs text-ink-dim">
              {ui.cv.tip}
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-primary"
            >
              <Printer className="h-4 w-4" />
              {ui.cv.print}
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[860px] px-6 py-10 print:max-w-none print:px-0 print:py-0">
        <article className="cv-sheet print-page bg-white text-[#0a0a0b] grid grid-cols-[34%_66%] rounded-2xl overflow-hidden shadow-2xl shadow-black/40 print:rounded-none print:shadow-none">
          {/* ─── SIDEBAR ─── */}
          <aside className="cv-sidebar bg-[#13131C] text-[#E5E5EA] p-7 print:p-6">
            {/* Photo */}
            <div className="flex justify-center">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute inset-0 scale-125 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle closest-side, rgba(167,147,255,0.3), transparent 75%)",
                    filter: "blur(20px)",
                  }}
                />
                <div className="relative h-[150px] w-[150px] rounded-full overflow-hidden ring-2 ring-white/10">
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: "center 18%" }}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Kontakt */}
            <SidebarSection title={ui.cv.contact}>
              <ul className="space-y-2.5 text-[12px]">
                <li className="flex items-start gap-3">
                  <Phone className="h-3.5 w-3.5 mt-0.5 text-[#A793FF] shrink-0" />
                  <span>{profile.phone}</span>
                </li>
                <li className="flex items-start gap-3 break-all">
                  <Mail className="h-3.5 w-3.5 mt-0.5 text-[#A793FF] shrink-0" />
                  <span>{profile.email}</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-3.5 w-3.5 mt-0.5 text-[#A793FF] shrink-0" />
                  <span>{profile.location}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Cake className="h-3.5 w-3.5 mt-0.5 text-[#A793FF] shrink-0" />
                  <span>{profile.birthDate}</span>
                </li>
                <li className="flex items-start gap-3 break-all">
                  <Linkedin className="h-3.5 w-3.5 mt-0.5 text-[#A793FF] shrink-0" />
                  <span>linkedin.com/in/idris-abdulrahman</span>
                </li>
              </ul>
            </SidebarSection>

            {/* Sprachen */}
            <SidebarSection title={ui.cv.languages}>
              <ul className="space-y-2.5">
                {languages.map((l) => (
                  <li key={l.name}>
                    <div className="flex items-baseline justify-between text-[12px]">
                      <span className="font-medium">{l.name}</span>
                      <span className="text-[10.5px] text-[#9999A8]">
                        {l.level}
                      </span>
                    </div>
                    <div className="mt-1 flex gap-[3px]">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span
                          key={i}
                          className="h-[4px] flex-1 rounded-full"
                          style={{
                            background:
                              i < l.proficiency
                                ? "#A793FF"
                                : "rgba(255,255,255,0.12)",
                          }}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </SidebarSection>

            {/* Radar */}
            <SidebarSection title={ui.cv.skillProfile}>
              <div className="relative w-full overflow-visible">
                <RadarChart axes={radar} size={220} theme="dark" labelPadding={42} />
              </div>
            </SidebarSection>
          </aside>

          {/* ─── MAIN ─── */}
          <section className="cv-main bg-white text-[#0a0a0b] p-8 md:p-10 print:p-9">
            {/* Name header */}
            <header className="border-b border-zinc-200 pb-5">
              <h1 className="font-display text-[40px] leading-[0.95] font-semibold tracking-tight">
                {profile.name.split(" ")[0]}
                <br />
                <span className="text-[#5B3FE0]">
                  {profile.name.split(" ").slice(1).join(" ")}
                </span>
              </h1>
              <div className="mt-3 text-[14px] text-zinc-700">
                {profile.title}
              </div>
            </header>

            {/* Profil */}
            <CVSection title={ui.cv.profile}>
              <p className="text-[12.5px] text-zinc-700 leading-relaxed">
                {ui.cv.profileText}
              </p>
            </CVSection>

            {/* Experience timeline */}
            <CVSection title={ui.cv.experience}>
              <div className="relative pl-5">
                <div className="absolute left-[5px] top-1 bottom-1 w-px bg-zinc-200" />
                <div className="space-y-4">
                  {experience.map((e) => (
                    <div key={`${e.company}-${e.period}`} className="relative">
                      <span className="absolute -left-[15px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#5B3FE0] ring-[3px] ring-white" />
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="text-[13.5px] font-semibold text-zinc-900">
                          {e.role}{" "}
                          <span className="text-zinc-500 font-normal">
                            · {e.company}
                          </span>
                        </div>
                        <div className="text-[11px] text-zinc-500 shrink-0">
                          {e.period}
                        </div>
                      </div>
                      <ul className="mt-1 space-y-0.5">
                        {e.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex gap-2 text-[12px] text-zinc-700 leading-snug"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </CVSection>

            {/* Selected projects */}
            <CVSection title={ui.cv.selectedProjects}>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[12px]">
                {ui.cv.projectLines.map((p) => (
                  <div key={p.title}>
                    <div className="font-semibold text-zinc-900">{p.title}</div>
                    <div className="text-zinc-600">{p.line}</div>
                  </div>
                ))}
              </div>
            </CVSection>

            {/* Education + Skills */}
            <div className="grid grid-cols-5 gap-6">
              <div className="col-span-2">
                <CVSection title={ui.cv.education}>
                  <div className="space-y-2.5">
                    {education.map((e) => (
                      <div key={e.school}>
                        <div className="text-[12.5px] font-semibold text-zinc-900">
                          {e.qualification}
                        </div>
                        <div className="text-[11.5px] text-zinc-700">{e.school}</div>
                        <div className="text-[10.5px] text-zinc-500">
                          {e.period}
                          {e.note ? ` · ${e.note}` : ""}
                        </div>
                      </div>
                    ))}
                  </div>
                </CVSection>
              </div>
              <div className="col-span-3">
                <CVSection title={ui.cv.skills}>
                  <div className="space-y-1.5">
                    {skills.map((cat) => (
                      <div key={cat.group} className="text-[11.5px]">
                        <span className="font-semibold text-zinc-800">
                          {cat.group}:
                        </span>{" "}
                        <span className="text-zinc-700">
                          {cat.items.join(" · ")}
                        </span>
                      </div>
                    ))}
                  </div>
                </CVSection>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-3 border-t border-zinc-200 text-[10px] text-zinc-400 flex justify-between">
              <span>{profile.name}</span>
              <span>{ui.cv.references}</span>
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}

function SidebarSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-7">
      <h3 className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#A793FF] mb-3">
        {title}
      </h3>
      {children}
    </div>
  );
}

function CVSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-5">
      <h2 className="font-display text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B3FE0] mb-2.5">
        {title}
      </h2>
      {children}
    </section>
  );
}
