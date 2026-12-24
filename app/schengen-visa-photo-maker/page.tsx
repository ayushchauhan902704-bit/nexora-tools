import type { Metadata } from "next";
import PassportClient from "../passport-size-photo-maker/PassportClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/schengen-visa-photo-maker`;
export const metadata: Metadata = {
  title: "Schengen Visa Photo Maker Online Free 35x45mm | NEXORA",
  description: "Make Schengen visa photo 35x45mm online free for Europe visa. No watermark, no signup, upload and download instantly.",
  keywords: ["schengen visa photo maker","schengen visa photo size","europe visa photo maker"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Schengen Visa Photo Maker Online Free", description: "Make Schengen visa photo free, no watermark.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "en_GB" },
};
export default function Page() {
  return <PassportClient defaultIndex={3} heading="Schengen Visa Photo Maker" subHeading="35 × 45 mm, 413 × 531 px for Europe visa. Free, no watermark." />;
}
