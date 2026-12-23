import type { Metadata } from "next";
import PdfToWordClient from "../pdf-to-word/PdfToWordClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/scanned-pdf-to-word`;

export const metadata: Metadata = {
  title: "Scanned PDF to Word Converter Online Free - OCR | NEXORA",
  description: "Scanned PDF ko Word me badlo free me. Photo wali PDF ka text OCR se nikalo. Hindi + English OCR. Bina login, bina watermark. Abhi try karo.",
  alternates: { canonical: PAGE_URL },
  keywords: ["scanned pdf to word", "photo wali pdf ko word me badle", "scanned pdf ocr", "scan pdf to word"],
  openGraph: {
    title: "Scanned PDF to Word - OCR Se Text Nikalo",
    description: "Photo wali PDF ka Word banao - OCR se. Free, bina watermark ke.",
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
          Scanned PDF to Word Converter - Photo Wali PDF Ka Word Banao
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          Teri PDF photo wali hai? Jiska text copy nahi hota? Tension mat le.
          Ye tool <b>OCR</b> se us photo me se text padh ke Word bana dega.
          Hindi wali scanned PDF ho to upar <b>English + Hindi</b> select kar lena.
        </p>
        <div style={{ background: "#fffaf0", border: "1px solid #f3e6c6", borderRadius: 12, padding: "12px", marginTop: 12, fontSize: 12, lineHeight: 1.6, color: "#57534e" }}>
          <b>Scanned PDF Kaise Pehchane?</b><br />
          - Uska text copy nahi hota<br />
          - Wo actually photo hoti hai, PDF ke andar<br />
          - Iska Word normal tool se nahi banta, OCR chahiye hota hai - Jo is tool me hai
        </div>
      </div>
      <PdfToWordClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>Scanned PDF Ko Word Me Kaise Badle?</h2>
        <ol>
          <li>Scanned PDF upload karo</li>
          <li>OCR language select karo - Hindi hai to English + Hindi</li>
          <li>Thoda wait karo, OCR ko time lagta hai</li>
          <li>Word Download dabao</li>
        </ol>
        <p><b>Q: Scanned PDF ka Word 100% sahi banega?</b><br />A: Agar scan saaf hai to 95% sahi banega. Agar scan blur hai to thodi galti aa sakti hai, check karke sahi kar lena.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/pdf-to-word">← Main PDF to Word</a> • <a href="/pdf-to-word-in-hindi">Hindi Me Samjho →</a>
        </p>
      </div>
    </>
  );
}
