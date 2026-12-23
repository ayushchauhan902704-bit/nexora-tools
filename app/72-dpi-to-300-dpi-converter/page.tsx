import type { Metadata } from "next";
import DpiChangerClient from "../image-dpi-changer/DpiChangerClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/72-dpi-to-300-dpi-converter`;

export const metadata: Metadata = {
  title: "72 DPI to 300 DPI Converter Online Free",
  description: "Convert 72 DPI to 300 DPI online free. Mobile se li hui photo ko print wali 300 DPI photo banao. JPG, PNG supported. No watermark.",
  alternates: { canonical: PAGE_URL },
  keywords: ["72 dpi to 300 dpi", "72 to 300 dpi converter", "convert 72 dpi to 300 dpi"],
  openGraph: {
    title: "72 DPI to 300 DPI Converter",
    description: "72 DPI wali photo ko 300 DPI me badlo - Print ke liye.",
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
          72 DPI to 300 DPI Converter
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          Mobile se photo lo to wo aksar <b>72 DPI</b> ki hoti hai. Print shop wala 300 DPI mangta hai.
          Isliye yahan se 72 wali ko 300 wali bana lo, 10 second me.
        </p>
        <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 12, padding: "12px", marginTop: 12, fontSize: 12, lineHeight: 1.6, color: "#57534e" }}>
          <b>72 DPI vs 300 DPI:</b><br />
          72 DPI = Sirf mobile / screen ke liye, print me phat jayegi<br />
          300 DPI = Print ke liye best, ekdum saaf aayegi
        </div>
      </div>
      <DpiChangerClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>72 Se 300 Kaise Kare?</h2>
        <ol>
          <li>72 DPI wali photo upload karo</li>
          <li>Box me <b>300</b> likho</li>
          <li>Download karo, ho gaya</li>
        </ol>
        <p><b>Q: Kya 72 wali photo 300 karne se saaf ho jayegi?</b><br />A: DPI badal jayega, print ke liye accept ho jayegi. Par agar photo pehle se blur hai to wo saaf nahi hogi.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/image-dpi-changer">← Main DPI Changer</a> • <a href="/image-dpi-changer-300-dpi">300 DPI Wala →</a>
        </p>
      </div>
    </>
  );
}
