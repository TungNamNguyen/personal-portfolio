import { Download, ExternalLink, LoaderCircle, Mail, MapPin } from "lucide-react";
import SiGithub from "~icons/simple-icons/github";
import FaLinkedin from "~icons/simple-icons/linkedin";
import SiTableau from "~icons/simple-icons/tableau";
import { NAV_ITEMS, SITE } from "../constants";
import { useResumeDownload } from "../resumeDownload";
import { useLang } from "../i18n";

const socialButtonClass =
  "flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-blue-400";

export default function Footer() {
  const { t, ui } = useLang();
  const { filename, preparing, onResumeClick } = useResumeDownload(SITE.resumeUrl);

  const socials = [
    { label: "GitHub", href: SITE.github, external: true, Icon: SiGithub },
    { label: "LinkedIn", href: SITE.linkedin, external: true, Icon: FaLinkedin },
    { label: "Tableau Public", href: SITE.tableau, external: true, Icon: SiTableau }
  ].filter((item) => item.href);

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-100/75 dark:bg-slate-950/50 py-12 px-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div>
              <h3 className="font-sans font-semibold text-lg tracking-tight text-slate-900 dark:text-white">
                {SITE.name}
              </h3>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-0.5">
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
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              {ui.quickLinks}
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm max-w-xs">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              {ui.resources}
            </h3>
            <div className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <p className="inline-flex items-center gap-2">
                <MapPin size={14} aria-hidden="true" className="shrink-0 text-blue-600 dark:text-blue-400" />
                <span>{t(SITE.location)}</span>
              </p>

              {SITE.resumeUrl && (
                <div>
                  <a
                    href={SITE.resumeUrl}
                    download={filename}
                    type="application/pdf"
                    onClick={onResumeClick}
                    className="inline-flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {preparing ? (
                      <LoaderCircle size={14} aria-hidden="true" className="animate-spin text-blue-600 dark:text-blue-400" />
                    ) : (
                      <Download size={14} aria-hidden="true" className="text-blue-600 dark:text-blue-400" />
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
                    className="inline-flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink size={14} aria-hidden="true" className="text-blue-600 dark:text-blue-400" />
                    <span>{ui.sourceOnGithub}</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 mt-10 pt-8 text-center font-mono text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {ui.allRightsReserved}
          </p>
        </div>
      </div>
    </footer>
  );
}
