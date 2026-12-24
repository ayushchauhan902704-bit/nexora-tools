import type { Metadata } from "next";
import CompressImageClient from "../compress-image/CompressImageClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/compress-jpg-to-20kb`;
export const metadata: Metadata = {
  title: "Compress JPG to 20KB Online Free | No Watermark | NEXORA",
  description: "Compress JPG to 20KB online free. Reduce JPG photo under 20KB instantly for forms, no signup, no watermark.",
  keywords: ["compress jpg to 20kb","reduce jpg size to 20kb","jpg to 20kb converter"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Compress JPG to 20KB Online Free", description: "Reduce JPG under 20KB free, no watermark.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "en_US" },
};
export default function Page() {
  return <CompressImageClient defaultKB={20} heading="Compress JPG to 20KB" subHeading="Reduce JPG photo under 20KB for any form. Free, no watermark." />;
}
