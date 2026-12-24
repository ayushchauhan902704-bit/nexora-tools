import type { Metadata } from "next";
import PassportClient from "../passport-size-photo-maker/PassportClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/railway-form-ke-liye-photo-kaise-banaye`;
export const metadata: Metadata = {
  title: "Railway Form Ke Liye Photo 20KB Kaise Banaye Mobile Se | NEXORA",
  description: "Railway RRB form ke liye photo ko 200x230 size aur 20KB me mobile se free banaye. Bina app, bina signup, photo upload karo download karo.",
  keywords: ["railway form ke liye photo kaise banaye","railway photo size 20kb","rrb photo resize mobile se"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Railway Form Ke Liye Photo 20KB Kaise Banaye", description: "Railway form ke liye 200x230 photo 20KB me mobile se free banaye.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "hi_IN" },
};
export default function Page() {
  return <PassportClient defaultIndex={12} heading="Railway Form Ke Liye Photo Banaye" subHeading="Railway RRB form ke liye 200 × 230 photo, 20KB ke andar. Mobile se free, bina app ke." />;
}
