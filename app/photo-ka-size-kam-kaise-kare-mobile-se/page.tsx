import type { Metadata } from "next";
import CompressImageClient from "../compress-image-to-20kb-40kb-80kb-100kb-200kb-300kb-500kb/CompressImageClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/photo-ka-size-kam-kaise-kare-mobile-se`;
export const metadata: Metadata = {
  title: "Photo Ka Size Kam Kaise Kare Mobile Se Bina App | NEXORA",
  description: "Photo ka size kam kaise kare mobile se? Bina app download kiye photo KB kam kare online free, 20KB, 50KB, 100KB.",
  keywords: ["photo ka size kam kaise kare","photo kb kam kaise kare mobile se","bina app photo compress"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Photo Ka Size Kam Kaise Kare Mobile Se", description: "Bina app photo KB kam kare free.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "hi_IN" },
};
export default function Page() {
  return <CompressImageClient defaultKB={20} heading="Photo Ka Size Kam Kaise Kare Mobile Se" subHeading="Bina app download kiye photo ka KB kam kare. Free aur fast." />;
}
