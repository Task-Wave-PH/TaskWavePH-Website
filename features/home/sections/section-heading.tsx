import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  eyebrowClassName,
  className,
  page = false,
}: {
  /** The section opens its own page, so its title is the page heading. */
  page?: boolean;
  id: string;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  eyebrowClassName?: string;
  className?: string;
}) {
  const Title = page ? "h1" : "h2";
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
      <Title
        id={id}
        className={cn(
          "mt-3 text-[2rem] font-bold leading-[1.12] tracking-tight sm:text-[2.6rem]",
          page && "text-[2.3rem] leading-[1.12] sm:text-5xl sm:leading-[1.08]",
        )}
      >
        {title}
      </Title>
      {children ? (
        <div className="mt-4 leading-relaxed text-[var(--home-mu)]">
          {children}
        </div>
      ) : null}
    </div>
  );
}

const waveLayers = [
  {
    className: "home-wave-line h-[110px] opacity-45",
    path: "M0 55C240 5 480 105 720 55S1200 5 1440 55",
  },
  {
    className: "home-wave-mid h-[110px] opacity-[0.22]",
    path: "M0 70C180 20 360 20 540 60S900 110 1080 70S1350 20 1440 70V120H0Z",
  },
  {
    className: "home-wave-front h-[100px]",
    path: "M0 80C240 30 480 120 720 80S1200 30 1440 80V120H0Z",
  },
];

/**
 * The owner's drifting waves (decorative). The solid front wave takes the colour
 * of the section below, so one section flows into the next.
 */
export function WaveDivider({ next }: { next: "background" | "surface" }) {
  const fills = [
    "none",
    "var(--home-bl)",
    next === "surface" ? "var(--home-sf)" : "var(--home-bg)",
  ];
  return (
    <div
      aria-hidden="true"
      className="home-waves pointer-events-none absolute inset-x-0 -bottom-px h-[120px] overflow-hidden"
    >
      {waveLayers.map((layer, index) => (
        <svg
          key={layer.className}
          className={cn(
            "home-wave absolute bottom-0 left-0 w-[200%] max-w-none",
            layer.className,
          )}
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          fill={fills[index]}
          stroke={index === 0 ? "var(--home-cy)" : "none"}
          strokeWidth="2"
        >
          {/* Two identical halves make the loop seamless. */}
          <path d={layer.path} />
          <path d={layer.path} transform="translate(1440 0)" />
        </svg>
      ))}
    </div>
  );
}
