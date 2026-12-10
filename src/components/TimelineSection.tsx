import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Award, Calendar, ExternalLink, MapPin } from "lucide-react";
import Logo from "./Logo";
import type { LogoSource } from "./Logo";
import { TechIcon, TECH_URLS } from "../techIcons";
import { useLang } from "../i18n";
import type { Text } from "../i18n";

/** Shared by the stat labels and the grades heading so the two align in weight. */
const statLabelClass =
  "text-xs font-medium tracking-[0.02em] text-muted-soft";

export type TimelineEntry = {
  /** Job title or degree. */
  title: Text;
  /** Company or school. */
  subtitle: Text;
  /** Company/school homepage. Omit to render the name as plain text. */
  url?: string;
  /**
   * The company/school mark: an inlined SVG component, or a path under
   * public/icons for the raster ones. Falls back to the section's generic icon.
   */
  logo?: LogoSource;
  /**
   * True when the artwork is an opaque tile rather than a mark on transparency.
   * Those bleed to the tile edge; padding them inside a white square would read
   * as a box inside a box.
   */
  logoFill?: boolean;
  /**
   * True for brands whose only mark is a wide wordmark. Squaring those crushes
   * the lettering, so the tile keeps its natural ratio and grows sideways
   * instead — the artwork must already carry its own ground.
   */
  logoWide?: boolean;
  location: Text;
  /**
   * One line on what the employer does. Carried only for companies a reader is
   * unlikely to recognise — it frames the achievements without competing with
   * them, so it stays muted and rides the location line rather than taking one
   * of its own.
   */
  companyNote?: Text;
  period: Text;
  /** Marks the ongoing role so it reads at a glance. */
  current?: boolean;
  /**
   * One sentence on what the role was. The CV download carries the numbered
   * achievements, so the card stays a summary a reader takes in at a glance
   * rather than a second copy of the résumé.
   */
  summary?: Text;
  /**
   * The stack the role was actually worked in. Names must match the keys in
   * `techIcons`, so the same tool is drawn the same way here, under Skills, and
   * on a project card.
   */
  tech?: string[];
  /*
    Study entries carry facts of three different kinds, and flattening all of
    them into one bullet list makes the reader parse every line to find the one
    they wanted. Each kind gets its own shape instead: figures to compare,
    honours to notice, subject results to scan.
  */
  /** Headline figures — the label is the question, the value is the answer. */
  stats?: { label: Text; value: Text }[];
  /**
   * Scholarships and honours, lifted out so they are not buried in a list.
   * `title` names the award, `value` says what it was actually worth — the
   * second is what the card leads with visually.
   */
  awards?: { title: Text; value?: Text }[];
  /** Per-subject results, as badges rather than a comma-separated sentence. */
  grades?: { heading: Text; items: { subject: Text; grade: Text }[] };
};

type Props = {
  /** Small icon standing in for a company/school logo. */
  subtitleIcon: ReactNode;
  entries: TimelineEntry[];
};

