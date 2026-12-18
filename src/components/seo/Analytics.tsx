import Script from "next/script";
import { SITE } from "@/config/site";

export function Analytics() {
  if (!SITE.gaId) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${SITE.gaId}');
          ${SITE.adsId ? `gtag('config', '${SITE.adsId}');` : ""}
        `}
      </Script>
    </>
  );
}

export function KookaSdk() {
  if (!SITE.kookaSiteKey) return null;
  return (
    <>
      <Script id="kooka-config" strategy="afterInteractive">
        {`window.KOOKA_SITE_KEY = ${JSON.stringify(SITE.kookaSiteKey)};`}
      </Script>
      <Script src={SITE.kookaSdkUrl} strategy="afterInteractive" />
    </>
  );
}
