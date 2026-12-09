import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Download, LoaderCircle, Mail } from "lucide-react";
import SiGithub from "~icons/simple-icons/github";
import FaLinkedin from "~icons/simple-icons/linkedin";
import SiTableau from "~icons/simple-icons/tableau";
import { SITE } from "../constants";
import { useResumeDownload } from "../resumeDownload";
import { useLang } from "../i18n";

const buttonBase =
  "inline-flex w-full sm:w-auto min-h-12 items-center justify-center gap-2 px-7 py-3 rounded-xl text-sm sm:text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const resumeClass = `${buttonBase} border border-control-border bg-surface text-ink hover:bg-surface-subtle hover:border-ink`;

const SOCIALS = [
  { label: "GitHub", href: SITE.github, external: true, Icon: SiGithub },
  { label: "LinkedIn", href: SITE.linkedin, external: true, Icon: FaLinkedin },
  { label: "Tableau Public", href: SITE.tableau, external: true, Icon: SiTableau }
].filter((social) => social.href);

const socialLink =
  "flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full text-ink-muted border border-hairline bg-surface transition-colors hover:bg-surface-subtle hover:text-ink hover:border-control-border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const { t, ui } = useLang();
  const openTo = t(SITE.openTo);
  const { filename, preparing, onResumeClick } = useResumeDownload(SITE.resumeUrl);

  return (
    <section
      id="home"
      className="min-h-svh flex flex-col justify-center items-center px-4 pt-20 pb-10 sm:pt-24 sm:pb-16 bg-canvas"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.4 }}
        className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8"
      >
        <div className="space-y-4">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.015em] text-ink leading-[1.08]">
            {ui.heroGreeting}
            <span className="text-accent">{SITE.name}</span>
          </h1>

          <p className="text-lg sm:text-2xl font-normal text-ink-muted">
            {t(SITE.role)} @ {SITE.company}
          </p>

          {openTo && (
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-tint px-3 py-1 text-xs font-medium text-accent">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                {openTo}
              </span>
            </div>
          )}
        </div>

        <p className="text-base sm:text-lg text-ink-muted max-w-2xl mx-auto leading-relaxed">
          {t(SITE.bio)}
        </p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduceMotion ? 0 : 0.12 }}
          className="flex flex-col sm:flex-row gap-3.5 justify-center items-center"
        >
          <motion.a
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            href="#projects"
            className={`${buttonBase} bg-primary text-on-primary hover:opacity-90`}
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-subtle hover:text-ink hover:translate-y-0.5 transition-[color,transform] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <ArrowDown size={20} aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
