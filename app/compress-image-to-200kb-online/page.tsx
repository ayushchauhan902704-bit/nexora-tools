import type { Metadata } from "next";
import CompressImageClient from "../compress-image/CompressImageClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/compress-image-to-200kb-online`;
export const metadata: Metadata = {
  title: "Compress Image to 200KB Online Free | No Watermark | NEXORA",
  description: "Compress image to 200KB online free. Reduce JPG, PNG, WebP photo under 200KB instantly, no signup, no watermark.",
  keywords: ["compress image to 200kb","reduce image size to 200kb","200kb image compressor"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Compress Image to 200KB Online Free", description: "Reduce image under 200KB free, no watermark.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "en_US" },
};
export default function Page() {
  return <CompressImageClient defaultKB={200} heading="Compress Image to 200KB" subHeading="Reduce JPG, PNG or WebP image under 200KB. Free, no watermark." />;
}
