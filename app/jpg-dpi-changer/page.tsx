import type { Metadata } from "next";
import DpiChangerClient from "../image-dpi-changer/DpiChangerClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/jpg-dpi-changer`;

export const metadata: Metadata = {
  title: "JPG DPI Changer Online Free - Change JPG Photo DPI",
  description: "Change JPG DPI online free. JPG photo ko 300 DPI, 600 DPI me badlo. Print, passport, form ke liye. No watermark, no signup.",
  alternates: { canonical: PAGE_URL },
  keywords: ["jpg dpi changer", "jpg dpi converter", "change jpg dpi", "jpg to 300 dpi"],
  openGraph: {
    title: "JPG DPI Changer Online Free",
    description: "JPG photo ka DPI badlo - 300 DPI, 600 DPI me.",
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
          JPG DPI Changer Online Free
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          JPG photo ka DPI badalna hai? Yahan se karo. <b>JPG / JPEG</b> photo upload karo,
          300 ya 600 select karo, download karo. Bilkul free hai.
        </p>
      </div>
      <DpiChangerClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>JPG Ka DPI Kaise Badle?</h2>
        <ol>
          <li>JPG photo upload karo</li>
          <li>DPI box me <b>300</b> likho</li>
          <li>Download dabao</li>
        </ol>
        <p><b>Q: JPG me DPI badalne se photo kharab to nahi hogi?</b><br />A: Nahi, pixel same rahenge, sirf DPI badlega.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/image-dpi-changer">← Main DPI Changer</a> • <a href="/png-dpi-changer">PNG DPI Wala →</a>
        </p>
      </div>
    </>
  );
}
