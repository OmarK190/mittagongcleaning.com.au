export const FIRST_TOUCH_KEY = "mc:lead-source:first-touch";
export const LAST_TOUCH_KEY = "mc:lead-source:last-touch";
export const SESSION_KEY = "mc:lead-source:session";
export const FIRST_TOUCH_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export type AcquisitionParams = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  fbclid?: string;
};

export type TouchRecord = AcquisitionParams & {
  channel: string;
  capturedAt: string;
  landingPath: string;
  landingUrl: string;
  referrer: string;
};

export type SessionAttribution = AcquisitionParams & {
  landingPath?: string;
  landingUrl?: string;
  landingReferrer?: string;
};

export type LeadSourceState = {
  firstTouch: TouchRecord | null;
  lastTouch: TouchRecord | null;
  session: SessionAttribution;
};

const AI_HOSTS = [
  "chatgpt.com",
  "chat.openai.com",
  "perplexity.ai",
  "gemini.google.com",
  "copilot.microsoft.com",
  "claude.ai",
];

function trimParam(value: string | null | undefined, max = 500): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : undefined;
}

function hostnameOf(url: string | undefined | null): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return undefined;
  }
}

function readParams(search: string): AcquisitionParams {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  return {
    utm_source: trimParam(params.get("utm_source"), 200),
    utm_medium: trimParam(params.get("utm_medium"), 200),
    utm_campaign: trimParam(params.get("utm_campaign"), 200),
    utm_term: trimParam(params.get("utm_term"), 200),
    utm_content: trimParam(params.get("utm_content"), 200),
    gclid: trimParam(params.get("gclid"), 300),
    gbraid: trimParam(params.get("gbraid"), 300),
    wbraid: trimParam(params.get("wbraid"), 300),
    fbclid: trimParam(params.get("fbclid"), 300),
  };
}

function classify(params: AcquisitionParams, referrer: string, currentHost: string): string {
  if (params.gclid || params.gbraid || params.wbraid) return "Google Ads";
  const medium = (params.utm_medium ?? "").toLowerCase();
  if (["cpc", "paid", "ppc", "paidsearch", "paid-search"].includes(medium)) {
    return "Google Ads";
  }
  const source = (params.utm_source ?? "").toLowerCase();
  if (["chatgpt", "openai", "perplexity", "gemini", "copilot", "claude"].some((n) => source.includes(n))) {
    return "AI assistant";
  }
  if (params.fbclid || source.includes("facebook") || source.includes("instagram")) return "Meta ads";
  const host = hostnameOf(referrer);
  if (host && (host === currentHost || host.endsWith(`.${currentHost}`))) return "Direct";
  if (host && AI_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) return "AI assistant";
  if (host && (host.includes("google.") || host === "google.com")) return "Google organic";
  if (host && host.includes("bing.")) return "Bing organic";
  if (host) return host;
  if (params.utm_source) return params.utm_source;
  return "Direct";
}

