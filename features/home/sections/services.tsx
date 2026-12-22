import {
  BarChart3,
  Code2,
  Headphones,
  Megaphone,
  PanelsTopLeft,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { aiServices, aiServicesIntro } from "../content";
import { SectionHeading, WaveDivider } from "./section-heading";

const icons: Record<(typeof aiServices)[number]["icon"], LucideIcon> = {
  support: Headphones,
  marketing: Megaphone,
  code: Code2,
  assistant: UserRound,
  admin: PanelsTopLeft,
  leads: BarChart3,
};

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative bg-[var(--home-sf)] pt-24 pb-44"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          id="services-title"
          eyebrow={aiServicesIntro.eyebrow}
          title={aiServicesIntro.title}
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aiServices.map((service) => {
            const Icon = icons[service.icon];
            return (
              <li
                key={service.title}
                className="rounded-2xl border border-[var(--home-ln)] bg-[var(--home-bg)] p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--home-bl)]"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-[var(--home-sf2)]">
                  <Icon
                    aria-hidden="true"
                    className="size-5 text-[var(--home-bl)]"
                  />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--home-mu)]">
                  {service.text}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
      <WaveDivider next="surface" />
    </section>
  );
}
