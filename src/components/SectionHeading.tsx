import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  subtitle?: ReactNode;
};

/**
 * Centered section heading using Cal.com's geometric display scale
 * (weight 600, tight negative tracking) paired with a neutral muted subtitle.
 */
export default function SectionHeading({ children, subtitle }: Props) {
  return (
    <div className="text-center mb-10 sm:mb-14 space-y-3">
      <h2 className="font-display text-3xl sm:text-[42px] font-normal tracking-[-0.02em] leading-[1.08] text-ink">
        {children}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
