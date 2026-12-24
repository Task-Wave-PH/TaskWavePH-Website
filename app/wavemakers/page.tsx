import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageCta } from "@/components/layout/page-cta";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { waveEffect } from "@/features/home/content";
import { HowItWorks, Wavemakers } from "@/features/home/sections/wavemakers";
import { pageMetadata } from "@/lib/page-metadata";
import {
  getTrackedHref,
  type TrackingQuery,
} from "@/features/applications/tracking";

export const metadata = pageMetadata(
  "Meet the AI Wavemakers",
  "The people behind the agents. They build your agents, teach them how you work, check every output and keep making them better.",
  "/wavemakers",
);

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<TrackingQuery>;
}) {
  const query = await searchParams;
  return (
    <>
      <Header query={query} />
      <main id="main-content" className="home-dark overflow-x-clip">
        <Wavemakers page />
        <HowItWorks />
        <div className="bg-[var(--home-sf)]">
          <div className="mx-auto max-w-[1180px] space-y-16 px-5 py-16 sm:px-8 lg:py-20">
            <figure className="mx-auto max-w-3xl text-center">
              <blockquote className="text-xl font-semibold leading-snug sm:text-2xl">
                “{waveEffect.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm text-[var(--home-mu)]">
                {waveEffect.quoteBy}
              </figcaption>
            </figure>
            <PageCta query={query} />
            <p className="text-center text-sm text-[var(--home-mu)]">
              Looking for work instead?{" "}
              <Link
                href={getTrackedHref("/careers", query)}
                className={buttonVariants({
                  variant: "link",
                  className: "min-h-11 px-1",
                })}
              >
                See open roles
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer query={query} />
    </>
  );
}
