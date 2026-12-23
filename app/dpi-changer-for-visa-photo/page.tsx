import type { Metadata } from "next";
import DpiChangerClient from "../image-dpi-changer/DpiChangerClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/dpi-changer-for-visa-photo`;

export const metadata: Metadata = {
  title: "DPI Changer for Visa Photo - 300 DPI Visa Photo Online Free",
  description: "Visa photo ka DPI badlo. USA, UK, Canada visa ke liye 300 DPI photo banao online free. JPG, PNG supported. No watermark.",
  alternates: { canonical: PAGE_URL },
  keywords: ["visa photo dpi", "visa photo 300 dpi", "dpi changer for visa photo", "usa visa photo dpi"],
  openGraph: {
    title: "DPI Changer for Visa Photo",
    description: "Visa photo ko 300 DPI me badlo - USA, UK, Canada visa ke liye.",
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
          DPI Changer for Visa Photo - 300 DPI
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          Visa ka form bhar rahe ho aur photo <b>300 DPI</b> me mang raha hai? Yahi se bana lo.
          USA, UK, Canada, Dubai - sab visa me 300 DPI wali photo chalti hai.
        </p>
        <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 12, padding: "12px", marginTop: 12, fontSize: 12, lineHeight: 1.6, color: "#334155" }}>
          <b>Visa Photo Ke Liye Kya Chahiye?</b><br />
          - DPI: 300 DPI<br />
          - Background: White<br />
          - Size: 2x2 inch (USA Visa) ya 35x45 mm<br />
          - Format: JPG
        </div>
      </div>
      <DpiChangerClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>Visa Photo Ka DPI Kaise Badle?</h2>
        <ol>
          <li>Visa wali photo upload karo</li>
          <li>Box me <b>300</b> likho</li>
          <li>Download karo aur visa form me laga do</li>
        </ol>
        <p><b>Q: USA Visa ke liye kitna DPI chahiye?</b><br />A: 300 DPI best hai, sab jagah accept ho jata hai.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/image-dpi-changer">← Main DPI Changer</a> • <a href="/dpi-changer-for-passport-photo">Passport Photo Wala →</a>
        </p>
      </div>
    </>
  );
}
