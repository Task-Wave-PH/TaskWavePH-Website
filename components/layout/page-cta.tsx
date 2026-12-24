import { submissionsEnabled } from "@/lib/submission-env";
import { MotionReveal } from "./motion-reveal";
import { BusinessLink } from "./business-link";
import { ApplyLink } from "./apply-link";
import { Card, CardContent } from "@/components/ui/card";
import {
  getApplyHref,
  getServiceEnquiryHref,
  getTrackedHref,
  type TrackingQuery,
} from "@/features/applications/tracking";

/** Closing call to action, matched to the page audience. */
export function PageCta({
  query,
  audience = "business",
  service,
}: {
  query: TrackingQuery;
  audience?: "business" | "applicant";
  /** Published service to preselect on the enquiry form. */
  service?: string;
}) {
  return (
    <MotionReveal>
      <Card className="bg-primary py-0 text-primary-foreground ring-0">
        <CardContent className="flex flex-col items-start gap-6 px-5 py-7 sm:px-8 sm:py-8 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <h2 className="text-2xl font-semibold text-white">
              {audience === "applicant"
                ? "Prepare for your next move."
                : "Make more room for business growth."}
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed">
              {audience === "business"
                ? "Tell us where your team needs support. Let’s discuss how TaskWavePH can help."
                : submissionsEnabled()
                  ? "Submit your application for review. Contact depends on matching an available opportunity."
                  : "Applications are opening soon. Preview the form; your information will not be sent or saved."}
            </p>
          </div>
          {audience === "applicant" ? (
            <ApplyLink href={getApplyHref(query)} light />
          ) : (
            <BusinessLink
              href={
                service
                  ? getServiceEnquiryHref(service, query)
                  : getTrackedHref("/business-enquiry", query)
              }
              light
            />
          )}
        </CardContent>
      </Card>
    </MotionReveal>
  );
}
