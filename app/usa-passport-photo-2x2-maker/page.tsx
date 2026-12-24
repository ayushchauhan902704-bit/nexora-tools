import type { Metadata } from "next";
import PassportClient from "../passport-size-photo-maker/PassportClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/usa-passport-photo-2x2-maker`;
export const metadata: Metadata = {
  title: "USA Passport Photo 2x2 Maker Online Free 600x600 | NEXORA",
  description: "Make USA passport photo 2x2 inch 600x600 pixels online free. No watermark, no signup, upload photo and download instantly.",
  keywords: ["usa passport photo 2x2 maker","2x2 photo maker online free","600x600 passport photo"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "USA Passport Photo 2x2 Maker Online Free", description: "Make 2x2 inch 600x600 USA passport photo free, no watermark.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "en_US" },
};
export default function Page() {
  return <PassportClient defaultIndex={1} heading="USA Passport Photo 2x2 Maker" subHeading="2 × 2 inch, 600 × 600 px. Free, no watermark, no signup." />;
}
