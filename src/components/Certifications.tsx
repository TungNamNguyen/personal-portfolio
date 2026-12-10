import { motion, useReducedMotion } from "motion/react";
import { ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Logo from "./Logo";
import { CERTIFICATIONS } from "../constants";
import { useLang } from "../i18n";
import { TechIcon, TECH_URLS } from "../techIcons";

/**
 * Same card shape as Experience — a rounded border, a logo, the cert name,
 * tech pills, and a small "Verify" link. Nothing more.
 */
export default function Certifications() {
  const reduceMotion = useReducedMotion();
  const { ui } = useLang();

  return (
    <section
      id="certifications"
      className="py-14 sm:py-20 lg:py-24 px-4 bg-surface-soft border-y border-hairline-soft"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle={ui.certificationsSubtitle}>
          {ui.certifications}
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={i}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: reduceMotion ? 0 : 0.3 }}
              className="group flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-5 sm:p-6 shadow-card cal-card-hover"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <Logo
                    source={cert.logo}
                    width={44}
                    height={44}
                    className="h-11 w-11 shrink-0 rounded-lg bg-[#111111] p-2 ring-1 ring-hairline dark:bg-surface-card"
                  />

                  <div className="min-w-0">
                    <span className="block text-sm font-medium text-brand">
                      {cert.issuer}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-normal tracking-[-0.01em] text-ink leading-snug">
                      {cert.name}
                    </h3>
                  </div>
                </div>

                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-success/20 bg-success-tint px-3 py-1 text-xs font-medium text-success transition-all duration-150 hover:border-success/40 hover:opacity-90 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    {ui.verify}
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
              </div>

              {cert.skills && cert.skills.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {cert.skills.map((skill, k) => {
                    const url = TECH_URLS[skill];
                    const cls = "inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface-card px-2.5 py-1 font-mono text-xs text-body transition-all duration-150 hover:-translate-y-[1px] hover:border-control-border hover:bg-surface hover:text-ink hover:shadow-card";
                    return (
                      <li key={k}>
                        {url ? (
                          <a href={url} target="_blank" rel="noreferrer" className={`${cls} focus:outline-none focus-visible:ring-2 focus-visible:ring-brand`}>
                            <TechIcon name={skill} className="text-[13px]" />
                            {skill}
                          </a>
                        ) : (
                          <span className={cls}>
                            <TechIcon name={skill} className="text-[13px]" />
                            {skill}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
