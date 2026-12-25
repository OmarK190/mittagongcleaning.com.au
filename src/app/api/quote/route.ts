import { SITE } from "@/config/site";
import { MAX_QUOTE_BODY_BYTES, parseQuoteBody, validateQuote } from "@/lib/quote";

export const dynamic = "force-dynamic";

async function readCapped(request: Request, max: number): Promise<string | null> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > max) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > max) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

export async function POST(request: Request): Promise<Response> {
  const raw = await readCapped(request, MAX_QUOTE_BODY_BYTES);
  if (raw === null) {
    return Response.json({ ok: false, error: "too_large" }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const fields = parseQuoteBody(body);
  if (fields.company) {
    return Response.json({ ok: true });
  }

  const errors = validateQuote(fields);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, error: "invalid", fields: errors }, { status: 422 });
  }

  const { company: _honeypot, ...lead } = fields;
  void _honeypot;
  const payload = {
    source: "mittagongcleaning-website" as const,
    receivedAt: new Date().toISOString(),
    ...lead,
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    console.log(
      JSON.stringify({
        severity: "INFO",
        message: "lead.stored_logs",
        service: SITE.service,
        lead: payload,
      }),
    );
    return Response.json({ ok: true, delivered: false, stored: "logs" }, { status: 202 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) {
      return Response.json({ ok: false, error: "upstream" }, { status: 502 });
    }
  } catch {
    return Response.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  return Response.json({ ok: true, delivered: true }, { status: 200 });
}
