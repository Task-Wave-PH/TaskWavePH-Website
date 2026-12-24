import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageCta } from "@/components/layout/page-cta";
import { VideoEngine } from "@/features/home/sections/video-engine";
import { VideoSteps } from "@/features/home/sections/video-steps";
import { pageMetadata } from "@/lib/page-metadata";
import type { TrackingQuery } from "@/features/applications/tracking";

export const metadata = pageMetadata(
  "AI Video Engine",
  "Our AI Video Editor finds what's trending, writes the hook, voices it, edits it, checks it and schedules it. You only pick the winners.",
  "/ai-video",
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
        <VideoEngine page />
        <VideoSteps />
        <div className="mx-auto max-w-[1180px] px-5 pb-16 sm:px-8 lg:pb-20">
          <PageCta query={query} service="AI Marketing and Content" />
        </div>
      </main>
      <Footer query={query} />
    </>
  );
}
