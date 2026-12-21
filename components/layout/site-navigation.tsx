"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  getTrackedHref,
  type TrackingQuery,
} from "@/features/applications/tracking";

export type NavigationVariant = "default" | "home";

const homeSections = [
  ["AI Services", "services"],
  ["WaveOffice", "waveoffice"],
  ["AI Video", "video"],
  ["Wavemakers", "wavemakers"],
  ["How It Works", "how"],
] as const;

const pages = [
  ["Home", "/"],
  ["AI Services", "/areas-of-work"],
  ["How It Works", "/how-it-works"],
  ["Careers", "/careers"],
  ["About", "/about"],
] as const;

export function SiteNavigation({
  query = {},
  audience,
  ctaHref,
  variant = "default",
}: {
  query?: TrackingQuery;
  audience: "business" | "applicant";
  ctaHref: string;
  variant?: NavigationVariant;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const home = variant === "home";
  const items: { label: string; href: string; current: boolean }[] = home
    ? [
        ...homeSections.map(([label, id]) => ({
          label,
          href: `${getTrackedHref("/", query)}#${id}`,
          current: false,
        })),
        {
          label: "Careers",
          href: getTrackedHref("/careers", query),
          current: false,
        },
      ]
    : pages.map(([label, href]) => ({
        label,
        href: getTrackedHref(href, query),
        current: pathname === href,
      }));
  const links = (mobile: boolean) =>
    items.map(({ label, href, current }) => (
      <Link
        key={label}
        href={href}
        aria-current={current ? "page" : undefined}
        onClick={mobile ? () => setOpen(false) : undefined}
        className={
          mobile
            ? "block rounded-lg px-4 py-4 text-base font-medium hover:bg-secondary aria-[current=page]:bg-secondary aria-[current=page]:text-primary"
            : home
              ? "py-3 whitespace-nowrap text-[#EEF3FB] transition-colors hover:text-brand-cyan motion-reduce:transition-none"
              : "border-b-2 border-transparent py-3 transition-colors hover:text-primary aria-[current=page]:border-primary aria-[current=page]:text-primary motion-reduce:transition-none"
        }
      >
        {label}
      </Link>
    ));
  return (
    <>
      <div
        className={
          home
            ? "hidden items-center gap-4 text-sm font-medium lg:flex xl:gap-6"
            : "hidden items-center gap-6 text-sm font-medium text-brand-navy lg:flex"
        }
      >
        {links(false)}
      </div>
      <div className="lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                className={
                  home
                    ? "size-11 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                    : "size-11"
                }
                aria-label="Open navigation"
              />
            }
          >
            <Menu aria-hidden="true" className="size-5" />
          </SheetTrigger>
          <SheetContent className="w-[min(100vw,360px)] overflow-y-auto bg-background motion-reduce:animate-none">
            <SheetHeader className="pr-16">
              <SheetTitle>Explore TaskWavePH</SheetTitle>
              <SheetDescription>
                {home
                  ? "Explore our AI services, WaveOffice, Wavemakers, and careers."
                  : "Explore our services, partnership process, and careers."}
              </SheetDescription>
            </SheetHeader>
            <nav
              aria-label="Mobile navigation"
              className="px-4 text-brand-navy"
            >
              {links(true)}
              <div className="mt-6 border-t pt-6 pb-6">
                <Link
                  href={ctaHref}
                  onClick={() => setOpen(false)}
                  className={buttonVariants({ className: "min-h-12 w-full" })}
                >
                  {audience === "applicant" ? "Apply Now" : "Work With Us"}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
