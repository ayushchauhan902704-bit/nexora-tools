import type { Metadata } from "next";
import PassportClient from "../passport-size-photo-maker/PassportClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/passport-size-photo-kaise-banaye-mobile-se`;
export const metadata: Metadata = {
  title: "Passport Size Photo Kaise Banaye Mobile Se Free Online | NEXORA",
  description: "Mobile se passport size photo free me banaye, bina app download kiye. Photo upload karo, size choose karo aur HD photo download karo.",
  keywords: ["passport size photo kaise banaye mobile se","mobile se passport photo banaye","passport photo maker hindi me"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Passport Size Photo Kaise Banaye Mobile Se Free", description: "Mobile se passport size photo free banaye, bina app ke.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "hi_IN" },
};
export default function Page() {
  return <PassportClient defaultIndex={0} heading="Passport Size Photo Kaise Banaye Mobile Se" subHeading="Mobile se free passport photo banaye. Bina app, bina signup, HD download." />;
}
