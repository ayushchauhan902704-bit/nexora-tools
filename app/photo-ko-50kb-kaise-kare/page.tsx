import type { Metadata } from "next";
import CompressImageClient from "../compress-image-to-20kb-40kb-80kb-100kb-200kb-300kb-500kb/CompressImageClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/photo-ko-50kb-kaise-kare`;
export const metadata: Metadata = {
  title: "Photo Ko 50KB Kaise Kare Online Free | UPSC, Bank Form | NEXORA",
  description: "Photo ko 50KB kaise kare? UPSC, Bank form ke liye photo 50KB se kam kare online free, bina app, bina watermark.",
  keywords: ["photo ko 50kb kaise kare","photo 50kb kaise banaye","50kb photo maker"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Photo Ko 50KB Kaise Kare Online Free", description: "UPSC, Bank form ke liye photo 50KB kare free, bina app.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "hi_IN" },
};
export default function Page() {
  return <CompressImageClient defaultKB={50} heading="Photo Ko 50KB Kaise Kare" subHeading="UPSC, Bank form ke liye photo 50KB se kam kare. Free, bina app." />;
}
