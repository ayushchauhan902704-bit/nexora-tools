import type { Metadata } from "next";
import DpiChangerClient from "../image-dpi-changer/DpiChangerClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/image-dpi-changer-in-hindi`;

const faqItems = [
  {
    question: "Photo ka DPI kaise badle?",
    answer: "Upar photo upload karo, DPI wale box me 300 likh do, Download pe click karo. Ho gaya, 10 second ka kaam hai.",
  },
  {
    question: "DPI kya hota hai?",
    answer: "DPI ka matlab Dots Per Inch hai. Jitna zyada DPI, utni saaf print aayegi. 300 DPI print ke liye best mana jata hai.",
  },
  {
    question: "Kya photo ka size badlega?",
    answer: "Nahi bhai, photo ka size aur pixel same rahenge, sirf DPI badlega.",
  },
  {
    question: "Kya ye free hai?",
    answer: "Haan, bilkul free hai, koi watermark nahi lagega.",
  },
];

export const metadata: Metadata = {
  title: "Image DPI Changer in Hindi - Photo Ka DPI Kaise Badle",
  description: "Photo ka DPI kaise badle? Hindi me samjho. Photo ko 300 DPI, 600 DPI me badlo free me. Passport, print aur form ke liye. Bina watermark ke.",
  alternates: { canonical: PAGE_URL },
  keywords: ["photo ka dpi kaise badle", "dpi changer hindi", "photo dpi hindi me", "300 dpi hindi"],
  openGraph: {
    title: "Photo Ka DPI Kaise Badle - Hindi Me",
    description: "Hindi me jaano DPI kya hota hai aur photo ka DPI kaise badalte hain.",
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
          Photo Ka DPI Kaise Badle? Hindi Me Samjho
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          Bhai, DPI ka matlab hota hai <b>Dots Per Inch</b>. Matlab 1 inch me kitne dot print honge.
          Jitna zyada DPI, utni saaf print. Agar kisi ne bola hai "300 DPI wali photo bhejo" to ghabrana nahi hai,
          neeche wale tool se 10 second me ho jayega.
        </p>
        <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 12, padding: "12px", marginTop: 12, fontSize: 12, lineHeight: 1.6, color: "#334155" }}>
          <b>DPI Ka Seedha Hisab:</b><br />
          72 DPI = Mobile me dekhne ke liye theek hai, print me phat jayegi<br />
          300 DPI = Print, Passport, Form ke liye best hai<br />
          600 DPI = Bahut hi saaf print ke liye
        </div>
      </div>
      <DpiChangerClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>Photo Ka DPI Badalne Ka Tarika - Step By Step Hindi Me</h2>
        <ol>
          <li>Pehle upar apni photo upload karo</li>
          <li>Ab DPI wale box me 300 likh do</li>
          <li>Download wale button pe click karo, ho gaya!</li>
        </ol>
        <h2 style={{ color: "#0f172a" }}>Aksar Puche Jane Wale Sawal</h2>
        {faqItems.map((f) => (
          <p key={f.question}><b>Q: {f.question}</b><br />A: {f.answer}</p>
        ))}
        <p style={{ marginTop: 16 }}>
          <a href="/image-dpi-changer">← Main DPI Changer</a> • <a href="/image-dpi-changer-300-dpi">300 DPI Wala Page →</a>
        </p>
      </div>
    </>
  );
}
