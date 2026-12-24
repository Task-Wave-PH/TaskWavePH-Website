import { cn } from "@/lib/utils";
import { howItWorks, wavemakers } from "../content";
import { SectionHeading, WaveDivider } from "./section-heading";

export function Wavemakers({ page = false }: { page?: boolean }) {
  return (
    <section
      id="wavemakers"
      aria-labelledby="wavemakers-title"
      className={cn("relative pb-44", page ? "pt-12 lg:pt-20" : "pt-24")}
    >
      <div className="mx-auto grid max-w-[1180px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
        <SectionHeading
          page={page}
          id="wavemakers-title"
          eyebrow={wavemakers.eyebrow}
          title={wavemakers.title}
        >
          <p>{wavemakers.body}</p>
        </SectionHeading>
        <ol className="space-y-3">
          {wavemakers.cards.map((card, index) => (
            <li
              key={card.title}
              className="flex gap-4 rounded-2xl border border-[var(--home-ln)] bg-[var(--home-sf)] p-5"
            >
              <span className="grid size-9 flex-none place-items-center rounded-lg bg-primary text-sm font-bold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block font-semibold">{card.title}</span>
                <span className="mt-1 block text-sm text-[var(--home-mu)]">
                  {card.text}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className="mx-auto mt-24 max-w-[1180px] px-5 sm:px-8">
        <h2
          id="split-title"
          className="mx-auto max-w-2xl text-center text-[2rem] font-bold leading-[1.12] tracking-tight sm:text-[2.6rem]"
        >
          {wavemakers.splitTitle}
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-primary p-6 text-white">
            <h3 className="text-lg font-semibold text-white">
              {wavemakers.aiTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {wavemakers.aiHandles.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--home-ln)] bg-[var(--home-sf)] p-6">
            <h3 className="text-lg font-semibold">{wavemakers.youTitle}</h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--home-mu)]">
              {wavemakers.youHandle.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <WaveDivider next="surface" />
    </section>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how"
      aria-labelledby="how-title"
      className="relative bg-[var(--home-sf)] pt-24 pb-44"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          id="how-title"
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
        />
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {howItWorks.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-[var(--home-ln)] bg-white/[0.03] p-6"
            >
              <span className="text-xs font-bold text-[var(--home-cy)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--home-mu)]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
      <WaveDivider next="surface" />
    </section>
  );
}
