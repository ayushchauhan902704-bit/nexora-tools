import type { Metadata } from "next";
import DpiChangerClient from "../image-dpi-changer/DpiChangerClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/png-dpi-changer`;

export const metadata: Metadata = {
  title: "PNG DPI Changer Online Free - Change PNG Image DPI",
  description: "Change PNG DPI online free. PNG photo ko 300 DPI, 600 DPI me badlo. Logo, print, document ke liye. No watermark.",
  alternates: { canonical: PAGE_URL },
  keywords: ["png dpi changer", "png dpi converter", "change png dpi", "png to 300 dpi"],
  openGraph: {
    title: "PNG DPI Changer Online Free",
    description: "PNG image ka DPI badlo - 300 DPI, 600 DPI me.",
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
          PNG DPI Changer Online Free
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          PNG photo ka DPI badalna hai? Yahan se karo. PNG upload karo, <b>300 DPI</b> select karo, download karo.
          PNG ki quality same rahegi, sirf DPI badlega.
        </p>
      </div>
      <DpiChangerClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>PNG Ka DPI Kaise Badle?</h2>
        <ol>
          <li>PNG image upload karo</li>
          <li>Box me <b>300</b> likho</li>
          <li>Download dabao, ho gaya</li>
        </ol>
        <p><b>Q: PNG me DPI badlega?</b><br />A: Haan, PNG me pHYs metadata hota hai, wo badal jayega.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/image-dpi-changer">← Main DPI Changer</a> • <a href="/jpg-dpi-changer">JPG DPI Wala →</a>
        </p>
      </div>
    </>
  );
}
