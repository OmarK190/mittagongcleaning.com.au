import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { SITE } from "@/config/site";
import { OG_IMAGE } from "@/config/images";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyCallBar } from "@/components/layout/StickyCallBar";
import { Analytics, KookaSdk } from "@/components/seo/Analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessSchema } from "@/lib/schema";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.brand} | House, end of lease & aged care cleaners`,
    template: `%s | ${SITE.brand}`,
  },
  description: SITE.description,
  applicationName: SITE.brand,
  authors: [{ name: SITE.brand }],
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: SITE.brand,
    url: SITE.url,
    images: [
      {
        url: OG_IMAGE.src,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        alt: OG_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE.src],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU">
      <body className={`${dmSans.variable} ${fraunces.variable} bg-cream pb-24 font-sans text-ink antialiased md:pb-0`}>
        <JsonLd data={localBusinessSchema()} />
        <Analytics />
        <KookaSdk />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyCallBar />
      </body>
    </html>
  );
}
