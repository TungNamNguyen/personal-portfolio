import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Building, GraduationCap } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import SectionHeading from "./SectionHeading";
import { TimelineList } from "./TimelineSection";
import { EDUCATION, EXPERIENCE } from "../constants";
import { useLang } from "../i18n";

type TabKey = "experience" | "education";

export default function Experience() {
  const { ui } = useLang();
  const reduceMotion = useReducedMotion();
  const tabRefs = useRef<Record<TabKey, HTMLButtonElement | null>>({
    experience: null,
    education: null
  });
  const [activeTab, setActiveTab] = useState<TabKey>(() =>
    typeof window !== "undefined" && window.location.hash === "#education"
      ? "education"
      : "experience"
  );

  // Support #education deep links smoothly inside the unified section.
  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#education") {
        setActiveTab("education");
        document.getElementById("experience")?.scrollIntoView();
      }
    };
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const tabs: { key: TabKey; label: string; count: number; Icon: typeof Building }[] = [
    { key: "experience", label: ui.experience, count: EXPERIENCE.length, Icon: Building },
    { key: "education", label: ui.education, count: EDUCATION.length, Icon: GraduationCap }
  ];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = tabs[nextIndex].key;
    setActiveTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 px-4 bg-slate-100/75 dark:bg-slate-800/35 border-y border-slate-200/70 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle={ui.experienceSubtitle}>
          {ui.experienceAndEducation}
        </SectionHeading>

        <div
          role="tablist"
          aria-label={ui.experienceAndEducation}
          className="grid grid-cols-2 max-w-md mx-auto mb-10 rounded-xl bg-slate-200/80 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700"
        >
          {tabs.map(({ key, label, count, Icon }, index) => {
            const selected = activeTab === key;
            return (
              <button
                key={key}
                ref={(el) => {
                  tabRefs.current[key] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${key}`}
                tabIndex={selected ? 0 : -1}
                aria-selected={selected}
                aria-controls={`panel-${key}`}
                onClick={() => setActiveTab(key)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg px-2.5 sm:px-4 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  selected
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "experience-tab-indicator"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-slate-700"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2">
                  <Icon size={16} aria-hidden="true" />
                  <span>{label}</span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      selected
                        ? "text-blue-500/80 dark:text-blue-300/80"
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
        >
          {activeTab === "experience" ? (
            <TimelineList subtitleIcon={<Building size={18} />} entries={EXPERIENCE} />
          ) : (
            <TimelineList subtitleIcon={<GraduationCap size={18} />} entries={EDUCATION} />
          )}
        </div>
      </div>
    </section>
  );
}
