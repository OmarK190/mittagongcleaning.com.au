"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/config/site";
import { captureLeadSource, leadSourceFormValues } from "@/lib/leadSource";
import type { QuoteFormKind } from "@/lib/quote";

export type InquiryState = "idle" | "submitting" | "success" | "error";

const TIMEOUT_MS = 15_000;

function kookaBound(form: HTMLFormElement): boolean {
  return form.getAttribute("data-kooka-inquiry-bound") === "1";
}

function readForm(form: HTMLFormElement): Record<string, string> {
  const data = new FormData(form);
  const out: Record<string, string> = {};
  for (const [key, value] of data.entries()) {
    if (typeof value === "string") out[key] = value;
  }
  return out;
}

function armTimeout(
  timer: { current: ReturnType<typeof setTimeout> | null },
  setState: (updater: (current: InquiryState) => InquiryState) => void,
  setErrorMessage: (message: string) => void,
) {
  if (timer.current) clearTimeout(timer.current);
  timer.current = setTimeout(() => {
    setState((current) => (current === "submitting" ? "error" : current));
    setErrorMessage("That took too long. Please call us.");
  }, TIMEOUT_MS);
}

export function useInquirySubmit(formId: string, kind: QuoteFormKind) {
  const [state, setState] = useState<InquiryState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    captureLeadSource();
  }, []);

  useEffect(() => {
    const belongs = (event: Event) => {
      const detail = (event as CustomEvent<{ formId?: string }>).detail;
      return detail?.formId === formId;
    };
    const onSubmitting = (event: Event) => {
      if (!belongs(event)) return;
      setErrorMessage(null);
      setState("submitting");
      armTimeout(timer, setState, setErrorMessage);
    };
    const onSuccess = (event: Event) => {
      if (!belongs(event)) return;
      if (timer.current) clearTimeout(timer.current);
      setState("success");
    };
    const onError = (event: Event) => {
      if (!belongs(event)) return;
      if (timer.current) clearTimeout(timer.current);
      setErrorMessage("We could not send that just now. Please call us.");
      setState("error");
    };
    document.addEventListener("kooka:inquiry:submitting", onSubmitting);
    document.addEventListener("kooka:inquiry:success", onSuccess);
    document.addEventListener("kooka:inquiry:error", onError);
    return () => {
      document.removeEventListener("kooka:inquiry:submitting", onSubmitting);
      document.removeEventListener("kooka:inquiry:success", onSuccess);
      document.removeEventListener("kooka:inquiry:error", onError);
      // Latest fail-closed timer, not a DOM node.
      // eslint-disable-next-line react-hooks/exhaustive-deps -- clear the current timeout on unmount
      if (timer.current) clearTimeout(timer.current);
    };
  }, [formId]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (state === "submitting" || state === "success") return;
    setErrorMessage(null);

    const kookaReady = Boolean(SITE.kookaSiteKey) && kookaBound(form);
    if (kookaReady) {
      // SDK owns the request. Stay in submitting until success/error or the 15s timeout.
      setState("submitting");
      armTimeout(timer, setState, setErrorMessage);
      return;
    }

    setState("submitting");
    const raw = readForm(form);
    const lead = captureLeadSource();
    const attribution = leadSourceFormValues(lead, {
      pagePath: window.location.pathname,
      referrer: document.referrer,
    });
    const payload = {
      ...raw,
      service: raw.Service || raw.service || "",
      detail:
        raw.property_size ||
        raw.booking_for ||
        raw.carpet_rooms ||
        raw.oven_count ||
        raw.pressure_area ||
        raw.building_area ||
        raw.detail ||
        "",
      kind,
      ...attribution,
    };

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setState("success");
        return;
      }
      let message = "We could not send that just now.";
      try {
        const body = (await res.json()) as { fields?: Record<string, string> };
        const first = body.fields && Object.values(body.fields)[0];
        if (first) message = first;
      } catch {
        /* keep fallback */
      }
      setErrorMessage(message);
      setState("error");
    } catch {
      setErrorMessage("We could not send that just now.");
      setState("error");
    }
  }

  return { state, onSubmit, errorMessage, phoneDisplay: SITE.phoneDisplay, phoneHref: SITE.phoneHref };
}
