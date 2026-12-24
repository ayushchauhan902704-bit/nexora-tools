import type { Metadata } from "next";
import CompressImageClient from "../compress-image-to-20kb-40kb-80kb-100kb-200kb-300kb-500kb/CompressImageClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/photo-ko-20kb-kaise-kare`;
export const metadata: Metadata = {
  title: "Photo Ko 20KB Kaise Kare Online Free | SSC, Railway Form | NEXORA",
  description: "Photo ko 20KB kaise kare? SSC, IBPS, Railway form ke liye photo 20KB se kam kare online free, bina app, bina watermark.",
  keywords: ["photo ko 20kb kaise kare","photo 20kb kaise banaye","20kb photo maker"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Photo Ko 20KB Kaise Kare Online Free", description: "SSC, Railway form ke liye photo 20KB kare free, bina app.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "hi_IN" },
};
export default function Page() {
  return <CompressImageClient defaultKB={20} heading="Photo Ko 20KB Kaise Kare" subHeading="SSC, IBPS, Railway form ke liye photo 20KB se kam kare. Free, bina app." />;
}
