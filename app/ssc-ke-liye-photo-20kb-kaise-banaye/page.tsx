import type { Metadata } from "next";
import PassportClient from "../passport-size-photo-maker/PassportClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/ssc-ke-liye-photo-20kb-kaise-banaye`;

export const metadata: Metadata = {
  title: "SSC Ke Liye Photo 20KB Kaise Banaye Mobile Se Free | NEXORA",
  description: "SSC form ke liye photo ko 200x230 size aur 20KB me mobile se free banaye. Bina app, bina signup, photo upload karo aur download karo.",
  keywords: ["ssc ke liye photo 20kb kaise banaye", "ssc photo size 20kb", "ssc form photo resize mobile se", "200x230 photo 20kb"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "SSC Ke Liye Photo 20KB Kaise Banaye Mobile Se Free",
    description: "SSC form ke liye 200x230 photo 20KB me mobile se free banaye, bina app ke.",
    url: PAGE_URL,
    type: "website",
    siteName: "NEXORA",
    locale: "hi_IN",
  },
};

export default function Page() {
  return (
    <PassportClient
      defaultIndex={10}
      heading="SSC Ke Liye Photo 20KB Banaye"
      subHeading="SSC form ke liye 200 × 230 photo, 20KB ke andar. Mobile se free, bina app ke."
    />
  );
}
