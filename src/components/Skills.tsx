import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import SectionHeading from "./SectionHeading";
import { SKILL_CATEGORIES } from "../constants";
import { useLang } from "../i18n";
import { TechIcon, TECH_URLS } from "../techIcons";

/**
 * One card, holding a definition list.
 * Preserves the exact existing skill-pill template and hyperlink behavior,
 * framed inside the alternating section band of the redesigned layout.
 */
export default function Skills() {
  const reduceMotion = useReducedMotion();
  const { t, ui } = useLang();
  const last = SKILL_CATEGORIES.length - 1;

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 px-4 bg-surface-subtle/75 border-y border-hairline-soft"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle={ui.skillsSubtitle}>
          {ui.technicalSkills}
        </SectionHeading>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduceMotion ? 0 : 0.3 }}
          className="rounded-xl border border-hairline-soft bg-surface p-5 shadow-whisper sm:p-6"
        >
          <dl className="grid sm:grid-cols-[max-content_1fr]">
            {SKILL_CATEGORIES.map((category, i) => {
              const openRow = i === 0
                ? ""
                : "pt-5 border-t border-hairline-soft";
              const openPills = i === 0
                ? ""
                : "sm:pt-5 sm:border-t sm:border-hairline-soft";

              return (
                <Fragment key={i}>
                  <dt
                    className={`flex items-center gap-2.5 pb-2 text-ink sm:pr-8 ${i === last ? "sm:pb-0" : "sm:pb-5"} ${openRow}`}
                  >
                    <span className="shrink-0 text-accent">{category.icon}</span>
                    <span className="font-sans text-sm font-medium">
                      {t(category.name)}
                    </span>
                  </dt>

                  <dd
                    className={`flex flex-wrap gap-2.5 ${i === last ? "" : "pb-5"} ${openPills}`}
                  >
                    {category.skills.map((skill, j) => {
                      const url = TECH_URLS[skill];
                      const cls = "flex items-center gap-2 px-3 py-1.5 rounded-md bg-surface-subtle text-ink text-sm font-normal border border-hairline-soft hover:bg-surface-tonal hover:border-hairline transition-colors";
                      return url ? (
                        <a key={j} href={url} target="_blank" rel="noreferrer" className={`${cls} focus:outline-none focus-visible:ring-2 focus-visible:ring-accent`}>
                          <TechIcon name={skill} />
                          {skill}
                        </a>
                      ) : (
                        <span key={j} className={cls}>
                          <TechIcon name={skill} />
                          {skill}
                        </span>
                      );
                    })}
                  </dd>
                </Fragment>
              );
            })}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
