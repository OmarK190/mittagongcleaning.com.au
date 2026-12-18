"use client";

import { useEffect, useId, useState } from "react";
import { SITE } from "@/config/site";
import { QUOTE_SERVICE_LABELS, resolveServiceQuery } from "@/config/services";
import { LeadSourceFields } from "./LeadSourceFields";
import { useInquirySubmit } from "./useInquirySubmit";

const FIELD =
  "input";

export function CallbackForm({
  suburb,
  heading = "Prefer a call?",
  intro = `Tell us what you need cleaned and we'll send a quote within 2 hours (${SITE.hoursShort}).`,
  selectedService,
  cta = "Request a call-back",
  id,
}: {
  suburb?: string;
  heading?: string;
  intro?: string;
  selectedService?: string;
  cta?: string;
  id?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const formId = id ?? `quote-inquiry-${uid}`;
  const { state, onSubmit, errorMessage, phoneDisplay, phoneHref } = useInquirySubmit(formId, "callback");
  const [service, setService] = useState(selectedService ?? QUOTE_SERVICE_LABELS[0]!);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const resolved = resolveServiceQuery(params.get("service"));
    if (resolved) setService(resolved.formLabel);
    else if (selectedService) setService(selectedService);
  }, [selectedService]);

  if (state === "success") {
    return (
      <div className="card p-6" role="status" tabIndex={-1}>
        <p className="flex h-10 w-10 items-center justify-center rounded-full bg-good/15 text-good">✓</p>
        <p className="mt-4 font-display text-2xl">Thanks — we&apos;ve received your enquiry.</p>
        <p className="mt-2 text-muted">
          We&apos;ll be in touch with your {suburb ? `${suburb} ` : ""}quote shortly. {SITE.responsePromise}.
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
      <LeadSourceFields service={service} suburb={suburb} />

      <h2 className="font-display text-[22px] font-semibold leading-tight">{heading}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{intro}</p>

      <div className="mt-5 flex flex-col gap-4">
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold">Service needed</span>
          <select
            data-kooka-field="service"
            name="Service"
            className={`${FIELD} cursor-pointer`}
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            {QUOTE_SERVICE_LABELS.map((label) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold">Your name</span>
          <input
            data-kooka-field="name"
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            placeholder="Jane Citizen"
            className={FIELD}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold">Phone number</span>
          <input
            data-kooka-field="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={24}
            placeholder="0412 345 678"
            className={FIELD}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold">
            Email <span className="font-normal text-muted">(optional)</span>
          </span>
          <input
            data-kooka-field="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={120}
            className={FIELD}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold">Suburb</span>
          <input
            data-kooka-field="suburb"
            name="suburb"
            autoComplete="address-level2"
            required
            maxLength={80}
            placeholder="e.g. Mittagong"
            defaultValue={suburb}
            readOnly={Boolean(suburb)}
            className={FIELD}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold">
            Notes <span className="font-normal text-muted">(optional)</span>
          </span>
          <textarea data-kooka-field="notes" name="notes" rows={2} maxLength={1000} className={FIELD} />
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
          <a href={phoneHref} className="font-semibold underline underline-offset-2">
            {phoneDisplay}
          </a>
          .
        </p>
      )}

      <button type="submit" disabled={state === "submitting"} className="btn btn-primary mt-5 w-full">
        {state === "submitting" ? "Sending…" : cta}
      </button>
      <p className="mt-3 text-center text-[12.5px] leading-relaxed text-muted">
        Quote within 2 hours • 9 am–9 pm, 7 days • No obligation
      </p>
    </form>
  );
}
