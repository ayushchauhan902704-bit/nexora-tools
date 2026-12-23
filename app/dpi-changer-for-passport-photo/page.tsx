import type { Metadata } from "next";
import DpiChangerClient from "../image-dpi-changer/DpiChangerClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/dpi-changer-for-passport-photo`;

export const metadata: Metadata = {
  title: "DPI Changer for Passport Size Photo - 300 DPI Online Free",
  description: "Passport size photo ka DPI badlo. 300 DPI passport photo banao online free. Form, exam, visa ke liye. JPG, PNG supported. No watermark.",
  alternates: { canonical: PAGE_URL },
  keywords: ["passport photo dpi", "passport size photo 300 dpi", "dpi changer for passport photo", "passport photo 300 dpi"],
  openGraph: {
    title: "DPI Changer for Passport Size Photo",
    description: "Passport photo ko 300 DPI me badlo - Form aur exam ke liye.",
    url: PAGE_URL,
    type: "website",
    siteName: "NEXORA",
  },
};

export default function Page() {
  return (
    <>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "20px 16px 0", fontFamily: "system-ui, sans-serif" }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, lineHeight: 1.2, color: "#0f172a", textAlign: "center" }}>
          DPI Changer for Passport Size Photo
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          Passport, exam form, ya sarkari form me photo upload karni hai aur wo bol raha hai <b>300 DPI chahiye</b>?
          To yahi se bana lo. Photo upload karo, 300 karo, download karo.
        </p>
        <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 12, padding: "12px", marginTop: 12, fontSize: 12, lineHeight: 1.6, color: "#57534e" }}>
          <b>Passport Photo Ke Liye Kya Chahiye?</b><br />
          - Size: 2x2 inch ya 35x45 mm<br />
          - DPI: 300 DPI (sabse zyada manga jata hai)<br />
          - Background: White / Light<br />
          - Format: JPG
        </div>
      </div>
      <DpiChangerClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>Passport Photo Ka DPI Kaise Badle?</h2>
        <ol>
          <li>Apni passport photo upload karo</li>
          <li>Box me <b>300</b> likh do</li>
          <li>Download karo aur form me upload kar do</li>
        </ol>
        <p><b>Q: Passport ke liye kitna DPI chahiye?</b><br />A: Zyadatar form me 300 DPI manga jata hai.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/image-dpi-changer">← Main DPI Changer</a> • <a href="/image-dpi-changer-300-dpi">300 DPI Wala →</a>
        </p>
      </div>
    </>
  );
}
