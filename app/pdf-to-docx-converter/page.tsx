import type { Metadata } from "next";
import PdfToWordClient from "../pdf-to-word/PdfToWordClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/pdf-to-docx-converter`;

export const metadata: Metadata = {
  title: "PDF to DOCX Converter Online Free - Editable Word File",
  description: "PDF to DOCX converter online free. PDF ko editable .docx file me badlo. MS Word me khulne wali asli DOCX file. No watermark, no signup.",
  alternates: { canonical: PAGE_URL },
  keywords: ["pdf to docx", "pdf to docx converter", "pdf to doc", "convert pdf to docx"],
  openGraph: {
    title: "PDF to DOCX Converter - Editable Word File",
    description: "PDF ko asli DOCX me badlo - Word me edit karo.",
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
          PDF to DOCX Converter - Editable Word File Banao
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          Tujhe <b>.docx</b> file chahiye? Wahi jo MS Word me khulti hai aur edit hoti hai?
          To yahi se bana le. Ye tool asli DOCX banata hai, nakli .doc nahi.
        </p>
      </div>
      <PdfToWordClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>PDF Ko DOCX Me Kaise Badle?</h2>
        <ol>
          <li>PDF upload karo</li>
          <li>Word Download dabao</li>
          <li>.docx file download ho jayegi, Word me khol ke edit karo</li>
        </ol>
        <p><b>Q: DOC aur DOCX me kya farak hai?</b><br />A: DOC purana hai, DOCX naya aur best hai. DOCX me edit karna aasan hai aur file halki hoti hai.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/pdf-to-word">← Main PDF to Word</a> • <a href="/scanned-pdf-to-word">Scanned PDF Wala →</a>
        </p>
      </div>
    </>
  );
}
