import type { Metadata } from "next";
import DpiChangerClient from "../image-dpi-changer/DpiChangerClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/image-dpi-changer-600-dpi`;

export const metadata: Metadata = {
  title: "Change Image to 600 DPI Online Free - High Quality Print",
  description: "Change image to 600 DPI online free. For high-quality printing, documents & photo print. JPG, PNG, HEIC supported. No watermark.",
  alternates: { canonical: PAGE_URL },
  keywords: ["change image to 600 dpi", "600 dpi converter", "600 dpi image", "photo 600 dpi"],
  openGraph: {
    title: "Change Image to 600 DPI Online Free",
    description: "Image ko 600 DPI me badlo - High quality print ke liye.",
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
          Change Image to 600 DPI Online Free
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          Jab 300 DPI se bhi zyada saaf print chahiye, tab <b>600 DPI</b> use hota hai.
          Photo upload karo, 600 select karo, Download karo. High-quality print ke liye best hai.
        </p>
        <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 12, padding: "12px", marginTop: 12, fontSize: 12, lineHeight: 1.6, color: "#334155" }}>
          <b>600 DPI Kab Chahiye?</b><br />
          - Jab photo ko bada print karna ho<br />
          - Jab document me ekdum sharp photo chahiye<br />
          - Jab print shop wala 600 DPI mange
        </div>
      </div>
      <DpiChangerClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>600 DPI Kaise Kare?</h2>
        <ol>
          <li>Upar photo upload karo</li>
          <li>DPI box me <b>600</b> likho</li>
          <li>Download dabao, ho gaya</li>
        </ol>
        <p><b>Q: 300 aur 600 me kya farak hai?</b><br />A: 600 me print 300 se bhi zyada saaf aayegi, par file thodi bhari ho sakti hai.</p>
        <p><b>Q: Kya ye free hai?</b><br />A: Haan, 100% free hai.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/image-dpi-changer">← Main DPI Changer</a> • <a href="/image-dpi-changer-300-dpi">300 DPI Wala →</a>
        </p>
      </div>
    </>
  );
}
