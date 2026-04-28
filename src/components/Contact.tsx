import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useT } from "../i18n/LanguageProvider";

export default function Contact() {
  const { profile, ui } = useT();
  return (
    <section id="contact" className="border-t border-line/60">
      <div className="container-x py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-accent-soft">
              {ui.sections.contactEyebrow}
            </span>
            <h2 className="mt-2 h-display text-4xl md:text-5xl font-semibold leading-tight">
              {ui.sections.contactTitle1}{" "}
              <span className="bg-gradient-to-br from-accent via-accent-soft to-white bg-clip-text text-transparent">
                {ui.sections.contactTitleAccent}
              </span>
            </h2>
            <p className="mt-5 text-ink-mute text-base leading-relaxed">
              {ui.sections.contactSub}
            </p>
          </div>
          <div className="glass-card p-7 md:p-9">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-4 group py-3 border-b border-line"
            >
              <Mail className="h-5 w-5 text-accent-soft" />
              <div className="flex-1">
                <div className="text-xs uppercase tracking-[0.18em] text-ink-dim">
                  {ui.contact.email}
                </div>
                <div className="text-ink group-hover:text-accent-soft transition-colors">
                  {profile.email}
                </div>
              </div>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 group py-3 border-b border-line"
            >
              <Linkedin className="h-5 w-5 text-accent-soft" />
              <div className="flex-1">
                <div className="text-xs uppercase tracking-[0.18em] text-ink-dim">
                  {ui.contact.linkedinLabel}
                </div>
                <div className="text-ink group-hover:text-accent-soft transition-colors">
                  /in/idris-abdulrahman
                </div>
              </div>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-4 group py-3 border-b border-line"
            >
              <Phone className="h-5 w-5 text-accent-soft" />
              <div className="flex-1">
                <div className="text-xs uppercase tracking-[0.18em] text-ink-dim">
                  {ui.contact.phone}
                </div>
                <div className="text-ink group-hover:text-accent-soft transition-colors">
                  {profile.phone}
                </div>
              </div>
            </a>
            <div className="flex items-center gap-4 py-3">
              <MapPin className="h-5 w-5 text-accent-soft" />
              <div className="flex-1">
                <div className="text-xs uppercase tracking-[0.18em] text-ink-dim">
                  {ui.contact.basedIn}
                </div>
                <div className="text-ink">{profile.location}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="border-t border-line/60">
        <div className="container-x py-6 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-dim">
          <div>© {new Date().getFullYear()} {profile.name}. {ui.contact.footerLeft}</div>
          <div>{ui.contact.footerRight}</div>
        </div>
      </footer>
    </section>
  );
}
