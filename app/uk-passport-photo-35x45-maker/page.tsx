import type { Metadata } from "next";
import PassportClient from "../passport-size-photo-maker/PassportClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/uk-passport-photo-35x45-maker`;
export const metadata: Metadata = {
  title: "UK Passport Photo 35x45mm Maker Online Free | NEXORA",
  description: "Make UK passport photo 35x45mm 413x531 pixels online free. No watermark, no signup, upload and download instantly.",
  keywords: ["uk passport photo 35x45 maker","35x45mm photo maker online","uk passport photo size"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "UK Passport Photo 35x45mm Maker Free", description: "Make 35x45mm UK passport photo free, no watermark.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "en_GB" },
};
export default function Page() {
  return <PassportClient defaultIndex={3} heading="UK Passport Photo 35x45mm Maker" subHeading="35 × 45 mm, 413 × 531 px. Free, no watermark, no signup." />;
}
