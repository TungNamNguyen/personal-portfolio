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
    <section id="recommendations" className="py-14 sm:py-20 lg:py-24 px-4 bg-canvas">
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
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: reduceMotion ? 0 : 0.4 }}
            className="relative rounded-2xl border border-hairline bg-surface-card p-6 sm:p-8"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
              <blockquote
                lang={lang}
                className="relative space-y-4 font-sans text-base leading-relaxed text-body sm:flex-1"
              >
                {rec.paragraphs.map((paragraph, j) => (
                  <p key={j}>{t(paragraph)}</p>
                ))}
              </blockquote>

              <figcaption className="flex items-center gap-4 border-t border-hairline pt-5 sm:w-52 sm:shrink-0 sm:flex-col sm:items-start sm:gap-3 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <Quote
                  aria-hidden="true"
                  size={24}
                  className="hidden text-muted-soft/45 sm:block"
                />

                {rec.photo ? (
                  <img
                    src={rec.photo}
                    alt=""
                    width={48}
                    height={48}
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-full object-cover ring-1 ring-hairline"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface font-semibold text-ink ring-1 ring-hairline"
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
                      className="inline-flex items-center gap-1 rounded-sm font-semibold text-ink hover:text-brand hover:underline underline-offset-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card"
                    >
                      {rec.name}
                      <ExternalLink size={13} aria-hidden="true" className="shrink-0 opacity-65" />
                    </a>
                  ) : (
                    <span className="font-semibold text-ink">{rec.name}</span>
                  )}

                  <p className="mt-0.5 text-sm text-muted">
                    {t(rec.title)} {ui.at} {rec.company}
                  </p>

                  {ui.translatedQuote && (
                    <p className="mt-1.5 text-xs text-muted-soft">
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
