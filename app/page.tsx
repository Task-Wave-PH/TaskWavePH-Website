import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  getTrackedHref,
  type TrackingQuery,
} from "@/features/applications/tracking";
import { hero } from "@/features/home/content";
import { TeamSelectionProvider } from "@/features/home/team-selection";
import { Hero } from "@/features/home/sections/hero";
import { WaveEffect } from "@/features/home/sections/wave-effect";
import { Services } from "@/features/home/sections/services";
import { VideoEngine } from "@/features/home/sections/video-engine";
import { WaveOffice } from "@/features/home/sections/wave-office";
import { TeamExplorer } from "@/features/home/sections/team-explorer";
import { HowItWorks, Wavemakers } from "@/features/home/sections/wavemakers";
import { SavingsCalculator } from "@/features/home/sections/savings-calculator";
import { getSiteUrl } from "@/lib/env";
import { pageMetadata } from "@/lib/page-metadata";
import { companyStructuredData, serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata("AI-Powered Outsourcing Agency", hero.body, "/"),
  title: { absolute: "AI-Powered Outsourcing Agency | TaskWavePH" },
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<TrackingQuery>;
}) {
  const query = await searchParams;
  const enquiryHref = getTrackedHref("/business-enquiry", query);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(companyStructuredData(getSiteUrl())),
        }}
      />
      <Header query={query} variant="home" />
      <main id="main-content" className="home-dark overflow-x-clip">
        <Hero enquiryHref={enquiryHref} />
        <WaveEffect />
        <Services />
        <VideoEngine />
        <TeamSelectionProvider>
          <WaveOffice />
          <TeamExplorer />
        </TeamSelectionProvider>
        <Wavemakers />
        <HowItWorks />
        <SavingsCalculator enquiryHref={enquiryHref} />
      </main>
      <Footer query={query} />
    </>
  );
}
