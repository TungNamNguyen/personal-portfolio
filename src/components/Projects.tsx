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
    <section id="projects" className="py-20 sm:py-24 px-4">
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
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-slate-900 hover:ring-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700 dark:hover:text-white dark:hover:ring-slate-600"
                }`}
              >
                {chip.label}
                <span
                  className={`font-mono text-xs tabular-nums ${
                    active ? "text-blue-100" : "text-slate-400 dark:text-slate-500"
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
                whileHover={reduceMotion ? undefined : { y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
                className="group flex flex-col overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 dark:hover:shadow-none hover:border-blue-300 dark:hover:border-blue-900/50 transition-[color,background-color,border-color,box-shadow] duration-200"
              >
                <div className={`aspect-video shrink-0 overflow-hidden border-b border-slate-100 dark:border-slate-700 ${COVER_BG}`}>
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
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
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
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <ProjectCover name={project.cover} />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                      >
                        {t(PROJECT_TAGS[tag])}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold mb-2.5 text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-sm hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm leading-relaxed flex-1">
                    {t(project.description)}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((tech, j) => {
                      const url = TECH_URLS[tech];
                      const cls = "inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-mono rounded-md group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors";
                      return url ? (
                        <a key={j} href={url} target="_blank" rel="noreferrer" className={cls}>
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
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-700/70">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${ui.open} ${project.title}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-600 dark:bg-slate-700/50 dark:text-slate-200 dark:hover:border-blue-500/40 dark:hover:bg-blue-900/30 dark:hover:text-blue-300"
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
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-6 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-600 dark:hover:border-blue-500/40 dark:hover:text-blue-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {ui.viewAllProjects} ({PROJECTS.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
