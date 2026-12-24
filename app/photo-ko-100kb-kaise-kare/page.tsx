import type { Metadata } from "next";
import CompressImageClient from "../compress-image-to-20kb-40kb-80kb-100kb-200kb-300kb-500kb/CompressImageClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/photo-ko-100kb-kaise-kare`;
export const metadata: Metadata = {
  title: "Photo Ko 100KB Kaise Kare Online Free | NEXORA",
  description: "Photo ko 100KB kaise kare? Form aur document upload ke liye photo 100KB se kam kare online free, bina app.",
  keywords: ["photo ko 100kb kaise kare","photo 100kb kaise banaye","100kb photo maker"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Photo Ko 100KB Kaise Kare Online Free", description: "Photo 100KB se kam kare free, bina app.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "hi_IN" },
};
export default function Page() {
  return <CompressImageClient defaultKB={100} heading="Photo Ko 100KB Kaise Kare" subHeading="Form upload ke liye photo 100KB se kam kare. Free, bina app." />;
}
