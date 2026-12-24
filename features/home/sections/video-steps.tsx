import { videoSteps } from "../content";
import { SectionHeading } from "./section-heading";

/** Every pipeline step at once, for the AI Video page; the demo shows one at a time. */
export function VideoSteps() {
  return (
    <section aria-labelledby="video-steps-title" className="py-16 lg:py-20">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          id="video-steps-title"
          title="The full pipeline, step by step."
        />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {videoSteps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-[var(--home-ln)] bg-[var(--home-sf)] p-6 last:sm:col-span-2 last:lg:col-span-3"
            >
              <span className="text-xs font-bold text-[var(--home-cy)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-xs text-[var(--home-mu)]">{step.tool}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--home-mu)]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
