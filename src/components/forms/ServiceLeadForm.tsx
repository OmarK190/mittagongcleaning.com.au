"use client";

import { useId } from "react";
import { SITE } from "@/config/site";
import { LEAD_FIELD_OPTIONS, type LeadField, type ServiceConfig } from "@/config/services";
import { LeadSourceFields } from "./LeadSourceFields";
import { useInquirySubmit } from "./useInquirySubmit";

export function ServiceLeadForm({
  service,
  suburb,
  id,
}: {
  service: ServiceConfig;
  suburb?: string;
  id?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const formId = id ?? `service-quote-${service.slug}-${uid}`;
  const { state, onSubmit, errorMessage, phoneDisplay, phoneHref } = useInquirySubmit(formId, "callback");
  const specific = LEAD_FIELD_OPTIONS[service.leadField as LeadField];

  if (state === "success") {
    return (
      <div className="card p-6" role="status" tabIndex={-1}>
        <p className="flex h-10 w-10 items-center justify-center rounded-full bg-good/15 text-good">✓</p>
        <p className="mt-4 font-display text-2xl">Thanks, we&apos;ve received your enquiry.</p>
        <p className="mt-2 text-muted">
          We&apos;ll be in touch about your {service.shortLabel.toLowerCase()} quote. {SITE.responsePromise}.
        </p>
      </div>
    );
  }

  return (
    <form
      id={formId}
      action="#"
      method="post"
      data-kooka-inquiry-form=""
      onSubmit={onSubmit}
      aria-busy={state === "submitting"}
      className="card relative w-full min-w-0 p-5 sm:p-6"
    >
      <label className="sr-only">
        Service
        <input type="text" name="Service" data-kooka-field="service" value={service.formLabel} readOnly tabIndex={-1} />
      </label>
      {suburb && (
        <label className="sr-only">
          Suburb
          <input type="text" name="suburb" data-kooka-field="suburb" value={suburb} readOnly tabIndex={-1} />
        </label>
      )}
      <LeadSourceFields service={service.formLabel} suburb={suburb} />

      <h2 className="m-0 font-display text-[22px] font-semibold leading-tight">
        Get a quote for {service.label.toLowerCase()}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">
        Leave your details and we&apos;ll call you back. {SITE.responsePromise}.
      </p>

      <div className="mt-5 flex flex-col gap-4">
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold">Your name</span>
          <input
            data-kooka-field="name"
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            placeholder="Your name"
            className="input"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold">Mobile number</span>
          <input
            data-kooka-field="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={24}
            placeholder="04xx xxx xxx"
            className="input"
          />
        </label>
        {!suburb && (
          <label className="block">
            <span className="mb-1.5 block text-[12.5px] font-semibold">Suburb</span>
            <input
              data-kooka-field="suburb"
              name="suburb"
              autoComplete="address-level2"
              required
              maxLength={80}
              placeholder="e.g. Mittagong"
              className="input"
            />
          </label>
        )}
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold">{specific.label}</span>
          <select data-kooka-field={specific.name} name={specific.name} className="input cursor-pointer">
            {specific.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state === "error" && (
        <p data-inquiry-error role="alert" className="mt-4 text-[13.5px] leading-relaxed text-alert">
          {errorMessage ?? "Something went wrong."} Please call us on{" "}
          <a href={phoneHref} className="font-semibold underline">
            {phoneDisplay}
          </a>
          .
        </p>
      )}

      <button type="submit" disabled={state === "submitting"} className="btn btn-primary mt-5 w-full">
        {state === "submitting" ? "Sending…" : "Get a free quote"}
      </button>
    </form>
  );
}
