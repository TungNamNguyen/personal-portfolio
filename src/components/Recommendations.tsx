import { motion, useReducedMotion } from "motion/react";
import { Quote, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { RECOMMENDATIONS } from "../constants";
import { useLang } from "../i18n";

export default function Recommendations() {
  const reduceMotion = useReducedMotion();
  const { t, ui, lang } = useLang();

  if (RECOMMENDATIONS.length === 0) return null;

  return (
    <section id="recommendations" className="py-20 sm:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle={ui.recommendationsSubtitle}>
          {ui.recommendations}
        </SectionHeading>

        <div className="space-y-6">
        {RECOMMENDATIONS.map((rec, i) => (
          // figure/blockquote/figcaption is the semantic pairing for a quotation
          // with its attribution.
          <motion.figure
            key={i}
            initial={reduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            whileHover={reduceMotion ? undefined : { y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: reduceMotion ? 0 : 0.4 }}
            className="relative rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm transition-[color,background-color,border-color,box-shadow] duration-200 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 dark:border-slate-700 dark:bg-slate-800 dark:shadow-none dark:hover:border-blue-900/50"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
              <blockquote
                lang={lang}
                className="relative space-y-4 text-base leading-relaxed text-slate-600 sm:flex-1 dark:text-slate-300"
              >
                {rec.paragraphs.map((paragraph, j) => (
                  <p key={j}>{t(paragraph)}</p>
                ))}
              </blockquote>

              <figcaption className="flex items-center gap-4 border-t border-slate-200 pt-5 sm:w-52 sm:shrink-0 sm:flex-col sm:items-start sm:gap-3 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 dark:border-slate-700">
                <Quote
                  aria-hidden="true"
                  size={28}
                  className="hidden text-blue-100 sm:block dark:text-blue-900/40"
                />

                {rec.photo ? (
                  <img
                    src={rec.photo}
                    alt=""
                    width={48}
                    height={48}
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-full object-cover ring-1 ring-slate-900/10 dark:ring-white/15"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-700 dark:bg-blue-900/25 dark:text-blue-300"
                  >
                    {rec.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                )}

                <div className="min-w-0">
                  {rec.url ? (
                    <a
                      href={rec.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-sm font-semibold text-slate-900 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:text-white dark:hover:text-blue-400 dark:focus-visible:ring-offset-slate-800"
                    >
                      {rec.name}
                      <ExternalLink size={13} aria-hidden="true" className="shrink-0 opacity-70" />
                    </a>
                  ) : (
                    <span className="font-semibold text-slate-900 dark:text-white">{rec.name}</span>
                  )}

                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                    {t(rec.title)} {ui.at} {rec.company}
                  </p>

                  {ui.translatedQuote && (
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-500">
                      {ui.translatedQuote}
                    </p>
                  )}
                </div>
              </figcaption>
            </div>
          </motion.figure>
        ))}
      </div>
      </div>
    </section>
  );
}
