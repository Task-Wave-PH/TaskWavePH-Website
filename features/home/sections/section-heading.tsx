import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  eyebrowClassName,
  className,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  eyebrowClassName?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "text-xs font-semibold tracking-[0.18em] text-[var(--home-bl)]",
            eyebrowClassName,
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="mt-3 text-[2rem] font-bold leading-[1.12] tracking-tight sm:text-[2.6rem]"
      >
        {title}
      </h2>
      {children ? (
        <div className="mt-4 leading-relaxed text-[var(--home-mu)]">
          {children}
        </div>
      ) : null}
    </div>
  );
}

/** One coordinated wave divider per section boundary (decorative). */
export function WaveDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 h-16 overflow-hidden",
        flip && "rotate-180",
      )}
    >
      <svg
        className="home-wave h-full w-[200%]"
        viewBox="0 0 2880 64"
        preserveAspectRatio="none"
      >
        <path
          d="M0 32 Q360 0 720 32 T1440 32 T2160 32 T2880 32 V64 H0Z"
          fill="rgba(74,147,255,0.14)"
        />
        <path
          d="M0 40 Q360 12 720 40 T1440 40 T2160 40 T2880 40"
          fill="none"
          stroke="rgba(0,194,255,0.35)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
