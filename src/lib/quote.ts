import { LEAD_FIELD_OPTIONS, QUOTE_SERVICE_LABELS, SERVICES } from "@/config/services";
import { SUBURBS } from "@/config/suburbs";

export const AU_PHONE = /^(\+?61|0)[2-478]\d{8}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MAX_QUOTE_BODY_BYTES = 8_192;

export type QuoteFormKind = "callback" | "full";

export const ATTRIBUTION_KEYS = [
  "page_url",
  "referrer",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "first_touch_source",
  "last_touch_source",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];

export type QuoteFields = {
  name: string;
  phone: string;
  email: string;
  suburb: string;
  service: string;
  detail: string;
  notes: string;
  preferredDate: string;
  company: string;
  kind: QuoteFormKind;
} & Record<AttributionKey, string>;

export type QuotePayload = QuoteFields & {
  source: "mittagongcleaning-website";
  receivedAt: string;
};

const SERVICE_NAMES = new Set([
  ...QUOTE_SERVICE_LABELS,
  ...SERVICES.map((s) => s.label),
  ...SERVICES.map((s) => s.slug),
]);

const SUBURB_NAMES = new Set(SUBURBS.map((s) => s.name.toLowerCase()));

function str(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function digitsPhone(value: string): string {
  return value.replace(/[\s()-]/g, "");
}

export function emptyQuote(): QuoteFields {
  const attribution = Object.fromEntries(ATTRIBUTION_KEYS.map((key) => [key, ""])) as Record<
    AttributionKey,
    string
  >;
  return {
    name: "",
    phone: "",
    email: "",
    suburb: "",
    service: "",
    detail: "",
    notes: "",
    preferredDate: "",
    company: "",
    kind: "full",
    ...attribution,
  };
}

export function parseQuoteBody(input: unknown): QuoteFields {
  const raw = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  const kind: QuoteFormKind = raw.kind === "callback" ? "callback" : "full";
  const fields = emptyQuote();
  fields.kind = kind;
  fields.name = str(raw.name, 120);
  fields.phone = str(raw.phone, 24);
  fields.email = str(raw.email, 120);
  fields.suburb = str(raw.suburb, 80);
  fields.service = str(raw.service ?? raw.Service, 80);
  fields.detail = str(
    raw.detail ??
      raw.property_size ??
      raw.booking_for ??
      raw.carpet_rooms ??
      raw.oven_count ??
      raw.pressure_area ??
      raw.building_area,
    80,
  );
  fields.notes = str(raw.notes, 1000);
  fields.preferredDate = str(raw.preferredDate ?? raw.preferred_date, 32);
  fields.company = str(raw.company, 120);
  for (const key of ATTRIBUTION_KEYS) {
    fields[key] = str(raw[key], 500);
  }
  return fields;
}

export function validateQuote(fields: QuoteFields): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!fields.name || fields.name.length < 2) {
    errors.name = "Please enter your name.";
  }

  const phone = digitsPhone(fields.phone);
  const phoneOk = phone.length > 0 && AU_PHONE.test(phone);
  const emailOk = fields.email.length > 0 && EMAIL_RE.test(fields.email);

  if (fields.kind === "callback") {
    if (!phoneOk) {
      errors.phone = "Enter an Australian phone number so we can call you back.";
    }
  } else if (!phoneOk && !emailOk) {
    errors.phone = "Enter an Australian phone number or a valid email.";
    if (fields.email) errors.email = "Enter a valid email, or leave it blank and use your phone.";
  } else {
    if (fields.phone && !phoneOk) errors.phone = "Enter a valid Australian phone number.";
    if (fields.email && !emailOk) errors.email = "Enter a valid email address.";
  }

  if (!fields.suburb) {
    errors.suburb = "Enter your suburb.";
  } else if (fields.suburb.length < 2) {
    errors.suburb = "Suburb looks too short.";
  }

  if (!fields.service) {
    errors.service = "Choose a service.";
  } else if (!SERVICE_NAMES.has(fields.service) && !SERVICE_NAMES.has(fields.service.toLowerCase())) {
    // Allow any published label; still accept unknown strings that are clearly a service request.
    if (fields.service.length < 3) errors.service = "Choose a service.";
  }

  if (fields.kind !== "callback" && !fields.detail) {
    errors.detail = "Add the property size or service detail so we can quote.";
  }

  if (fields.notes.length > 1000) {
    errors.notes = "Notes must be 1000 characters or fewer.";
  }

  if (fields.preferredDate) {
    const date = Date.parse(fields.preferredDate);
    if (!Number.isFinite(date)) errors.preferredDate = "Use a valid preferred date.";
  }

  return errors;
}

export function isPublishedSuburb(name: string): boolean {
  return SUBURB_NAMES.has(name.trim().toLowerCase());
}

export function defaultDetailForService(service: string): string {
  const match = SERVICES.find(
    (item) => item.formLabel === service || item.label === service || item.slug === service,
  );
  if (!match) return LEAD_FIELD_OPTIONS.propertySize.options[2]!;
  return LEAD_FIELD_OPTIONS[match.leadField].options[0]!;
}
