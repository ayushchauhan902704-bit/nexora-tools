import type { Metadata } from "next";
import PassportClient from "../passport-size-photo-maker/PassportClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/canada-visa-photo-maker`;
export const metadata: Metadata = {
  title: "Canada Visa Photo Maker Online Free 35x45mm | NEXORA",
  description: "Make Canada visa photo 35x45mm online free. No watermark, no signup, upload photo and download instantly.",
  keywords: ["canada visa photo maker","canada visa photo size","canada photo maker online"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Canada Visa Photo Maker Online Free", description: "Make Canada visa photo free, no watermark.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "en_CA" },
};
export default function Page() {
  return <PassportClient defaultIndex={4} heading="Canada Visa Photo Maker" subHeading="35 × 45 mm, 413 × 531 px. Free, no watermark, no signup." />;
}
