import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  subtitle?: ReactNode;
};

/**
 * Centered section heading using Perplexity's editorial serif display scale
 * paired with a neutral sans subtitle.
 */
export default function SectionHeading({ children, subtitle }: Props) {
  return (
    <div className="text-center mb-12 sm:mb-16 space-y-3">
      <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] leading-[1.15] text-ink">
        {children}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-ink-muted max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