/** Card list shared by the Experience and Education tabs. */
export function TimelineList({ subtitleIcon, entries }: Props) {
  const reduceMotion = useReducedMotion();
  const { t, ui } = useLang();

  return (
    <div className="space-y-5">
      {entries.map((entry, i) => (
        <motion.article
          key={i}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.3 }}
          className="group rounded-2xl border border-hairline bg-surface p-5 sm:p-6 shadow-card cal-card-hover"
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-x-6 gap-y-3">
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                {entry.logo ? (
                  <Logo
                    source={entry.logo}
                    width={entry.logoWide ? 118 : 44}
                    height={44}
                    fill={entry.logoFill}
                    className={`h-11 shrink-0 rounded-lg ring-1 ring-hairline dark:ring-white/20 ${
                      entry.logoWide
                        ? "w-auto object-contain"
                        : entry.logoFill
                          ? "w-11 object-cover"
                          : "w-11 bg-white object-contain p-1.5"
                    }`}
                  />
                ) : (
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-brand-tint text-brand">
                    {subtitleIcon}
                  </span>
                )}

                {entry.url ? (
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-sm text-lg font-semibold text-brand hover:underline underline-offset-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    {t(entry.subtitle)}
                    <ExternalLink size={13} aria-hidden="true" className="shrink-0 opacity-75" />
                  </a>
                ) : (
                  <span className="text-lg font-semibold text-brand">
                    {t(entry.subtitle)}
                  </span>
                )}

                <span aria-hidden="true" className="hidden text-muted-soft sm:inline">
                  •
                </span>

                <h3 className="font-display text-lg font-normal tracking-[-0.01em] text-ink">{t(entry.title)}</h3>

                {entry.current && (
                  <span className="rounded-full border border-success/20 bg-success-tint px-2.5 py-0.5 text-xs font-medium text-success">
                    {ui.current}
                  </span>
                )}
              </div>

              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={14} aria-hidden="true" className="shrink-0" />
                  {t(entry.location)}
                </span>
                {entry.companyNote && (
                  <>
                    <span aria-hidden="true" className="hidden text-muted-soft sm:inline">
                      •
                    </span>
                    <span>{t(entry.companyNote)}</span>
                  </>
                )}
              </p>
            </div>

            <span className="inline-flex self-start shrink-0 items-center gap-1.5 rounded-full bg-surface-card border border-hairline px-3 py-1 font-mono text-xs text-muted">
              <Calendar size={13} aria-hidden="true" className="shrink-0" />
              {t(entry.period)}
            </span>
          </div>

          {entry.summary && (
            <p className="mt-4 max-w-[70ch] text-sm sm:text-base leading-relaxed text-body">
              {t(entry.summary)}
            </p>
          )}

          {entry.tech && entry.tech.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {entry.tech.map((tech, k) => {
                const url = TECH_URLS[tech];
                const cls = "inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface-card px-2.5 py-1 font-mono text-xs text-body transition-all duration-150 hover:-translate-y-[1px] hover:border-control-border hover:bg-surface hover:text-ink hover:shadow-card";
                return (
                  <li key={k}>
                    {url ? (
                      <a href={url} target="_blank" rel="noreferrer" className={`${cls} focus:outline-none focus-visible:ring-2 focus-visible:ring-brand`}>
                        <TechIcon name={tech} className="text-[13px]" />
                        {tech}
                      </a>
                    ) : (
                      <span className={cls}>
                        <TechIcon name={tech} className="text-[13px]" />
                        {tech}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {entry.stats && entry.stats.length > 0 && (
            <dl className="mt-5 flex flex-wrap items-start gap-x-10 gap-y-4">
              {entry.stats.map((stat, k) => (
                <div key={k}>
                  <dt className={statLabelClass}>{t(stat.label)}</dt>
                  <dd className="mt-1 text-lg font-semibold leading-none tabular-nums text-ink">
                    {t(stat.value)}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {entry.awards && entry.awards.length > 0 && (
            <ul className="mt-5 space-y-2">
              {entry.awards.map((award, k) => (
                <li
                  key={k}
                  className="flex items-start gap-3 rounded-lg border border-amber/20 bg-amber-tint px-4 py-3"
                >
                  <Award
                    size={17}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-amber"
                  />
                  <div className="min-w-0">
                    <p className="text-sm leading-snug text-body">
                      {t(award.title)}
                    </p>
                    {award.value && (
                      <p className="mt-0.5 text-base font-semibold leading-snug text-ink">
                        {t(award.value)}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {entry.grades && entry.grades.items.length > 0 && (
            <div className="mt-5">
              <p className={statLabelClass}>{t(entry.grades.heading)}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {entry.grades.items.map((item, k) => (
                  <li
                    key={k}
                    className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface-card py-1 pl-3 pr-1.5 text-sm text-body"
                  >
                    {t(item.subject)}
                    <span className="rounded-md bg-surface px-1.5 py-0.5 font-mono text-xs font-semibold text-ink ring-1 ring-hairline">
                      {t(item.grade)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.article>
      ))}
    </div>
  );
}
