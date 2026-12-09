import { motion, useReducedMotion } from "motion/react";
import { ChartNoAxesCombined, Database, GitBranch } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { useLang } from "../i18n";

export default function About() {
  const reduceMotion = useReducedMotion();
  const { ui } = useLang();

  const pillars = [
    {
      Icon: GitBranch,
      title: ui.pillarEngineeringTitle,
      description: ui.pillarEngineeringDesc
    },
    {
      Icon: Database,
      title: ui.pillarModelingTitle,
      description: ui.pillarModelingDesc
    },
    {
      Icon: ChartNoAxesCombined,
      title: ui.pillarBiTitle,
      description: ui.pillarBiDesc
    }
  ];

  return (
    <section id="about" className="py-20 sm:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle={ui.aboutSubtitle}>{ui.aboutMe}</SectionHeading>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: reduceMotion ? 0 : 0.35 }}
            className="space-y-6"
          >
            <p className="text-ink-muted leading-relaxed text-base">
              {ui.aboutParagraph1}
            </p>
            <p className="text-ink-muted leading-relaxed text-base">
              {ui.aboutParagraph2}
            </p>
          </motion.div>

          <div className="grid gap-5">
            {pillars.map(({ Icon, title, description }, index) => (
              <motion.div
                key={index}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : index * 0.06 }}
                className="rounded-xl border border-hairline-soft bg-surface p-6 shadow-whisper transition-colors hover:border-hairline"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline-soft bg-surface-subtle text-ink">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-ink mb-1.5">
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
