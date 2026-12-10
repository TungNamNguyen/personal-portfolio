import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ExternalLink } from "lucide-react";
import SiGithub from "~icons/simple-icons/github";
import SectionHeading from "./SectionHeading";
import { PROJECTS, PROJECT_TAGS } from "../constants";
import type { ProjectTag } from "../constants";
import { useLang } from "../i18n";
import { TechIcon, TECH_URLS } from "../techIcons";
import { COVER_BG, ProjectCover } from "../projectCovers";

type Filter = ProjectTag | "featured" | "all";

const TAG_BADGE_STYLES: Record<ProjectTag, string> = {
  de: "border-brand/15 bg-brand-tint text-brand",
  bi: "border-success/15 bg-success-tint text-success",
  ml: "border-violet/15 bg-violet-tint text-violet"
};

export default function Projects() {
  const reduceMotion = useReducedMotion();
  const { t, ui } = useLang();
  const [filter, setFilter] = useState<Filter>("featured");

  const chips = useMemo(() => {
    const tags = Object.keys(PROJECT_TAGS) as ProjectTag[];
    return [
      {
        key: "featured" as Filter,
        label: ui.featured,
        count: PROJECTS.filter((project) => project.featured).length
      },
      ...tags.map((tag) => ({
        key: tag as Filter,
        label: t(PROJECT_TAGS[tag]),
        count: PROJECTS.filter((project) => project.tags.includes(tag)).length
      })),
      {
        key: "all" as Filter,
        label: ui.allProjects,
        count: PROJECTS.length
      }
    ].filter((chip) => chip.count > 0);
  }, [t, ui.featured, ui.allProjects]);

  const visible =
    filter === "all"
      ? PROJECTS
      : filter === "featured"
        ? PROJECTS.filter((project) => project.featured)
        : PROJECTS.filter((project) => project.tags.includes(filter));

  const gridClass =
    visible.length === 4
      ? "grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto"
      : visible.length <= 2
        ? "grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="projects" className="py-14 sm:py-20 lg:py-24 px-4 bg-canvas">
      <div className="max-w-7xl mx-auto">
        <SectionHeading subtitle={ui.projectsSubtitle}>
          {filter === "featured" ? ui.featuredProjects : ui.projects}
        </SectionHeading>

        <div
          role="group"
          aria-label={ui.filterProjects}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {chips.map((chip) => {
            const active = chip.key === filter;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => setFilter(chip.key)}
                aria-pressed={active}
                className={`inline-flex min-h-10 sm:min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-150 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                  active
                    ? "bg-primary text-on-primary shadow-card"
                    : "bg-surface-card text-muted border border-hairline hover:bg-surface hover:text-ink hover:border-control-border"
                }`}
              >
                {chip.label}
                <span
                  className={`font-mono text-xs tabular-nums ${
                    active ? "text-on-primary/80" : "text-muted-soft"
                  }`}
                >
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className={`grid ${gridClass} gap-6 lg:gap-8`}>
          {visible.map((project) => {
            const isGithub = project.link.includes("github.com");

            return (
              <motion.article
                key={project.title}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
                className="group flex flex-col overflow-hidden bg-surface border border-hairline rounded-2xl shadow-card cal-card-hover"
              >
                <div className="p-2 pb-0">
                  <div className={`relative aspect-[2/1] shrink-0 overflow-hidden rounded-xl border border-hairline ${COVER_BG} after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:ring-1 after:ring-inset after:ring-black/[0.04] dark:after:ring-white/[0.06]`}>
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                      aria-hidden="true"
                      className="block h-full w-full"
                    >
                      {project.image ? (
                        <img
                          src={project.image}
                          alt=""
                          width={project.imageSize?.[0]}
                          height={project.imageSize?.[1]}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.025] dark:brightness-[0.92] dark:contrast-[1.03]"
                        />
                      ) : (
                        <ProjectCover name={project.cover} />
                      )}
                    </a>
                  ) : project.image ? (
                    <img
                      src={project.image}
                      alt=""
                      width={project.imageSize?.[0]}
                      height={project.imageSize?.[1]}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.025] dark:brightness-[0.92] dark:contrast-[1.03]"
                    />
                  ) : (
                    <ProjectCover name={project.cover} />
                  )}
                  </div>
                </div>

                <div className={`flex flex-1 flex-col ${visible.length > 4 ? "p-5" : "p-6"}`}>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${TAG_BADGE_STYLES[tag]}`}
                      >
                        {t(PROJECT_TAGS[tag])}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-normal tracking-[-0.01em] mb-2.5 text-ink leading-snug">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-sm hover:text-brand hover:underline underline-offset-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>

                  <p className="text-body mb-6 text-sm leading-relaxed flex-1">
                    {t(project.description)}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((tech, j) => {
                      const url = TECH_URLS[tech];
                      const cls = "inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface-card border border-hairline text-body text-xs font-mono rounded-md transition-all duration-150 hover:-translate-y-[1px] hover:bg-surface hover:text-ink hover:border-control-border hover:shadow-card";
                      return url ? (
                        <a key={j} href={url} target="_blank" rel="noreferrer" className={`${cls} focus:outline-none focus-visible:ring-2 focus-visible:ring-brand`}>
                          <TechIcon name={tech} className="text-[13px]" />
                          {tech}
                        </a>
                      ) : (
                        <span key={j} className={cls}>
                          <TechIcon name={tech} className="text-[13px]" />
                          {tech}
                        </span>
                      );
                    })}
                  </div>

                  {project.link && (
                    <div className="pt-3 border-t border-hairline-soft">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${ui.open} ${project.title}`}
                        className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-surface-card border border-hairline px-4 py-2 text-sm font-semibold text-ink transition-all duration-150 hover:bg-primary hover:text-on-primary hover:border-primary active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      >
                        {isGithub ? (
                          <SiGithub width={15} height={15} aria-hidden="true" />
                        ) : (
                          <ExternalLink size={15} aria-hidden="true" />
                        )}
                        {isGithub ? ui.viewCode : ui.viewDashboard}
                      </a>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {filter === "featured" && PROJECTS.length > visible.length && (
          <div className="text-center mt-12">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-hairline bg-surface px-6 py-2.5 text-sm font-semibold text-ink shadow-card transition-all duration-150 hover:-translate-y-[1px] hover:bg-surface-card hover:border-control-border hover:shadow-card-hover active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              {ui.viewAllProjects} ({PROJECTS.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