function readJson<T>(storage: Storage, key: string): T | null {
  try {
    const raw = storage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as T;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function writeJson(storage: Storage, key: string, value: unknown) {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode */
  }
}

function expired(touch: TouchRecord | null, now: number): boolean {
  if (!touch?.capturedAt) return true;
  const ts = Date.parse(touch.capturedAt);
  return !Number.isFinite(ts) || now - ts > FIRST_TOUCH_TTL_MS;
}

export function captureLeadSource(now = Date.now()): LeadSourceState {
  if (typeof window === "undefined") {
    return { firstTouch: null, lastTouch: null, session: {} };
  }

  const incoming = readParams(window.location.search);
  const existing: LeadSourceState = {
    firstTouch: readJson<TouchRecord>(localStorage, FIRST_TOUCH_KEY),
    lastTouch: readJson<TouchRecord>(localStorage, LAST_TOUCH_KEY),
    session: readJson<SessionAttribution>(sessionStorage, SESSION_KEY) ?? {},
  };

  const session: SessionAttribution = { ...existing.session };
  for (const key of Object.keys(incoming) as (keyof AcquisitionParams)[]) {
    if (incoming[key] && !session[key]) session[key] = incoming[key];
  }
  if (!session.landingPath) session.landingPath = window.location.pathname;
  if (!session.landingUrl) session.landingUrl = window.location.href;
  if (document.referrer && !session.landingReferrer) session.landingReferrer = document.referrer;

  const channel = classify(incoming, document.referrer, window.location.hostname);
  const hasCampaign = Boolean(
    incoming.utm_source ||
      incoming.utm_medium ||
      incoming.utm_campaign ||
      incoming.gclid ||
      incoming.gbraid ||
      incoming.wbraid ||
      incoming.fbclid,
  );
  const host = hostnameOf(document.referrer);
  const internal = Boolean(
    host && (host === window.location.hostname || host.endsWith(`.${window.location.hostname}`)),
  );

  const touch: TouchRecord = {
    ...incoming,
    channel,
    capturedAt: new Date(now).toISOString(),
    landingPath: window.location.pathname,
    landingUrl: window.location.href,
    referrer: document.referrer,
  };

  let firstTouch = existing.firstTouch;
  if (!firstTouch || expired(firstTouch, now)) firstTouch = touch;

  let lastTouch = existing.lastTouch ?? touch;
  if (!internal && (hasCampaign || channel !== "Direct")) lastTouch = touch;
  else if (hasCampaign) lastTouch = touch;

  const next = { firstTouch, lastTouch, session };
  writeJson(sessionStorage, SESSION_KEY, session);
  if (firstTouch) writeJson(localStorage, FIRST_TOUCH_KEY, firstTouch);
  if (lastTouch) writeJson(localStorage, LAST_TOUCH_KEY, lastTouch);
  return next;
}

export function leadSourceFormValues(state: LeadSourceState, extras: { pagePath: string; referrer?: string }) {
  const session = state.session;
  const first = state.firstTouch;
  const last = state.lastTouch;
  return {
    page_url: typeof window !== "undefined" ? window.location.href : extras.pagePath,
    referrer: session.landingReferrer || first?.referrer || extras.referrer || "",
    utm_source: session.utm_source || last?.utm_source || first?.utm_source || "",
    utm_medium: session.utm_medium || last?.utm_medium || first?.utm_medium || "",
    utm_campaign: session.utm_campaign || last?.utm_campaign || first?.utm_campaign || "",
    utm_term: session.utm_term || last?.utm_term || first?.utm_term || "",
    utm_content: session.utm_content || last?.utm_content || first?.utm_content || "",
    gclid: session.gclid || last?.gclid || first?.gclid || "",
    gbraid: session.gbraid || last?.gbraid || first?.gbraid || "",
    wbraid: session.wbraid || last?.wbraid || first?.wbraid || "",
    fbclid: session.fbclid || last?.fbclid || first?.fbclid || "",
    first_touch_source: first?.channel || "Direct",
    last_touch_source: last?.channel || first?.channel || "Direct",
  };
}

export type LeadSourceField = { kooka: string; name: string; label: string; value: string };

export function leadSourceKookaFields(
  values: ReturnType<typeof leadSourceFormValues>,
  extra: { service?: string; suburb?: string; pagePath: string },
): LeadSourceField[] {
  return [
    { kooka: "first_touch_source", name: "first_touch_source", label: "Lead source (first-touch)", value: values.first_touch_source },
    { kooka: "last_touch_source", name: "last_touch_source", label: "Lead source (last-touch)", value: values.last_touch_source },
    { kooka: "page_path", name: "page_path", label: "Page path", value: extra.pagePath },
    { kooka: "service_context", name: "service_context", label: "Service context", value: extra.service ?? "" },
    { kooka: "suburb_context", name: "suburb_context", label: "Suburb context", value: extra.suburb ?? "" },
    { kooka: "referrer", name: "referrer", label: "Referrer", value: values.referrer },
    { kooka: "utm_source", name: "utm_source", label: "utm_source", value: values.utm_source },
    { kooka: "utm_medium", name: "utm_medium", label: "utm_medium", value: values.utm_medium },
    { kooka: "utm_campaign", name: "utm_campaign", label: "utm_campaign", value: values.utm_campaign },
    { kooka: "utm_term", name: "utm_term", label: "utm_term", value: values.utm_term },
    { kooka: "utm_content", name: "utm_content", label: "utm_content", value: values.utm_content },
    { kooka: "gclid", name: "gclid", label: "gclid", value: values.gclid },
    { kooka: "gbraid", name: "gbraid", label: "gbraid", value: values.gbraid },
    { kooka: "wbraid", name: "wbraid", label: "wbraid", value: values.wbraid },
    { kooka: "fbclid", name: "fbclid", label: "fbclid", value: values.fbclid },
  ];
}
