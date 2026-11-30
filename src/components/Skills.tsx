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
      className="py-20 sm:py-24 px-4 bg-slate-100/75 dark:bg-slate-800/35 border-y border-slate-200/70 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle={ui.skillsSubtitle}>
          {ui.technicalSkills}
        </SectionHeading>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          whileHover={reduceMotion ? undefined : { y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
          transition={{ duration: reduceMotion ? 0 : 0.3 }}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-[color,background-color,border-color,box-shadow] duration-200 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 sm:p-6 dark:border-slate-700 dark:bg-slate-800 dark:shadow-none dark:hover:border-blue-900/50"
        >
          <dl className="grid sm:grid-cols-[max-content_1fr]">
            {SKILL_CATEGORIES.map((category, i) => {
              const openRow = i === 0
                ? ""
                : "pt-5 border-t border-slate-200 dark:border-slate-700";
              const openPills = i === 0
                ? ""
                : "sm:pt-5 sm:border-t sm:border-slate-200 sm:dark:border-slate-700";

              return (
                <Fragment key={i}>
                  <dt
                    className={`flex items-center gap-2.5 pb-2 text-slate-900 sm:pr-8 ${i === last ? "sm:pb-0" : "sm:pb-5"} dark:text-white ${openRow}`}
                  >
                    <span className="shrink-0 text-blue-600 dark:text-blue-400">{category.icon}</span>
                    <span className="font-mono text-sm font-semibold uppercase tracking-wide">
                      {t(category.name)}
                    </span>
                  </dt>

                  <dd
                    className={`flex flex-wrap gap-2.5 ${i === last ? "" : "pb-5"} ${openPills}`}
                  >
                    {category.skills.map((skill, j) => {
                      const url = TECH_URLS[skill];
                      const cls = "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium border border-slate-200 dark:border-slate-600 hover:text-blue-600 dark:hover:text-blue-300 hover:border-blue-200 dark:hover:border-blue-900/50 transition-colors";
                      return url ? (
                        <a key={j} href={url} target="_blank" rel="noreferrer" className={cls}>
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
