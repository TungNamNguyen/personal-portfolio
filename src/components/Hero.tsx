import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Download, LoaderCircle, Mail } from "lucide-react";
import SiGithub from "~icons/simple-icons/github";
import FaLinkedin from "~icons/simple-icons/linkedin";
import SiTableau from "~icons/simple-icons/tableau";
import { SITE } from "../constants";
import { useResumeDownload } from "../resumeDownload";
import { useLang } from "../i18n";

const buttonBase =
  "inline-flex w-full sm:w-auto min-h-11 items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold transition-all duration-150 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const resumeClass = `${buttonBase} border border-hairline bg-surface text-ink shadow-card hover:-translate-y-[1px] hover:bg-surface-card hover:border-control-border hover:shadow-card-hover active:translate-y-0`;

const SOCIALS = [
  { label: "GitHub", href: SITE.github, external: true, Icon: SiGithub },
  { label: "LinkedIn", href: SITE.linkedin, external: true, Icon: FaLinkedin },
  { label: "Tableau Public", href: SITE.tableau, external: true, Icon: SiTableau }
].filter((social) => social.href);

const socialLink =
  "flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full text-muted border border-hairline bg-surface shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-card hover:text-ink hover:border-control-border hover:shadow-card-hover active:translate-y-0 active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const { t, ui } = useLang();
  const openTo = t(SITE.openTo);
  const { filename, preparing, onResumeClick } = useResumeDownload(SITE.resumeUrl);

  return (
    <section
      id="home"
      className="flex flex-col justify-center items-center px-4 pt-28 pb-14 sm:pt-32 sm:pb-20 lg:py-24 lg:min-h-svh bg-canvas"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.4 }}
        className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-7"
      >
        <div className="space-y-3.5">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-normal tracking-[-0.015em] text-ink leading-[1.06]">
            {ui.heroGreeting}
            <span className="text-brand">{SITE.name}</span>
          </h1>

          <p className="text-lg sm:text-xl font-semibold text-body tracking-[-0.01em]">
            {t(SITE.role)} <span className="font-normal text-muted">@</span> {SITE.company}
          </p>

          {openTo && (
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success-tint px-3 py-1 text-xs font-medium text-success">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-success" />
                {openTo}
              </span>
            </div>
          )}
        </div>

        <p className="text-[15px] sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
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
            className={`${buttonBase} bg-primary text-on-primary cal-btn-primary hover:-translate-y-[1px] hover:bg-primary-hover hover:shadow-card-hover active:translate-y-0`}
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

        <div className="pt-4 sm:pt-8">
          <a
            href="#about"
            aria-label={ui.aboutMe}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-soft hover:text-ink hover:translate-y-0.5 transition-[color,transform] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <ArrowDown size={20} aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
