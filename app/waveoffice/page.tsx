import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageCta } from "@/components/layout/page-cta";
import { WaveOffice } from "@/features/home/sections/wave-office";
import { TeamExplorer } from "@/features/home/sections/team-explorer";
import { TeamSelectionProvider } from "@/features/home/team-selection";
import { pageMetadata } from "@/lib/page-metadata";
import type { TrackingQuery } from "@/features/applications/tracking";

export const metadata = pageMetadata(
  "Inside the WaveOffice",
  "This is a live look at how we run. AI agents move between desks, pass work to each other and only call a Wavemaker when a human decision is needed.",
  "/waveoffice",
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
        <TeamSelectionProvider>
          <WaveOffice page />
          <TeamExplorer />
        </TeamSelectionProvider>
        <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:py-20">
          <PageCta query={query} />
        </div>
      </main>
      <Footer query={query} />
    </>
  );
}
