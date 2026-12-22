"use client";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { leadSchema, services } from "@/features/leads/schema";
import { getTrackedHref } from "@/features/applications/tracking";
import type { ApplicationTracking } from "@/features/applications/types";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/application/form-field";
import { TurnstileChallenge } from "./turnstile";
import { useSubmission } from "./use-submission";
import Link from "next/link";
export function BusinessForm({
  tracking,
  enabled,
  initialService,
}: {
  tracking: ApplicationTracking;
  initialService?: (typeof services)[number];
  enabled: boolean;
}) {
  const [preview, setPreview] = useState(false);
  const submission = useSubmission(
    "/api/business-leads",
    "/business-enquiry/success",
  );
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof leadSchema>, unknown, z.output<typeof leadSchema>>(
    {
      resolver: zodResolver(leadSchema),
      defaultValues: {
        company: "",
        contactName: "",
        email: "",
        phone: "",
        companyWebsite: "",
        message: "",
        services: initialService ? [initialService] : [],
        privacyConsent: false,
        website: "",
        ...tracking,
      },
    },
  );
  return (
    <form
      noValidate
      className="space-y-7"
      onChange={() => setPreview(false)}
      onSubmit={handleSubmit(async (data) => {
        if (!enabled) {
          setPreview(true);
          return;
        }
        await submission.submit(data);
      })}
    >
      <fieldset className="min-w-0 rounded-xl border bg-secondary/30 p-4 sm:p-6">
        <legend className="px-2 font-semibold text-brand-navy">
          Company & contact
        </legend>
        <div className="grid gap-6 sm:grid-cols-2">
          {(
            [
              ["company", "Company"],
              ["contactName", "Contact Name"],
              ["email", "Email"],
              ["phone", "Phone"],
              ["companyWebsite", "Company Website"],
            ] as const
          ).map(([name, label]) => (
            <FormField
              key={name}
              id={name}
              label={label}
              optional={name === "phone" || name === "companyWebsite"}
              error={errors[name]?.message}
            >
              <Input
                id={name}
                type={
                  name === "email"
                    ? "email"
                    : name === "companyWebsite"
                      ? "url"
                      : name === "phone"
                        ? "tel"
                        : "text"
                }
                maxLength={
                  name === "companyWebsite" ? 2000 : name === "phone" ? 30 : 254
                }
                {...register(name)}
                className="min-h-12 text-base"
                autoComplete={
                  name === "company"
                    ? "organization"
                    : name === "contactName"
                      ? "name"
                      : name === "email"
                        ? "email"
                        : name === "phone"
                          ? "tel"
                          : "url"
                }
                required={name !== "phone" && name !== "companyWebsite"}
                aria-invalid={!!errors[name]}
                aria-describedby={errors[name] ? `${name}-error` : undefined}
              />
            </FormField>
          ))}
        </div>
      </fieldset>
      <fieldset
        aria-describedby={errors.services ? "services-error" : undefined}
        className="min-w-0 rounded-xl border bg-secondary/30 p-4 sm:p-6"
      >
        <legend className="px-2 font-semibold text-brand-navy">
          Services Interested In
        </legend>
        <Controller
          control={control}
          name="services"
          render={({ field }) => (
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {services.map((service, index) => (
                <label
                  key={service}
                  className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border bg-background px-3 py-3 text-sm leading-relaxed hover:border-primary/40 has-[:checked]:border-primary"
                >
                  <Checkbox
                    inputRef={index === 0 ? field.ref : undefined}
                    aria-invalid={!!errors.services}
                    aria-describedby={
                      errors.services ? "services-error" : undefined
                    }
                    checked={field.value.includes(service)}
                    onCheckedChange={(checked) =>
                      field.onChange(
                        checked
                          ? [...field.value, service]
                          : field.value.filter((v) => v !== service),
                      )
                    }
                  />
                  {service}
                </label>
              ))}
            </div>
          )}
        />
        {errors.services && (
          <p
            id="services-error"
            role="alert"
            className="mt-3 text-sm text-destructive"
          >
            Select at least one service.
          </p>
        )}
      </fieldset>
      <FormField
        id="message"
        label="Tell us what you need"
        hint="Describe the tasks or priorities you would like support with."
        error={errors.message?.message}
      >
        <Textarea
          id="message"
          maxLength={2000}
          {...register("message")}
          required
          aria-describedby={`message-hint${errors.message ? " message-error" : ""}`}
          aria-invalid={!!errors.message}
          className="min-h-36 text-base"
        />
      </FormField>
      <Controller
        control={control}
        name="privacyConsent"
        render={({ field }) => (
          <label className="flex items-start gap-3 rounded-lg border p-4 text-sm leading-relaxed">
            <Checkbox
              className="mt-1 size-6 shrink-0"
              inputRef={field.ref}
              checked={field.value}
              onCheckedChange={field.onChange}
              aria-required="true"
              aria-describedby={
                errors.privacyConsent ? "business-consent-error" : undefined
              }
              aria-invalid={!!errors.privacyConsent}
            />
            <span>
              I agree that TaskWavePH may process my information to respond to
              this business enquiry.
            </span>
          </label>
        )}
      />
      {errors.privacyConsent && (
        <p
          id="business-consent-error"
          role="alert"
          className="text-sm text-destructive"
        >
          {errors.privacyConsent.message}
        </p>
      )}
      <Link
        href={getTrackedHref("/privacy", tracking)}
        // A new tab keeps the entries typed into this form.
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
      >
        Read the privacy notice
        <span className="sr-only"> (opens in a new tab)</span>
      </Link>
      <div
        className="absolute -left-[10000px] h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <input
          {...register("website")}
          tabIndex={-1}
          autoComplete="off"
          aria-label="Leave empty"
        />
      </div>
      {enabled && (
        <TurnstileChallenge
          key={submission.reset}
          onToken={submission.setChallenge}
          reset={submission.reset}
        />
      )}
      {submission.error && (
        <p role="alert" className="text-destructive">
          {submission.error}
        </p>
      )}
      {preview && (
        <p role="status">
          Your entries passed the checks. Your enquiry has not been sent or
          saved.
        </p>
      )}
      <Button
        className="min-h-12 w-full px-6 text-base sm:w-auto"
        type="submit"
        disabled={isSubmitting || (enabled && submission.disabled)}
        aria-busy={isSubmitting || submission.sending}
      >
        {submission.cooldown > 0
          ? `Try again in ${submission.cooldown}s`
          : isSubmitting || submission.sending
            ? "Please wait…"
            : enabled
              ? "Send Business Enquiry"
              : "Validate Enquiry"}
      </Button>
    </form>
  );
}
