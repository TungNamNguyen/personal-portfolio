import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Download, LoaderCircle, Mail } from "lucide-react";
import SiGithub from "~icons/simple-icons/github";
import FaLinkedin from "~icons/simple-icons/linkedin";
import SiTableau from "~icons/simple-icons/tableau";
import { SITE } from "../constants";
import { useResumeDownload } from "../resumeDownload";
import { useLang } from "../i18n";

const buttonBase =
  "inline-flex w-full sm:w-auto items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-sm sm:text-base font-medium shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900";

const resumeClass = `${buttonBase} border border-slate-300 bg-white/80 text-slate-700 hover:bg-slate-100 hover:border-slate-400 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:border-slate-500`;

const SOCIALS = [
  { label: "GitHub", href: SITE.github, external: true, Icon: SiGithub },
  { label: "LinkedIn", href: SITE.linkedin, external: true, Icon: FaLinkedin },
  { label: "Tableau Public", href: SITE.tableau, external: true, Icon: SiTableau }
].filter((social) => social.href);

const socialLink =
  "flex h-10 w-10 items-center justify-center rounded-full text-slate-600 ring-1 ring-slate-900/10 bg-white/75 transition-all hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-600 hover:ring-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:bg-slate-800/75 dark:text-slate-300 dark:ring-white/15 dark:hover:bg-blue-950/60 dark:hover:text-blue-400 dark:hover:ring-blue-500/40 dark:focus-visible:ring-offset-slate-900";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const { t, ui } = useLang();
  const openTo = t(SITE.openTo);
  const { filename, preparing, onResumeClick } = useResumeDownload(SITE.resumeUrl);

  return (
    <section
      id="home"
      className="min-h-svh flex flex-col justify-center items-center px-4 pt-20 pb-10 sm:pt-24 sm:pb-16 bg-gradient-to-br from-slate-50 via-blue-50/40 to-slate-100 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950/35"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
        className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8"
      >
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            {ui.heroGreeting}
            <span className="text-blue-600 dark:text-blue-400">{SITE.name}</span>
          </h1>

          <p className="text-xl sm:text-2xl font-medium text-slate-600 dark:text-slate-300">
            {t(SITE.role)} @ {SITE.company}
          </p>

          {openTo && (
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {openTo}
              </span>
            </div>
          )}
        </div>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {t(SITE.bio)}
        </p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduceMotion ? 0 : 0.15 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            href="#projects"
            className={`${buttonBase} bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/20`}
          >
            {ui.viewMyWork}
          </motion.a>

          {SITE.resumeUrl && (
            <motion.a
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              href={SITE.resumeUrl}
              download={filename}
              type="application/pdf"
              onClick={onResumeClick}
              aria-busy={preparing}
              aria-label={preparing ? ui.preparingResume : undefined}
              className={`${resumeClass} ${preparing ? "cursor-wait" : ""}`}
            >
              {preparing ? (
                <LoaderCircle size={18} aria-hidden="true" className="animate-spin" />
              ) : (
                <Download size={18} aria-hidden="true" />
              )}
              {ui.downloadResume}
            </motion.a>
          )}
        </motion.div>

        <div className="flex justify-center items-center gap-4 pt-4">
          {SOCIALS.map(({ label, href, external, Icon }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              aria-label={label}
              title={label}
              className={socialLink}
            >
              <Icon width={18} height={18} aria-hidden="true" />
            </a>
          ))}
          {SITE.email && (
            <a
              href={`mailto:${SITE.email}`}
              aria-label={ui.email}
              title={ui.email}
              className={socialLink}
            >
              <Mail size={18} aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="pt-4 sm:pt-10">
          <a
            href="#about"
            aria-label={ui.aboutMe}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-400 hover:text-blue-600 dark:text-slate-500 dark:hover:text-blue-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <ArrowDown size={22} className={reduceMotion ? "" : "animate-bounce"} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
