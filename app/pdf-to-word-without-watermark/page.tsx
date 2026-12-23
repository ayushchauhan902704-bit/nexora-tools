import type { Metadata } from "next";
import PdfToWordClient from "../pdf-to-word/PdfToWordClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/pdf-to-word-without-watermark`;

export const metadata: Metadata = {
  title: "PDF to Word Converter Without Watermark - 100% Free",
  description: "Convert PDF to Word without watermark. Free online converter, no signup, no watermark, no limit. Editable DOCX download in 2 seconds. Scanned PDF OCR supported.",
  alternates: { canonical: PAGE_URL },
  keywords: ["pdf to word without watermark", "pdf to word converter no watermark", "free pdf to word no watermark"],
  openGraph: {
    title: "PDF to Word Without Watermark - Free",
    description: "Convert PDF to Word with no watermark. Free, no signup.",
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
          PDF to Word Converter Without Watermark
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          Tired of tools that add a watermark to your Word file? This tool adds <b>no watermark</b>.
          Upload your PDF, download a clean, editable DOCX file. No signup, no logo, no watermark.
          Works for regular PDFs and scanned PDFs with OCR.
        </p>
        <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 12, padding: "12px", marginTop: 12, fontSize: 12, lineHeight: 1.6, color: "#334155" }}>
          <b>Why Choose This Tool?</b><br />
          - 100% Free, No Watermark<br />
          - No Signup, No Email Required<br />
          - Real Editable DOCX File<br />
          - Scanned PDF OCR Supported<br />
          - Private - File Never Uploaded to Server
        </div>
      </div>
      <PdfToWordClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>How to Convert PDF to Word Without Watermark?</h2>
        <ol>
          <li>Upload your PDF file</li>
          <li>Wait for text extraction or OCR to finish</li>
          <li>Click Download Word - Your clean DOCX file is ready</li>
        </ol>
        <p><b>Q: Is it really free without watermark?</b><br />A: Yes, 100% free. No watermark will be added to your Word document.</p>
        <p><b>Q: Do I need to signup?</b><br />A: No, no account needed.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/pdf-to-word">← Main PDF to Word</a> • <a href="/pdf-to-word-without-signup">Without Signup →</a>
        </p>
      </div>
    </>
  );
}
