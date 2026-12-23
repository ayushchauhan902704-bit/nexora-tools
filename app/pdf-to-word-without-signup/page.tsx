import type { Metadata } from "next";
import PdfToWordClient from "../pdf-to-word/PdfToWordClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/pdf-to-word-without-signup`;

const faqItems = [
  { question: "How to convert PDF to Word without signup?", answer: "Open NEXORA PDF to Word Converter, select your PDF, wait for processing and download DOCX. No account, no email, no login is required." },
  { question: "Is PDF to Word without signup really free?", answer: "Yes. This tool is 100% free forever. No trial, no watermark, no signup and no hidden charges." },
  { question: "Do I need to create an account to download Word file?", answer: "No. You can download DOCX or TXT file directly without creating an account or entering email." },
  { question: "Can I convert scanned PDF to Word without signup?", answer: "Yes. Scanned PDF pages are processed with OCR in your browser. No signup is needed for OCR also." },
  { question: "Is my PDF safe without signup?", answer: "Yes. Your PDF is processed locally in your browser. It is not uploaded to a NEXORA server." },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "PDF to Word Without Signup - Free, No Email, No Login | NEXORA",
  description: "Convert PDF to Word without signup, no email, no login. Free online PDF to Word converter. Extract text, download DOCX instantly. No account needed.",
  keywords: ["pdf to word without signup", "pdf to word no signup", "pdf to word without login", "pdf to word no email", "pdf to word free no sign up", "convert pdf to word without account", "pdf to word online free no signup"],
  alternates: { canonical: PAGE_URL },
  openGraph: { type: "website", url: PAGE_URL, title: "PDF to Word Without Signup | NEXORA", description: "Convert PDF to Word without signup, no email, no login. Free, private, instant DOCX download.", siteName: "NEXORA Tools" },
  twitter: { card: "summary_large_image", title: "PDF to Word Without Signup | NEXORA", description: "Free PDF to Word, no signup, no login, no email. Download DOCX instantly." },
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
            <h2 style={{ margin: "0 0 8px", color: "#28223c", fontSize: 15, fontWeight: 900 }}>PDF to Word Without Signup - Free, No Login</h2>
            <p style={pStyle}>Tired of websites that ask for email before downloading? NEXORA PDF to Word Converter works without signup, without login and without email. Just select your PDF, convert and download Word file. No account needed, ever.</p>
            <p style={pStyle}>This is best for students and job seekers who want to convert PDF to Word quickly for resume, assignment, notes or forms. No waiting, no OTP, no verification.</p>
            <h2 style={h2Style}>How to Convert PDF to Word Without Signup</h2>
            <ol style={{ margin: "8px 0 12px", paddingLeft: 21, color: "#6f6a7e", fontSize: 11, lineHeight: 1.85 }}>
              <li>Open this page - No signup needed</li>
              <li>Select PDF file from your phone or laptop</li>
              <li>Wait for text extraction or OCR</li>
              <li>Click Download Word - DOCX file downloads instantly</li>
            </ol>
            <h2 style={h2Style}>Why NEXORA is Best Without Signup Tool?</h2>
            <ul style={{ margin: "8px 0 12px", paddingLeft: 21, color: "#6f6a7e", fontSize: 11, lineHeight: 1.85 }}>
              <li>No Email, No Login, No Account</li>
              <li>Free Forever, No Watermark</li>
              <li>Works on Mobile + Laptop</li>
              <li>Scanned PDF + Image OCR also free</li>
              <li>100% Private - File never leaves your browser</li>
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
            <p style={pStyle}>Try also: <a href="/pdf-to-word" style={{ color: "#7153ce", fontWeight: 800, textDecoration: "none" }}>PDF to Word</a> • <a href="/jpg-to-word-converter" style={{ color: "#7153ce", fontWeight: 800, textDecoration: "none" }}>JPG to Word</a> • <a href="/pdf-to-word-converter-for-mobile" style={{ color: "#7153ce", fontWeight: 800, textDecoration: "none" }}>Mobile PDF to Word</a></p>
          </article>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
