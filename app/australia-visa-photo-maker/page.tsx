import type { Metadata } from "next";
import PassportClient from "../passport-size-photo-maker/PassportClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/australia-visa-photo-maker`;
export const metadata: Metadata = {
  title: "Australia Visa Photo Maker Online Free 35x45mm | NEXORA",
  description: "Make Australia visa photo 35x45mm online free. No watermark, no signup, upload photo and download instantly.",
  keywords: ["australia visa photo maker","australia visa photo size","australia photo maker online"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Australia Visa Photo Maker Online Free", description: "Make Australia visa photo free, no watermark.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "en_AU" },
};
export default function Page() {
  return <PassportClient defaultIndex={5} heading="Australia Visa Photo Maker" subHeading="35 × 45 mm, 413 × 531 px. Free, no watermark, no signup." />;
}
