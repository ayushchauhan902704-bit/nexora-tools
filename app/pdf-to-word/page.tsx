import type { Metadata } from "next";
import PdfToWordClient from "./PdfToWordClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/pdf-to-word`;

const faqItems = [
  {
    question: "How can I convert a PDF to Word online for free?",
    answer:
      "Open the NEXORA PDF to Word Converter, select your PDF file, and wait for text extraction or OCR processing to finish. Then select Download Word to save an editable DOCX document. No account or paid subscription is required.",
  },
  {
    question: "Can I convert a scanned PDF into an editable Word document?",
    answer:
      "Yes. Scanned PDFs usually contain page images instead of selectable text. This tool uses Optical Character Recognition (OCR) to recognize printed text on scanned pages and place the extracted text into a Word document. Results depend on scan quality and document clarity.",
  },
  {
    question: "Can I convert JPG or PNG images to Word?",
    answer:
      "Yes. You can select JPG, JPEG, PNG or WebP images. The OCR feature reads visible printed text in the image and lets you download the recognized text as a DOCX Word document or TXT file.",
  },
  {
    question: "Does this PDF to Word converter support Hindi?",
    answer:
      "Yes. Choose Hindi or English + Hindi in the OCR language selector before processing a scanned PDF or image. Select English for documents that contain English text. OCR accuracy depends on image quality, font and language.",
  },
  {
    question: "Will the converted Word document look exactly like the original PDF?",
    answer:
      "The converter focuses on extracting editable text. Basic text and page separation are included, but complex layouts, columns, tables, fonts, images and exact formatting may not be preserved perfectly.",
  },
  {
    question: "Is my PDF uploaded to a server?",
    answer:
      "Your selected PDF or image is processed locally in your browser by this tool. It is not sent to a NEXORA conversion server. The required PDF, OCR and document-generation libraries or language data may be downloaded from public CDNs.",
  },
  {
    question: "Can I use this tool on an iPhone or Android phone?",
    answer:
      "Yes. The tool is designed for modern mobile and desktop browsers. You can select a document from a supported device, extract its text and download the resulting DOCX or TXT file.",
  },
  {
    question: "What file types can I use?",
    answer:
      "You can select PDF documents and JPG, JPEG, PNG or WebP images. The maximum supported input file size is 50 MB.",
  },
  {
    question: "Can I copy the extracted text without downloading a file?",
    answer:
      "Yes. After processing, use the Copy Text button to copy the extracted text. You can paste it into Microsoft Word, Google Docs, an email or another text editor.",
  },
  {
    question: "Why was some text not recognized?",
    answer:
      "OCR results can be affected by blurry scans, low resolution, shadows, rotated pages, handwriting, unusual fonts and complex backgrounds. For better results, use a clear, straight and high-resolution scan and select the correct OCR language.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "PDF to Word Converter Free Online – Scanned PDF & Image OCR | NEXORA",
  description:
    "Convert PDF to editable Word online for free. Extract text from regular and scanned PDFs, or JPG, PNG and WebP images with OCR. Download DOCX or TXT. No sign-up.",
  keywords: [
    "PDF to Word",
    "PDF to Word converter",
    "PDF to Word converter free",
    "convert PDF to Word online",
    "PDF to DOCX",
    "PDF to DOC",
    "scanned PDF to Word",
    "OCR PDF to Word",
    "image to Word converter",
    "JPG to Word",
    "PNG to Word",
    "PDF text extractor",
    "PDF to editable Word",
    "PDF to Word online free",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Free PDF to Word Converter with OCR | NEXORA",
    description:
      "Extract editable text from PDFs, scanned documents and images. Download Word DOCX or TXT files online for free.",
    siteName: "NEXORA Tools",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free PDF to Word Converter with OCR | NEXORA",
    description:
      "Convert regular and scanned PDFs or images into editable Word text. Free online tool, no sign-up.",
  },
};

export default function PdfToWordPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "NEXORA PDF to Word Converter",
    url: PAGE_URL,
    description:
      "A free browser-based PDF and image text extractor with OCR and editable Word document download.",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript and a modern web browser.",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "PDF to Word Converter",
        item: PAGE_URL,
      },
    ],
  };

  const h2Style: React.CSSProperties = { margin: "21px 0 8px", color: "#28223c", fontSize: 15, lineHeight: 1.4, fontWeight: 900 };
  const pStyle: React.CSSProperties = { margin: "0 0 10px", color: "#6f6a7e", fontSize: 11, lineHeight: 1.85 };
  const listStyle: React.CSSProperties = { margin: "8px 0 12px", paddingLeft: 21, color: "#6f6a7e", fontSize: 11, lineHeight: 1.85 };
  const liStyle: React.CSSProperties = { margin: "5px 0", paddingLeft: 2, color: "#6f6a7e", fontSize: 11, lineHeight: 1.85 };

  return (
    <>
      <PdfToWordClient />

      <section style={{ padding: "0 0 45px", color: "#514c61", fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}>
        <div style={{ width: "min(790px, calc(100% - 28px))", margin: "0 auto" }}>
          <article style={{ padding: 21, border: "1px solid #eae5f7", borderRadius: 19, background: "#fff", boxShadow: "0 12px 38px rgba(78, 55, 145, 0.045)" }}>
            <h2 style={{ margin: "0 0 8px", color: "#28223c", fontSize: 15, lineHeight: 1.4, fontWeight: 900 }}>Free PDF to Word Converter Online</h2>
            <p style={pStyle}>
              Need to edit text from a PDF document? The NEXORA PDF to Word
              Converter helps you extract text from PDF files and create an
              editable Microsoft Word document. Select a PDF, let the tool
              process its pages, and download the result as a DOCX file.
            </p>
            <p style={pStyle}>
              You can also use the tool to recognize text in scanned PDF pages
              and supported image files. It includes OCR (Optical Character
              Recognition), which helps turn printed text in document images
              into editable text.
            </p>

            <h2 style={h2Style}>Convert Regular and Scanned PDFs to Word</h2>
            <p style={pStyle}>
              Not all PDF documents store text in the same way. A regular
              digital PDF often contains selectable text that can be extracted
              directly. A scanned PDF usually contains pictures of document
              pages, so its text needs to be recognized using OCR.
            </p>
            <p style={pStyle}>
              NEXORA checks PDF pages and extracts available text. When a page
              does not contain usable text, the tool can render that page and
              use OCR to recognize printed content. This makes it useful for
              many scanned documents, forms, notes and paper records.
            </p>

            <h2 style={h2Style}>Image to Word Converter with OCR</h2>
            <p style={pStyle}>
              You can also select a JPG, JPEG, PNG or WebP image. The OCR
              engine analyzes the image and extracts recognizable printed
              text. After processing, copy the result or download it as an
              editable Word document.
            </p>
            <p style={pStyle}>
              This can be helpful when you have a photograph of a printed
              document, a scanned page saved as an image, or text that you want
              to reuse in a document.
            </p>

            <h2 style={h2Style}>How to Convert PDF to Word</h2>
            <ol style={listStyle}>
              <li style={liStyle}>
                <strong style={{ color: "#454057" }}>Select your file:</strong> Choose a PDF, JPG, JPEG, PNG
                or WebP file from your device.
              </li>
              <li style={liStyle}>
                <strong style={{ color: "#454057" }}>Choose an OCR language:</strong> Select English, Hindi
                or English + Hindi for scanned pages and images.
              </li>
              <li style={liStyle}>
                <strong style={{ color: "#454057" }}>Wait for processing:</strong> The tool extracts
                selectable PDF text and uses OCR when required.
              </li>
              <li style={liStyle}>
                <strong style={{ color: "#454057" }}>Check the preview:</strong> Review the extracted text
                before downloading.
              </li>
              <li style={liStyle}>
                <strong style={{ color: "#454057" }}>Download or copy:</strong> Save the result as a DOCX
                Word document or TXT file, or copy the text.
              </li>
            </ol>

            <h2 style={h2Style}>Features of the NEXORA PDF to Word Tool</h2>
            <ul style={listStyle}>
              <li style={liStyle}>Extract text from regular digital PDF documents.</li>
              <li style={liStyle}>Recognize printed text in scanned PDF pages using OCR.</li>
              <li style={liStyle}>Extract text from JPG, JPEG, PNG and WebP images.</li>
              <li style={liStyle}>English, Hindi and English + Hindi OCR language choices.</li>
              <li style={liStyle}>Create editable DOCX Word documents.</li>
              <li style={liStyle}>Copy extracted text or download it as a TXT file.</li>
              <li style={liStyle}>Process multi-page PDF documents sequentially.</li>
              <li style={liStyle}>Preview extracted text and selected scanned page images.</li>
              <li style={liStyle}>No account, registration or watermark required.</li>
            </ul>

            <h2 style={h2Style}>Is This PDF to Word Converter Private?</h2>
            <p style={pStyle}>
              Document processing takes place in your browser. Your selected
              PDF or image is not sent to a NEXORA conversion server. The tool
              loads its processing libraries and OCR language data from public
              content delivery networks when required. You need an internet
              connection to load these resources.
            </p>

            <h2 style={h2Style}>Does PDF to Word Preserve Original Formatting?</h2>
            <p style={pStyle}>
              The main purpose of this tool is to extract editable text. The
              resulting DOCX includes extracted text and page separation, but
              it may not reproduce the original PDF layout exactly. Complex
              tables, multiple columns, graphics, signatures, special fonts
              and detailed formatting may need manual adjustment in Word.
            </p>
            <p style={pStyle}>
              OCR is designed to recognize printed text, not to guarantee
              accurate transcription of handwriting. Always review important
              extracted information before using or sharing the converted
              document.
            </p>

            <h2 style={h2Style}>Frequently Asked Questions</h2>
            <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
              {faqItems.map((item) => (
                <details key={item.question} style={{ padding: "12px 13px", border: "1px solid #ece7f7", borderRadius: 11, background: "#fbfaff" }}>
                  <summary style={{ color: "#494064", cursor: "pointer", fontSize: 11, lineHeight: 1.6, fontWeight: 850 }}>{item.question}</summary>
                  <p style={{ margin: "9px 0 0", color: "#777187", fontSize: 10.5, lineHeight: 1.75 }}>{item.answer}</p>
                </details>
              ))}
            </div>

            <h2 style={h2Style}>More Free Online Tools</h2>
            <p style={pStyle}>
              Explore other NEXORA tools for everyday document and image
              tasks:
            </p>
            <ul style={listStyle}>
              <li style={liStyle}>
                <a href="/jpg-to-pdf" style={{ color: "#7153ce", fontWeight: 800, textDecoration: "none" }}>JPG to PDF Converter</a> – turn supported
                images into PDF documents.
              </li>
              <li style={liStyle}>
                <a href="/compress-image" style={{ color: "#7153ce", fontWeight: 800, textDecoration: "none" }}>Compress Image</a> – reduce image
                file size for easier sharing and storage.
              </li>
            </ul>
          </article>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
