# Mittagong Cleaning

Production Next.js site for **Mittagong Cleaning** — a service-area cleaner covering **Mittagong NSW 2575 and 19 surrounding Southern Highlands suburbs**. Published prices match the Cleaner at Door model. No street address, no invented reviews.

- Live domain (default): [https://mittagongcleaning.com.au](https://mittagongcleaning.com.au)
- Phone: 1300 381 988
- Email: sales@cleaneratdoor.com
- ABN: 81 480 225 391
- Hours: 9:00 AM – 9:00 PM, Monday to Sunday

## Stack

- Next.js 15 App Router, TypeScript, Tailwind CSS v4
- `output: "standalone"` for Cloud Run
- Cloud Build → Container Registry / Cloud Run (`australia-southeast1`)
- Firebase Hosting rewrites `**` to the Cloud Run service `mittagongcleaning`
- Enquiry forms: `POST /api/quote` out of the box, KookaburraOS SDK when `NEXT_PUBLIC_KOOKA_SITE_KEY` is set

## Local development

```bash
cp .env.example .env.local
npm ci
npm run dev
```

```bash
npm run lint
npm run typecheck   # if tsc complains about .next/types, run npm run build once first
npm run build
npm start           # PORT 8080, HOSTNAME 0.0.0.0
```

## Environment variables

See `.env.example`. All brand/contact defaults live in `src/config/site.ts` and can be overridden:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin (default `https://mittagongcleaning.com.au`) |
| `NEXT_PUBLIC_GA_ID` | GA4 |
| `NEXT_PUBLIC_ADS_ID` | Google Ads / AW- config |
| `NEXT_PUBLIC_KOOKA_SITE_KEY` | Loads `https://app.kookaburraos.com/sdk/v2/kooka-unified.js` |
| `LEAD_WEBHOOK_URL` | Server-side lead forward from `POST /api/quote` |
| `DEPLOY_ENV` / `GIT_COMMIT` | Injected by Cloud Build onto Cloud Run |

## Enquiry / KookaburraOS

Forms use `data-kooka-inquiry-form` and `data-kooka-field`. Attribution fields are **sr-only read-only text inputs** (the KookaburraOS SDK skips `type="hidden"`).

1. If `NEXT_PUBLIC_KOOKA_SITE_KEY` is set and the SDK has bound the form (`data-kooka-inquiry-bound="1"`), submit is left to the SDK (`kooka:inquiry:submitting` / `success` / `error`) with a 15-second fail-closed timeout and phone fallback.
2. Otherwise the client `POST`s JSON to `/api/quote`.
3. `/api/quote` validates Australian phone (`/^(\+?61|0)[2-478]\d{8}$/`), honeypot `company`, 8 KB body cap, and attribution metadata.
   - `LEAD_WEBHOOK_URL` set → forward `{ source: "mittagongcleaning-website", receivedAt, ... }` → `200` or `502`.
   - Unset → structured JSON to stdout (Cloud Logging) → `202` `{ ok: true, delivered: false, stored: "logs" }`.

## Cloud Build + Cloud Run

`cloudbuild.yaml` substitutions:

- `_SERVICE`: `mittagongcleaning`
- `_REGION`: `australia-southeast1`
- `_DEPLOY_ENV`: `production`

It runs `npm ci`, `tsc --noEmit`, `npm run build`, builds `gcr.io/$PROJECT_ID/mittagongcleaning:$BUILD_ID`, and deploys Cloud Run with:

```text
--port=8080 --allow-unauthenticated --min-instances=0 --max-instances=3
--memory=512Mi --cpu=1 --timeout=60s
--update-env-vars=DEPLOY_ENV=${_DEPLOY_ENV},GIT_COMMIT=${BUILD_ID}
```

Set secret env vars on the Cloud Run service (not in the image) after first deploy:

```bash
gcloud run services update mittagongcleaning \
  --region=australia-southeast1 \
  --update-env-vars=LEAD_WEBHOOK_URL=https://your-kooka-or-ops-webhook
```

Optional public build-args for the image: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_KOOKA_SITE_KEY`.

Trigger example:

```bash
gcloud builds submit --config cloudbuild.yaml --project YOUR_GCP_PROJECT
```

## Firebase Hosting

Production uses the existing POC project (`cs-poc-4kt26ylb6uuk57eohlvvxge`), Hosting site `mittagong-cleaning` and Cloud Run service `mittagongcleaning` in `australia-southeast1`. The site and default project are explicitly selected in `firebase.json` and `.firebaserc` so Hosting cannot accidentally deploy to the project's default site. The intentionally empty `firebase-public` directory ensures normal paths are rewritten to Cloud Run rather than shadowed by static Hosting files.

Before the first Hosting release, check the existing service and Hosting site in that same project (Cloud Run must accept public requests):

```bash
gcloud run services describe mittagongcleaning --region australia-southeast1 --project cs-poc-4kt26ylb6uuk57eohlvvxge --format='value(status.url)'
npx firebase-tools hosting:sites:list --project cs-poc-4kt26ylb6uuk57eohlvvxge
```

Verify the returned Cloud Run URL loads and the Hosting list includes `mittagong-cleaning`. Stop if either check fails; do not create a new site or deploy another website's configuration.

From a clean, up-to-date checkout of merged `main`, publish Hosting only:

```bash
node --test tests/firebase-hosting.test.mjs &&
npx firebase-tools deploy --only hosting --project cs-poc-4kt26ylb6uuk57eohlvvxge
```

Open [mittagong-cleaning.web.app](https://mittagong-cleaning.web.app/) and check the homepage and `/api/health`. Then connect `mittagongcleaning.com.au` in Firebase Hosting (and optionally redirect `www` to the apex) and apply the DNS records shown by Firebase. The Next.js app reads `NEXT_PUBLIC_SITE_URL` for canonicals, sitemap and Open Graph.

After this first release, normal website updates continue through Cloud Build → Cloud Run. Redeploy Firebase Hosting only when its routing configuration changes.

## Health

`GET /api/health` → `{ ok: true, status: "ok", service: "mittagongcleaning", env, commit }`.

## Pricing source of truth

`src/config/pricing.ts` — GST-inclusive cents, ex-GST = incl ÷ 1.1. Do not invent or alter published rates.

## AEO

`public/llms.txt` is a factual summary of services, exact prices, suburbs, policies and contact details for answer engines.
