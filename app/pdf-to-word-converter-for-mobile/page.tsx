import type { Metadata } from "next";
import PdfToWordClient from "../pdf-to-word/PdfToWordClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/pdf-to-word-converter-for-mobile`;

const faqItems = [
  { question: "How to convert PDF to Word in mobile?", answer: "Open NEXORA PDF to Word in your mobile browser, select PDF file, wait for processing and tap Download Word. No app download needed. Works on Android and iPhone." },
  { question: "Is there a PDF to Word app for Android?", answer: "No app needed. This website works like an app in your mobile browser. You can add it to home screen and use it anytime." },
  { question: "Can I convert PDF to Word on iPhone?", answer: "Yes. Open this tool in Safari on iPhone, select PDF from Files or Photos, convert and download DOCX." },
  { question: "Does PDF to Word work on Android mobile?", answer: "Yes. Works on all Android phones - Samsung, Vivo, Oppo, Realme, Xiaomi, OnePlus. No app install needed." },
  { question: "Is PDF to Word for mobile free?", answer: "Yes. 100% free, no watermark, no signup, no app download. Works with mobile internet." },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "PDF to Word Converter for Mobile - Android & iPhone Free | NEXORA",
  description: "Convert PDF to Word on mobile free. PDF to Word for Android & iPhone, no app download. Open in browser, convert PDF to DOCX instantly.",
  keywords: ["pdf to word in mobile", "pdf to word for mobile", "pdf to word android", "pdf to word iphone", "pdf to word mobile app", "pdf to word kaise kare mobile me", "pdf to word converter for android"],
  alternates: { canonical: PAGE_URL },
  openGraph: { type: "website", url: PAGE_URL, title: "PDF to Word for Mobile - Android & iPhone | NEXORA", description: "Convert PDF to Word on mobile, no app needed. Free for Android & iPhone.", siteName: "NEXORA Tools" },
  twitter: { card: "summary_large_image", title: "PDF to Word for Mobile | NEXORA", description: "PDF to Word on mobile, no app, free." },
};

export default function Page() {
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqItems.map((i) => ({ "@type": "Question", name: i.question, acceptedAnswer: { "@type": "Answer", text: i.answer } })) };
  const pStyle: React.CSSProperties = { margin: "0 0 10px", color: "#6f6a7e", fontSize: 11, lineHeight: 1.85 };
  const h2Style: React.CSSProperties = { margin: "21px 0 8px", color: "#28223c", fontSize: 15, fontWeight: 900 };
  return (
    <>
      <PdfToWordClient />
      <section style={{ padding: "0 0 45px", color: "#514c61", fontFamily: "Inter, system-ui, sans-serif" }}>
        <div style={{ width: "min(790px, calc(100% - 28px))", margin: "0 auto" }}>
          <article style={{ padding: 21, border: "1px solid #eae5f7", borderRadius: 19, background: "#fff", boxShadow: "0 12px 38px rgba(78,55,145,0.045)" }}>
            <h2 style={{ margin: "0 0 8px", color: "#28223c", fontSize: 15, fontWeight: 900 }}>PDF to Word Converter for Mobile - Android & iPhone</h2>
            <p style={pStyle}>No laptop? No problem. NEXORA PDF to Word Converter for Mobile works directly in your phone browser. No app download, no signup, no storage full problem. Just open, select PDF and download Word.</p>
            <p style={pStyle}>Best for - Mobile me PDF to Word kaise kare, Android me resume edit karna hai, iPhone me PDF to Word karna hai.</p>
            <h2 style={h2Style}>How to Convert PDF to Word in Mobile - 3 Steps</h2>
            <ol style={{ margin: "8px 0 12px", paddingLeft: 21, color: "#6f6a7e", fontSize: 11, lineHeight: 1.85 }}>
              <li>Open this page in Chrome / Safari in mobile</li>
              <li>Tap Select File - Choose PDF from Files / Gallery</li>
              <li>Tap Download Word - DOCX save ho jayega</li>
            </ol>
            <h2 style={h2Style}>Why Best for Mobile?</h2>
            <ul style={{ margin: "8px 0 12px", paddingLeft: 21, color: "#6f6a7e", fontSize: 11, lineHeight: 1.85 }}>
              <li>No App Install - Browser me hi chalta hai</li>
              <li>Works on Android + iPhone + Tablet</li>
              <li>Small Size - Phone hang nahi hoga</li>
              <li>Scanned PDF + Photo to Word also works on mobile</li>
              <li>Free, No Watermark, No Signup</li>
            </ul>
            <h2 style={h2Style}>Frequently Asked Questions</h2>
            <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
              {faqItems.map((item) => (
                <details key={item.question} style={{ padding: "12px 13px", border: "1px solid #ece7f7", borderRadius: 11, background: "#fbfaff" }}>
                  <summary style={{ cursor: "pointer", color: "#494064", fontSize: 11, fontWeight: 850 }}>{item.question}</summary>
                  <p style={{ margin: "9px 0 0", color: "#777187", fontSize: 10.5, lineHeight: 1.75 }}>{item.answer}</p>
                </details>
              ))}
            </div>
            <p style={pStyle}>Try also: <a href="/pdf-to-word" style={{ color: "#7153ce", fontWeight: 800, textDecoration: "none" }}>PDF to Word</a> • <a href="/jpg-to-word-converter" style={{ color: "#7153ce", fontWeight: 800, textDecoration: "none" }}>JPG to Word</a> • <a href="/pdf-to-word-without-signup" style={{ color: "#7153ce", fontWeight: 800, textDecoration: "none" }}>Without Signup</a></p>
          </article>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
