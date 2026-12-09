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
      className="py-20 sm:py-24 px-4 bg-surface-subtle/75 border-y border-hairline-soft"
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
              className="group flex flex-col justify-between rounded-xl border border-hairline-soft bg-surface p-5 sm:p-6 shadow-whisper transition-colors duration-200 hover:border-hairline"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <Logo
                    source={cert.logo}
                    width={44}
                    height={44}
                    className="h-11 w-11 shrink-0 rounded-lg bg-[#0b2833] p-2 ring-1 ring-ink/10 dark:bg-surface-tonal"
                  />

                  <div className="min-w-0">
                    <span className="block text-sm font-medium text-ink-muted">
                      {cert.issuer}
                    </span>
                    <h3 className="text-base sm:text-lg font-medium text-ink leading-snug">
                      {cert.name}
                    </h3>
                  </div>
                </div>

                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent-tint px-3 py-1 text-xs font-medium text-accent transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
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
                    const cls = "inline-flex items-center gap-1.5 rounded-md border border-hairline-soft bg-surface-subtle px-2.5 py-1 font-mono text-xs text-ink-muted transition-colors hover:border-hairline hover:bg-surface-tonal hover:text-ink";
                    return (
                      <li key={k}>
                        {url ? (
                          <a href={url} target="_blank" rel="noreferrer" className={`${cls} focus:outline-none focus-visible:ring-2 focus-visible:ring-accent`}>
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
