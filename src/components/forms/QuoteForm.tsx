"use client";

import { useEffect, useId, useState } from "react";
import { SITE } from "@/config/site";
import { LEAD_FIELD_OPTIONS, QUOTE_SERVICE_LABELS, resolveServiceQuery, SERVICES } from "@/config/services";
import { SUBURBS } from "@/config/suburbs";
import { LeadSourceFields } from "./LeadSourceFields";
import { useInquirySubmit } from "./useInquirySubmit";

export function QuoteForm({
  defaultService,
  defaultSuburb,
}: {
  defaultService?: string;
  defaultSuburb?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const formId = `full-quote-${uid}`;
  const { state, onSubmit, errorMessage, phoneDisplay, phoneHref } = useInquirySubmit(formId, "full");
  const [service, setService] = useState(defaultService ?? QUOTE_SERVICE_LABELS[0]!);
  const [suburb, setSuburb] = useState(defaultSuburb ?? "");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const resolved = resolveServiceQuery(params.get("service"));
    if (resolved) setService(resolved.formLabel);
    const suburbParam = params.get("suburb");
    if (suburbParam) setSuburb(suburbParam);
    else if (defaultSuburb) setSuburb(defaultSuburb);
  }, [defaultSuburb]);

  const match = SERVICES.find((item) => item.formLabel === service);
  const specific = LEAD_FIELD_OPTIONS[match?.leadField ?? "propertySize"];

  if (state === "success") {
    return (
      <div className="card p-6 sm:p-8" role="status">
        <p className="flex h-10 w-10 items-center justify-center rounded-full bg-good/15 text-good">✓</p>
        <h2 className="mt-4 font-display text-3xl">Request received</h2>
        <p className="mt-2 max-w-prose text-muted">
          {SITE.responsePromise}. Nothing is booked until you confirm the quote, the scope and a start time.
        </p>
        <p className="mt-4 text-sm">
          Prefer to talk now? Call{" "}
          <a className="font-semibold underline" href={phoneHref}>
            {phoneDisplay}
          </a>
          .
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
      className="card relative space-y-4 p-5 sm:p-8"
    >
      <LeadSourceFields service={service} suburb={suburb} />
      <label className="block">
        <span className="mb-1.5 block text-[12.5px] font-semibold">Service needed</span>
        <select
          name="Service"
          data-kooka-field="service"
          className="input cursor-pointer"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          {QUOTE_SERVICE_LABELS.map((label) => (
            <option key={label}>{label}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[12.5px] font-semibold">{specific.label}</span>
        <select name={specific.name} data-kooka-field={specific.name} className="input cursor-pointer" required>
          {specific.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold">Your name</span>
          <input name="name" data-kooka-field="name" required maxLength={120} autoComplete="name" className="input" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold">
            Phone <span className="font-normal text-muted">(required if you skip email)</span>
          </span>
          <input
            name="phone"
            data-kooka-field="phone"
            type="tel"
            maxLength={24}
            autoComplete="tel"
            className="input"
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-[12.5px] font-semibold">
          Email <span className="font-normal text-muted">(optional if you leave a phone number)</span>
        </span>
        <input name="email" data-kooka-field="email" type="email" autoComplete="email" className="input" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[12.5px] font-semibold">Suburb</span>
        <input
          name="suburb"
          data-kooka-field="suburb"
          list="quote-suburbs"
          required
          maxLength={80}
          value={suburb}
          onChange={(e) => setSuburb(e.target.value)}
          autoComplete="address-level2"
          className="input"
        />
        <datalist id="quote-suburbs">
          {SUBURBS.map((item) => (
            <option key={item.slug} value={item.name} />
          ))}
        </datalist>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[12.5px] font-semibold">
          Preferred date <span className="font-normal text-muted">(optional)</span>
        </span>
        <input name="preferredDate" data-kooka-field="preferred_date" type="date" className="input" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[12.5px] font-semibold">
          Notes <span className="font-normal text-muted">(optional)</span>
        </span>
        <textarea name="notes" data-kooka-field="notes" rows={4} maxLength={1000} className="input" />
      </label>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state === "error" && (
        <p role="alert" className="text-sm text-alert">
          {errorMessage ?? "We could not send that just now."} Call{" "}
          <a className="font-semibold underline" href={phoneHref}>
            {phoneDisplay}
          </a>{" "}
          or try again.
        </p>
      )}
      <button type="submit" disabled={state === "submitting"} className="btn btn-primary w-full">
        {state === "submitting" ? "Sending…" : "Get a free quote"}
      </button>
      <p className="text-center text-xs text-muted">
        Free quote, no card needed. {SITE.responsePromise}.
      </p>
    </form>
  );
}
