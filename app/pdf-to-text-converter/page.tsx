import type { Metadata } from "next";
import PdfToWordClient from "../pdf-to-word/PdfToWordClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/pdf-to-text-converter`;

export const metadata: Metadata = {
  title: "PDF to Text Converter Online Free - Extract Text From PDF",
  description: "PDF se text nikalo online free. PDF ka text copy karo, extract karo. Scanned PDF ka bhi text niklega OCR se. Hindi + English supported. No watermark.",
  alternates: { canonical: PAGE_URL },
  keywords: ["pdf to text", "extract text from pdf", "pdf se text nikale", "pdf to text converter"],
  openGraph: {
    title: "PDF to Text Converter - PDF Se Text Nikalo",
    description: "PDF se text nikalo free me. Scanned PDF ka bhi text OCR se.",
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
          PDF to Text Converter - PDF Se Text Nikalo
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          PDF ka text copy karna hai? Yahan se karo. PDF upload karo, text nikal jayega,
          fir <b>Copy Text</b> dabake kahi bhi paste kar do. Scanned PDF ka bhi text niklega.
        </p>
      </div>
      <PdfToWordClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>PDF Se Text Kaise Nikale?</h2>
        <ol>
          <li>PDF upload karo</li>
          <li>Text aane ka wait karo</li>
          <li>Copy Text dabao ya TXT Download kar lo</li>
        </ol>
        <p><b>Q: Scanned PDF ka text niklega?</b><br />A: Haan, OCR se niklega.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/pdf-to-word">← Main PDF to Word</a> • <a href="/pdf-to-word-in-hindi">Hindi Me Samjho →</a>
        </p>
      </div>
    </>
  );
}
