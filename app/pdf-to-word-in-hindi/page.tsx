import type { Metadata } from "next";
import PdfToWordClient from "../pdf-to-word/PdfToWordClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/pdf-to-word-in-hindi`;

export const metadata: Metadata = {
  title: "PDF to Word in Hindi - PDF Ko Word Me Kaise Badle | Free",
  description: "PDF ko Word me kaise badle? Hindi me samjho. PDF se Word banao free me, bina login, bina watermark. Scanned PDF ka bhi text niklega. Photo wali PDF bhi chalegi.",
  alternates: { canonical: PAGE_URL },
  keywords: ["pdf to word hindi", "pdf ko word me kaise badle", "pdf se word banaye", "pdf ka word kaise banaye"],
  openGraph: {
    title: "PDF Ko Word Me Kaise Badle - Hindi Me",
    description: "Hindi me jaano PDF ko Word me kaise badalte hain. Free, bina watermark ke.",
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
          PDF Ko Word Me Kaise Badle? Hindi Me Samjho
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>
          Bhai, PDF ko Word me badalna bahut aasan hai. Upar PDF upload karo, 2 second ruko, Word Download dabao.
          Agar PDF <b>Photo wali (Scanned)</b> hai to bhi tension nahi, ye tool uska bhi text nikal lega - OCR se.
          Hindi wali PDF ho to upar <b>English + Hindi</b> select kar lena.
        </p>
        <div style={{ background: "#f0ebff", border: "1px solid #d9cef8", borderRadius: 12, padding: "12px", marginTop: 12, fontSize: 12, lineHeight: 1.6, color: "#334155" }}>
          <b>PDF Ke 2 Type Hote Hain:</b><br />
          1. <b>Text wali PDF</b> - Jiska text copy hota hai, ye turant Word ban jayegi<br />
          2. <b>Photo wali PDF</b> - Jiska text copy nahi hota, ye scanned hoti hai, iska text OCR se niklega, thoda time lagega
        </div>
      </div>
      <PdfToWordClient />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 16px 30px", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.7, color: "#475569" }}>
        <h2 style={{ color: "#0f172a" }}>PDF Se Word Banane Ka Tarika</h2>
        <ol>
          <li>Upar apni PDF upload karo</li>
          <li>Agar Hindi PDF hai to English + Hindi select karo</li>
          <li>Word Download dabao, ho gaya!</li>
        </ol>
        <p><b>Q: Kya ye free hai?</b><br />A: Haan, 100% free hai, koi watermark nahi lagega.</p>
        <p><b>Q: Photo wali PDF ka Word banega?</b><br />A: Haan, OCR se uska bhi text nikal jayega.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/pdf-to-word">← Main PDF to Word</a> • <a href="/pdf-to-text-converter">PDF to Text Wala →</a>
        </p>
      </div>
    </>
  );
}
