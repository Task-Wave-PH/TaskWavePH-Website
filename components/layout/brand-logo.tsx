import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  eager = false,
  surface = "light",
}: {
  className?: string;
  eager?: boolean;
  /** "dark" uses the bright artwork derived for navy and black surfaces. */
  surface?: "light" | "dark";
}) {
  return (
    // The 5:1 frame hides only the original canvas padding, retaining the full mark and tagline.
    <span
      className={cn(
        "relative block aspect-[5/1] w-[140px] overflow-hidden sm:w-[210px]",
        className,
      )}
    >
      <Image
        src={
          surface === "dark"
            ? "/logo/taskwaveph-logo-on-dark.png"
            : "/logo/taskwaveph-logo-transparent.png"
        }
        alt="TaskWavePH"
        fill
        sizes="(max-width: 639px) 140px, 210px"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="object-cover object-center"
      />
    </span>
  );
}
