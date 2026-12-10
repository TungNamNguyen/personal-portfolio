import { Download, ExternalLink, LoaderCircle, Mail, MapPin } from "lucide-react";
import SiGithub from "~icons/simple-icons/github";
import FaLinkedin from "~icons/simple-icons/linkedin";
import SiTableau from "~icons/simple-icons/tableau";
import { NAV_ITEMS, SITE } from "../constants";
import { useResumeDownload } from "../resumeDownload";
import { useLang } from "../i18n";

const socialButtonClass =
  "flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#d4d4d8] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 hover:text-white active:translate-y-0 active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-footer";

export default function Footer() {
  const { t, ui } = useLang();
  const { filename, preparing, onResumeClick } = useResumeDownload(SITE.resumeUrl);

  const socials = [
    { label: "GitHub", href: SITE.github, external: true, Icon: SiGithub },
    { label: "LinkedIn", href: SITE.linkedin, external: true, Icon: FaLinkedin },
    { label: "Tableau Public", href: SITE.tableau, external: true, Icon: SiTableau }
  ].filter((item) => item.href);

  return (
    <footer className="rounded-t-3xl border-t border-white/10 dark:border-white/15 bg-footer text-[#a1a1aa] pt-14 pb-24 sm:py-16 px-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div>
              <h3 className="font-display font-normal text-xl tracking-[-0.015em] text-white">
                {SITE.name}
              </h3>
              <p className="text-sm font-normal text-[#a1a1aa] mt-0.5">
                {t(SITE.role)} @ {SITE.company}
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              {socials.map(({ label, href, external, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  aria-label={label}
                  title={label}
                  className={socialButtonClass}
                >
                  <Icon width={16} height={16} aria-hidden="true" />
                </a>
              ))}
              {SITE.email && (
                <a
                  href={`mailto:${SITE.email}`}
                  aria-label={ui.email}
                  title={ui.email}
                  className={socialButtonClass}
                >
                  <Mail size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white">
              {ui.quickLinks}
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm max-w-xs">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[#a1a1aa] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white">
              {ui.resources}
            </h3>
            <div className="space-y-2.5 text-sm text-[#a1a1aa]">
              <p className="inline-flex items-center gap-2">
                <MapPin size={14} aria-hidden="true" className="shrink-0 text-[#d4d4d8]" />
                <span>{t(SITE.location)}</span>
              </p>

              {SITE.resumeUrl && (
                <div>
                  <a
                    href={SITE.resumeUrl}
                    download={filename}
                    type="application/pdf"
                    onClick={onResumeClick}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                  >
                    {preparing ? (
                      <LoaderCircle size={14} aria-hidden="true" className="animate-spin text-[#d4d4d8]" />
                    ) : (
                      <Download size={14} aria-hidden="true" className="text-[#d4d4d8]" />
                    )}
                    <span>{ui.downloadResume}</span>
                  </a>
                </div>
              )}

              {SITE.repoUrl && (
                <div>
                  <a
                    href={SITE.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                  >
                    <ExternalLink size={14} aria-hidden="true" className="text-[#d4d4d8]" />
                    <span>{ui.sourceOnGithub}</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 text-center font-mono text-xs text-[#a1a1aa]">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {ui.allRightsReserved}
          </p>
        </div>
      </div>
    </footer>
  );
}
