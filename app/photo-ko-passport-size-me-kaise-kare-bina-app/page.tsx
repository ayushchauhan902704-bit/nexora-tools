import type { Metadata } from "next";
import PassportClient from "../passport-size-photo-maker/PassportClient";
const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/photo-ko-passport-size-me-kaise-kare-bina-app`;
export const metadata: Metadata = {
  title: "Photo Ko Passport Size Me Kaise Kare Bina App Ke Free | NEXORA",
  description: "Kisi bhi photo ko passport size me bina app download kiye free me kare. Mobile se photo upload karo aur passport size me download karo.",
  keywords: ["photo ko passport size me kaise kare","bina app passport photo banaye","photo passport size kare online"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: "Photo Ko Passport Size Me Kaise Kare Bina App Ke", description: "Photo ko passport size me bina app ke free kare.", url: PAGE_URL, type: "website", siteName: "NEXORA", locale: "hi_IN" },
};
export default function Page() {
  return <PassportClient defaultIndex={0} heading="Photo Ko Passport Size Me Kare Bina App" subHeading="Bina app download kiye photo ko passport size me kare. Free aur HD download." />;
}
