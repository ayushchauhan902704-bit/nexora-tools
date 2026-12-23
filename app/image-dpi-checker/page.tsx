import type { Metadata } from "next";
import DpiChangerClient from "../image-dpi-changer/DpiChangerClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/image-dpi-checker`;

export const metadata: Metadata = {
  title: "Image DPI Checker Online Free - Photo Ka DPI Check Karo",
  description: "Photo ka DPI check karo online free. Apni photo ka DPI kitna hai, 72 hai ya 300 hai, abhi check karo. JPG, PNG supported.",
  alternates: { canonical: PAGE_URL },
  keywords: ["image dpi checker", "photo dpi check", "check dpi of image", "photo ka dpi kaise check kare"],
  openGraph: {
    title: "Image DPI Checker - Photo Ka DPI Check Karo",
    description: "Apni photo ka DPI kitna hai? Abhi check karo free me.",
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
          Image DPI Checker - Photo Ka DPI Check Karo
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          Pata nahi photo ka DPI kitna hai? <b>72 hai ya 300 hai?</b>
          Neeche photo upload karo, pehle uska size dikhega, fir usi tool se usko 300 DPI me badal bhi sakte ho.
        </p>
        <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 12, padding: "12px", marginTop: 12, fontSize: 12, lineHeight: 1.6, color: "#334155" }}>
          <b>DPI Kaise Pata Kare?</b><br />
          - Photo upload karo, neeche uska pixel size dikhega<br />
          - Agar print me photo phat rahi hai, to samjho 72 DPI hai<br />
          - Agar print saaf aa raha hai, to samjho 300 DPI hai<br />
          - Pakka karne ke liye is tool se 300 DPI me badal lo
        </div>
      </div>
      <DpiChangerClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>Photo Ka DPI Kaise Check Kare?</h2>
        <ol>
          <li>Photo upload karo</li>
          <li>Uska pixel size dekh lo</li>
          <li>Agar 300 chahiye to box me 300 likh ke download kar lo</li>
        </ol>
        <p><b>Q: Mobile photo ka DPI kitna hota hai?</b><br />A: Aksar 72 DPI hota hai.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/image-dpi-changer">← Main DPI Changer</a> • <a href="/image-dpi-changer-300-dpi">300 DPI Wala →</a>
        </p>
      </div>
    </>
  );
}
