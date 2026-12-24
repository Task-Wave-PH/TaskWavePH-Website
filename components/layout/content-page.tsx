import type { ReactNode } from "react";
import { Header } from "./header";
import { MotionReveal } from "./motion-reveal";
import { Footer } from "./footer";
import { PageCta } from "./page-cta";
import { WaveDivider } from "@/features/home/sections/section-heading";
import type { TrackingQuery } from "@/features/applications/tracking";

export function ContentPage({
  query,
  eyebrow,
  title,
  description,
  children,
  audience = "business",
  showCta = true,
}: {
  query: TrackingQuery;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  audience?: "business" | "applicant";
  showCta?: boolean;
}) {
  return (
    <>
      <Header query={query} audience={audience} />
      <main id="main-content">
        <section className="relative overflow-hidden bg-secondary pb-24">
          <MotionReveal className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8 sm:py-16 lg:py-20">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              {eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          </MotionReveal>
          <WaveDivider next="background" />
        </section>
        <div className="mx-auto max-w-[1180px] space-y-10 px-5 py-10 sm:space-y-16 sm:px-8 sm:py-16 lg:space-y-20 lg:py-20">
          {children}
          {showCta && <PageCta query={query} audience={audience} />}
        </div>
      </main>
      <Footer query={query} />
    </>
  );
}
