import type { Metadata } from "next";
import PdfToWordClient from "./PdfToWordClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/pdf-to-word`;

const faqItems = [
  { question: "Is PDF to Word Converter free?", answer: "Yes. 100% free, no sign up, no watermark, no limit for normal use." },
  { question: "How to convert PDF to Word?", answer: "Upload PDF, wait 2 seconds, then click Word Download. File .doc me download hogi, jo MS Word aur Google Docs me khulegi." },
  { question: "Is my PDF safe?", answer: "Yes. PDF kabhi server pe upload nahi hoti. Sab kuch aapke browser me hota hai, 100% private." },
  { question: "Does it work for scanned / photo PDF?", answer: "Yes. Agar PDF photo wali hai to uske pages photo ban ke milenge, jinko aap download kar sakte ho." },
  { question: "Can I use it on mobile?", answer: "Yes. Android, iPhone, tablet, laptop sab me chalega. Koi app nahi chahiye." },
  { question: "Why is my PDF showing as images?", answer: "Kyunki wo scanned / photo wali PDF hai, usme text hota hi nahi. Isliye tool usko photo ke roop me dikhata hai." },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "PDF to Word Converter FREE - No Sign Up, No Watermark | Nexora",
  description: "Convert PDF to Word FREE in 2 seconds. No Sign Up, No Watermark, 100% Private. Text PDF to editable Word + Scanned PDF to images. Try Now!",
  keywords: ["pdf to word", "pdf to word converter free", "pdf to word online", "convert pdf to word", "pdf se word banaye", "pdf to doc"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", url: PAGE_URL, title: "PDF to Word Converter FREE - No Sign Up | Nexora", description: "Convert PDF to Word in 2 seconds. Free, Private, No Watermark. Text + Scanned PDF both supported.", siteName: "thenexoratools", locale: "en_US" },
  twitter: { card: "summary_large_image", title: "PDF to Word Converter FREE - No Sign Up", description: "Convert PDF to Word in 2 seconds. Free, Private, No Watermark." },
};

export default function PdfToWordPage() {
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqItems.map((i) => ({ "@type": "Question", name: i.question, acceptedAnswer: { "@type": "Answer", text: i.answer } })) };
  const webAppSchema = { "@context": "https://schema.org", "@type": "WebApplication", name: "PDF to Word Converter", url: PAGE_URL, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", isAccessibleForFree: true, inLanguage: "en" };
  const breadcrumbSchema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "PDF to Word", item: PAGE_URL }] };

  return (
    <>
      <PdfToWordClient />
      <section style={{ width: "min(760px, calc(100% - 28px))", margin: "0 auto", padding: "0 0 50px", color: "#4b5563", fontFamily: "Inter, system-ui, sans-serif" }}>
        <div style={{ background: "#fff", border: "1px solid #d1fae5", borderRadius: 18, padding: 18 }}>
          <h2 style={{ margin: "0 0 8px", color: "#111827", fontSize: 16, fontWeight: 900 }}>PDF to Word Converter - Free & Fast</h2>
          <p style={{ margin: 0, fontSize: 11, lineHeight: 1.7 }}>Upload PDF, get Word in 2 seconds. Text wali PDF ka editable text niklega, Photo wali (Scanned) PDF ke pages photo ban ke milenge. Koi upload nahi, koi login nahi.</p>
          <h2 style={{ margin: "20px 0 8px", color: "#111827", fontSize: 15, fontWeight: 900 }}>PDF to Word Kaise Kare?</h2>
          <p style={{ margin: 0, fontSize: 11, lineHeight: 1.7 }}>1. PDF Upload Karo - 2. Wait Karo - 3. Word Download Dabao. Bas!</p>
          <h2 style={{ margin: "20px 0 8px", color: "#111827", fontSize: 15, fontWeight: 900 }}>PDF to Word FAQ</h2>
          <div style={{ display: "grid", gap: 9 }}>
            {faqItems.map((item) => (
              <details key={item.question} style={{ border: "1px solid #d1fae5", borderRadius: 12, padding: "10px 12px", background: "#f0fdf4" }}>
                <summary style={{ cursor: "pointer", color: "#065f46", fontSize: 11, fontWeight: 850 }}>{item.question}</summary>
                <p style={{ margin: "8px 0 0", fontSize: 10.5, lineHeight: 1.6 }}>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
