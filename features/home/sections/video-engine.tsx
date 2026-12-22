import { videoEngine } from "../content";
import { SectionHeading, WaveDivider } from "./section-heading";
import { VideoPipeline } from "./video-pipeline";

export function VideoEngine() {
  return (
    <section
      id="video"
      aria-labelledby="video-title"
      className="relative bg-[linear-gradient(180deg,#0E2548_0%,#0A1D3B_100%)] pt-24 pb-44"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          id="video-title"
          eyebrow={videoEngine.eyebrow}
          eyebrowClassName="text-[var(--home-amber)]"
          title={videoEngine.title}
        >
          <p>{videoEngine.body}</p>
        </SectionHeading>
        <ul className="mt-6 flex flex-wrap gap-2">
          {videoEngine.chips.map((chip, index) => (
            <li
              key={chip}
              className={
                index === 0
                  ? "rounded-full border border-[rgba(255,178,62,0.45)] bg-[rgba(255,178,62,0.18)] px-3.5 py-2 text-xs font-semibold text-[#FFD08A]"
                  : "rounded-full border border-[rgba(61,139,255,0.4)] bg-[rgba(0,194,255,0.1)] px-3.5 py-2 text-xs font-semibold text-[#8BE3FF]"
              }
            >
              {chip}
            </li>
          ))}
        </ul>
        <VideoPipeline />
      </div>
      <WaveDivider next="background" />
    </section>
  );
}
