import type { Metadata } from "next";
import PdfToWordClient from "../pdf-to-word/PdfToWordClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/pdf-to-word-for-resume`;

export const metadata: Metadata = {
  title: "PDF to Word Converter for Resume / CV - Edit Your Resume Free",
  description: "Convert PDF resume to editable Word. Edit your CV, change name, phone, experience. Free online, no watermark. Scanned resume OCR supported.",
  alternates: { canonical: PAGE_URL },
  keywords: ["pdf resume to word", "convert cv pdf to word", "pdf to word for resume", "edit pdf resume"],
  openGraph: {
    title: "PDF to Word for Resume - Edit Your CV",
    description: "Convert PDF resume to editable Word and edit it free.",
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
          PDF to Word Converter for Resume / CV
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          Got a PDF resume and need to edit it? Convert it to an <b>editable Word</b> file here.
          Change your name, phone number, skills, experience - everything becomes editable.
          Perfect for job applications, LinkedIn, and interview updates.
        </p>
      </div>
      <PdfToWordClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>How to Edit PDF Resume in Word?</h2>
        <ol>
          <li>Upload your PDF resume</li>
          <li>Download Word file</li>
          <li>Open in MS Word / Google Docs and edit anything</li>
        </ol>
        <p><b>Q: Will my resume formatting stay same?</b><br />A: Text will be extracted perfectly. Complex design may need small adjustment in Word.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/pdf-to-word">← Main PDF to Word</a> • <a href="/pdf-to-word-without-watermark">Without Watermark →</a>
        </p>
      </div>
    </>
  );
}
