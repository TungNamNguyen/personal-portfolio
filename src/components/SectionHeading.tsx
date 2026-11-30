import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  subtitle?: ReactNode;
};

/**
 * Centered section heading adapted from the Figma template using the
 * portfolio's slate/blue typography scale.
 */
export default function SectionHeading({ children, subtitle }: Props) {
  return (
    <div className="text-center mb-12 sm:mb-16 space-y-3">
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
        {children}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
