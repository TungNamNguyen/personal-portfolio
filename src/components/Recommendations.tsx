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
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: reduceMotion ? 0 : 0.4 }}
            className="relative rounded-xl border border-hairline-soft bg-surface p-6 sm:p-8 shadow-whisper"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
              <blockquote
                lang={lang}
                className="relative space-y-4 font-serif text-[17px] leading-[1.7] text-ink sm:flex-1"
              >
                {rec.paragraphs.map((paragraph, j) => (
                  <p key={j}>{t(paragraph)}</p>
                ))}
              </blockquote>

              <figcaption className="flex items-center gap-4 border-t border-hairline-soft pt-5 sm:w-52 sm:shrink-0 sm:flex-col sm:items-start sm:gap-3 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <Quote
                  aria-hidden="true"
                  size={24}
                  className="hidden text-hairline sm:block"
                />

                {rec.photo ? (
                  <img
                    src={rec.photo}
                    alt=""
                    width={48}
                    height={48}
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-full object-cover ring-1 ring-ink/10"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-tint font-medium text-accent"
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
                      className="inline-flex items-center gap-1 rounded-sm font-medium text-ink hover:text-accent hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                      {rec.name}
                      <ExternalLink size={13} aria-hidden="true" className="shrink-0 opacity-75" />
                    </a>
                  ) : (
                    <span className="font-medium text-ink">{rec.name}</span>
                  )}

                  <p className="mt-0.5 text-sm text-ink-muted">
                    {t(rec.title)} {ui.at} {rec.company}
                  </p>

                  {ui.translatedQuote && (
                    <p className="mt-1.5 text-xs text-ink-subtle">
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
