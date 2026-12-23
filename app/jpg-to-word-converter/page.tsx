import type { Metadata } from "next";
import PdfToWordClient from "../pdf-to-word/PdfToWordClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/jpg-to-word-converter`;

const faqItems = [
  { question: "How to convert JPG to Word?", answer: "Open NEXORA JPG to Word Converter, select JPG, PNG or WebP image, wait for OCR to read text and download DOCX Word file. Free, no signup." },
  { question: "Can I convert photo to Word?", answer: "Yes. Take a clear photo of printed document, upload it here. OCR will read printed text and create editable Word document." },
  { question: "Can I convert PNG to Word?", answer: "Yes. JPG, JPEG, PNG and WebP images are supported for OCR to Word conversion." },
  { question: "Does JPG to Word support Hindi?", answer: "Yes. Select Hindi or English + Hindi for Hindi documents, and English for English documents before processing." },
  { question: "Is JPG to Word free?", answer: "Yes. It is 100% free, no watermark, no signup, no limit. Works on mobile and laptop." },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "JPG to Word Converter Free Online - Image to Word with OCR | NEXORA",
  description: "Convert JPG to Word free online. Convert JPG, PNG, photo to editable Word DOCX with OCR. Image to Word converter, no signup, no watermark.",
  keywords: ["jpg to word", "jpg to word converter", "image to word", "image to word converter", "photo to word", "png to word", "picture to word", "jpg to docx", "image to text word"],
  alternates: { canonical: PAGE_URL },
  openGraph: { type: "website", url: PAGE_URL, title: "JPG to Word Converter Free with OCR | NEXORA", description: "Convert JPG, PNG, photo to Word DOCX with OCR. Free, no signup.", siteName: "NEXORA Tools" },
  twitter: { card: "summary_large_image", title: "JPG to Word Converter | NEXORA", description: "Convert image to Word free online with OCR." },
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
            <h2 style={{ margin: "0 0 8px", color: "#28223c", fontSize: 15, fontWeight: 900 }}>JPG to Word Converter - Image to Word Free</h2>
            <p style={pStyle}>Have a photo of a document, notes, or book page? NEXORA JPG to Word Converter uses OCR to read printed text from your JPG, PNG or WebP image and creates an editable Word DOCX file. No typing needed.</p>
            <p style={pStyle}>Best for students - photo of notes to Word, photo of book to Word, screenshot to Word, Aadhaar / PAN photo to Word text.</p>
            <h2 style={h2Style}>How to Convert JPG to Word</h2>
            <ol style={{ margin: "8px 0 12px", paddingLeft: 21, color: "#6f6a7e", fontSize: 11, lineHeight: 1.85 }}>
              <li>Select JPG / PNG / WebP image from your phone</li>
              <li>Choose OCR Language - English, Hindi or English + Hindi</li>
              <li>Wait for OCR to read text</li>
              <li>Download DOCX or Copy Text</li>
            </ol>
            <h2 style={h2Style}>Features</h2>
            <ul style={{ margin: "8px 0 12px", paddingLeft: 21, color: "#6f6a7e", fontSize: 11, lineHeight: 1.85 }}>
              <li>JPG, JPEG, PNG, WebP to Word</li>
              <li>Photo to Word with OCR</li>
              <li>Hindi + English OCR</li>
              <li>Free, No Watermark, No Signup</li>
              <li>Works on Android + iPhone</li>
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
            <p style={pStyle}>Try also: <a href="/pdf-to-word" style={{ color: "#7153ce", fontWeight: 800, textDecoration: "none" }}>PDF to Word</a> • <a href="/pdf-to-word-without-signup" style={{ color: "#7153ce", fontWeight: 800, textDecoration: "none" }}>Without Signup</a> • <a href="/pdf-to-word-converter-for-mobile" style={{ color: "#7153ce", fontWeight: 800, textDecoration: "none" }}>Mobile PDF to Word</a></p>
          </article>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
