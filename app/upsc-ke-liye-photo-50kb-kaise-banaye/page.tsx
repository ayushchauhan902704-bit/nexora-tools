import type { Metadata } from "next";
import PassportClient from "../passport-size-photo-maker/PassportClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/upsc-ke-liye-photo-50kb-kaise-banaye`;
export const metadata: Metadata = {
  title: "UPSC Ke Liye Photo 50KB Kaise Banaye Mobile Se Free | NEXORA",
  description: "UPSC form ke liye photo ko 300x350 size aur 50KB me mobile se free banaye. Bina app, bina signup, turant download karo.",
  keywords: ["upsc ke liye photo 50kb kaise banaye","upsc photo size 50kb","upsc form photo resize"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "UPSC Ke Liye Photo 50KB Kaise Banaye", description: "UPSC form ke liye 300x350 photo 50KB me mobile se free banaye.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "hi_IN" },
};
export default function Page() {
  return <PassportClient defaultIndex={13} heading="UPSC Ke Liye Photo 50KB Banaye" subHeading="UPSC form ke liye 300 × 350 photo, 50KB ke andar. Mobile se free, bina app ke." />;
}
