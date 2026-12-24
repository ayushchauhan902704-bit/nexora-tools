import type { Metadata } from "next";
import CompressImageClient from "../compress-image-to-20kb-40kb-80kb-100kb-200kb-300kb-500kb/CompressImageClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/signature-ko-20kb-kaise-kare`;
export const metadata: Metadata = {
  title: "Signature Ko 20KB Kaise Kare Online Free | SSC, Bank Form | NEXORA",
  description: "Signature ko 20KB kaise kare? SSC, Bank, Railway form ke liye signature 10KB-20KB kare online free, bina app.",
  keywords: ["signature ko 20kb kaise kare","signature 20kb kaise banaye","signature size kam kaise kare"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Signature Ko 20KB Kaise Kare Online Free", description: "Form ke liye signature 20KB kare free, bina app.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "hi_IN" },
};
export default function Page() {
  return <CompressImageClient defaultKB={20} heading="Signature Ko 20KB Kaise Kare" subHeading="SSC, Bank form ke liye signature 20KB se kam kare. Free, bina app." />;
}
