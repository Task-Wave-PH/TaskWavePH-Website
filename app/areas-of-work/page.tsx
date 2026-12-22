import { ServiceImage } from "@/components/layout/service-image";
import Link from "next/link";
import { ArrowUpRight, Bot, Check, UserRound } from "lucide-react";
import { MotionReveal } from "@/components/layout/motion-reveal";
import { ContentPage } from "@/components/layout/content-page";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import {
  getTrackedHref,
  type TrackingQuery,
} from "@/features/applications/tracking";
import { serviceDetails } from "@/features/service-content";
import { aiServicesIntro, hero, wavemakers } from "@/features/home/content";
import { pageMetadata } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata(
  "AI-Powered Outsourcing Services",
  "Customer support, marketing, web development, virtual assistance, admin and lead generation, run by AI agents and checked by people.",
  "/areas-of-work",
);
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<TrackingQuery>;
}) {
  const query = await searchParams;
  return (
    <ContentPage
      query={query}
      eyebrow="AI-powered services"
      title={aiServicesIntro.title}
      description={hero.body}
    >
      <nav aria-label="Jump to a service" className="flex flex-wrap gap-2">
        {serviceDetails.map(({ id, title }) => (
          <Link
            key={id}
            href={`#${id}`}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "min-h-11 h-auto whitespace-normal px-4 py-3 text-left",
            )}
          >
            {title}
          </Link>
        ))}
      </nav>
      <div className="space-y-12 sm:space-y-16">
        {serviceDetails.map(({ id, title, image, text }, index) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-title`}
            tabIndex={-1}
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary"
          >
            <MotionReveal className="grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-16">
              <div
                className={cn(
                  "relative isolate flex h-[260px] items-center sm:h-auto sm:aspect-square justify-center overflow-hidden rounded-[32px] bg-secondary p-4 sm:p-6",
                  index % 2 === 1 && "lg:order-2",
                )}
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 -z-10 size-64 rounded-full border-[24px] border-brand-cyan/10"
                />
                <ServiceImage src={`/images/services/${image}.webp`} />
              </div>
              <div>
                <p className="text-sm font-semibold text-primary">
                  0{index + 1}
                </p>
                <h2
                  id={`${id}-title`}
                  className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
                >
                  {title}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                  {text}
                </p>
                <Link
                  href={getTrackedHref("/business-enquiry", query)}
                  className={buttonVariants({
                    variant: "link",
                    className: "mt-6 min-h-11 h-auto whitespace-normal px-0",
                  })}
                >
                  Discuss {title}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  />
                </Link>
              </div>
            </MotionReveal>
            {index < serviceDetails.length - 1 && (
              <Separator className="mt-12 sm:mt-16" />
            )}
          </section>
        ))}
      </div>
      <section aria-labelledby="split-title">
        <h2
          id="split-title"
          className="max-w-2xl text-2xl font-semibold sm:text-3xl"
        >
          {wavemakers.splitTitle}
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            {
              Icon: Bot,
              title: wavemakers.aiTitle,
              items: wavemakers.aiHandles,
            },
            {
              Icon: UserRound,
              title: wavemakers.youTitle,
              items: wavemakers.youHandle,
            },
          ].map(({ Icon, title, items }) => (
            <div key={title} className="rounded-2xl bg-secondary/70 p-6 sm:p-8">
              <Icon aria-hidden="true" className="size-7 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <ul className="mt-5 space-y-3">
                {items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 leading-relaxed text-muted-foreground"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-primary"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
        Services, responsibilities, and working arrangements are discussed and
        agreed based on your business needs.
      </p>
    </ContentPage>
  );
}
