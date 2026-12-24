import type { Metadata } from "next";
import CompressImageClient from "../compress-image/CompressImageClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/compress-image-to-20kb-online`;
export const metadata: Metadata = {
  title: "Compress Image to 20KB Online Free | No Watermark | NEXORA",
  description: "Compress image to 20KB online free. Reduce JPG, PNG, WebP photo under 20KB instantly, no signup, no watermark.",
  keywords: ["compress image to 20kb","reduce image size to 20kb","20kb image compressor"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Compress Image to 20KB Online Free", description: "Reduce image under 20KB free, no watermark.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "en_US" },
};
export default function Page() {
  return <CompressImageClient defaultKB={20} heading="Compress Image to 20KB" subHeading="Reduce JPG, PNG or WebP image under 20KB. Free, no watermark." />;
}
