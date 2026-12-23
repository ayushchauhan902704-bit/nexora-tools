import type { Metadata } from "next";
import DpiChangerClient from "../image-dpi-changer/DpiChangerClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/image-dpi-changer-300-dpi`;

const faqItems = [
  {
    question: "How to change photo to 300 DPI?",
    answer: "Upload your photo, enter 300 in the DPI box or select 300 DPI preset, then click Download. Your photo will be saved with 300 DPI metadata, pixel size will remain same.",
  },
  {
    question: "Is 300 DPI good for printing?",
    answer: "Yes, 300 DPI is the standard for high-quality printing. Print shop, passport and visa forms mostly ask for 300 DPI.",
  },
  {
    question: "Will changing to 300 DPI increase photo quality?",
    answer: "No, it only changes DPI metadata. It does not add new pixels. If photo is already blurry, it will remain blurry.",
  },
  {
    question: "Is this 300 DPI changer free?",
    answer: "Yes, 100% free. No signup, no watermark.",
  },
];

export const metadata: Metadata = {
  title: "Change Photo to 300 DPI Online Free - For Printing & Passport",
  description: "Change photo to 300 DPI online free in 5 seconds. For printing, passport, visa & documents. JPG, PNG, HEIC supported. No watermark, no signup.",
  alternates: { canonical: PAGE_URL },
  keywords: ["change photo to 300 dpi", "300 dpi converter", "photo 300 dpi", "image to 300 dpi"],
  openGraph: {
    title: "Change Photo to 300 DPI Online Free",
    description: "Photo ko 300 DPI me badlo - Printing, Passport, Visa ke liye. Free, no watermark.",
    url: PAGE_URL,
    type: "website",
    siteName: "NEXORA",
  },
};

export default function Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "20px 16px 0", fontFamily: "system-ui, sans-serif" }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, lineHeight: 1.2, color: "#0f172a", textAlign: "center" }}>
          Change Photo to 300 DPI Online Free
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          Agar print shop wala ya form wala bol raha hai <b>300 DPI chahiye</b>, to yehi tool use karo.
          Photo upload karo, 300 select karo, Download karo. Pixel same rahenge, sirf DPI badlega.
          Passport, Visa, School Form aur Printing ke liye 300 DPI sabse zyada manga jata hai.
        </p>
        <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 12, padding: "12px", marginTop: 12, fontSize: 12, lineHeight: 1.6, color: "#57534e" }}>
          <b style={{ color: "#d97706" }}>300 DPI Kyu Chahiye?</b> Kyunki 300 DPI pe print sabse saaf aata hai.
          72 DPI wali photo print karoge to phat jayegi. 300 DPI wali photo print me ekdum sharp dikhegi.
        </div>
      </div>
      <DpiChangerClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>How to Change Photo to 300 DPI?</h2>
        <ol>
          <li>Upar photo upload karo - JPG, PNG ya HEIC</li>
          <li>DPI wale box me <b>300</b> likho ya 300 DPI wale button pe click karo</li>
          <li>Download button dabao, photo 300 DPI me download ho jayegi</li>
        </ol>
        <h2 style={{ color: "#0f172a" }}>300 DPI FAQ</h2>
        {faqItems.map((f) => (
          <p key={f.question}><b>Q: {f.question}</b><br />A: {f.answer}</p>
        ))}
        <p style={{ marginTop: 16 }}>
          <a href="/image-dpi-changer">← Main DPI Changer</a> • <a href="/image-dpi-changer-in-hindi">Hindi Me Samjho →</a>
        </p>
      </div>
    </>
  );
}
