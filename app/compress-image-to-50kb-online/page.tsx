import type { Metadata } from "next";
import CompressImageClient from "../compress-image/CompressImageClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/compress-image-to-50kb-online`;
export const metadata: Metadata = {
  title: "Compress Image to 50KB Online Free | No Watermark | NEXORA",
  description: "Compress image to 50KB online free. Reduce JPG, PNG, WebP photo under 50KB instantly, no signup, no watermark.",
  keywords: ["compress image to 50kb","reduce image size to 50kb","50kb image compressor"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Compress Image to 50KB Online Free", description: "Reduce image under 50KB free, no watermark.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "en_US" },
};
export default function Page() {
  return <CompressImageClient defaultKB={50} heading="Compress Image to 50KB" subHeading="Reduce JPG, PNG or WebP image under 50KB. Free, no watermark." />;
}
