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

  return (
    <>
      <PdfToWordClient />

      <section className="seo-content">
        <div className="seo-inner">
          <article className="seo-card">
            <h2>Free PDF to Word Converter Online</h2>
            <p>
              Need to edit text from a PDF document? The NEXORA PDF to Word
              Converter helps you extract text from PDF files and create an
              editable Microsoft Word document. Select a PDF, let the tool
              process its pages, and download the result as a DOCX file.
            </p>
            <p>
              You can also use the tool to recognize text in scanned PDF pages
              and supported image files. It includes OCR (Optical Character
              Recognition), which helps turn printed text in document images
              into editable text.
            </p>

            <h2>Convert Regular and Scanned PDFs to Word</h2>
            <p>
              Not all PDF documents store text in the same way. A regular
              digital PDF often contains selectable text that can be extracted
              directly. A scanned PDF usually contains pictures of document
              pages, so its text needs to be recognized using OCR.
            </p>
            <p>
              NEXORA checks PDF pages and extracts available text. When a page
              does not contain usable text, the tool can render that page and
              use OCR to recognize printed content. This makes it useful for
              many scanned documents, forms, notes and paper records.
            </p>

            <h2>Image to Word Converter with OCR</h2>
            <p>
              You can also select a JPG, JPEG, PNG or WebP image. The OCR
              engine analyzes the image and extracts recognizable printed
              text. After processing, copy the result or download it as an
              editable Word document.
            </p>
            <p>
              This can be helpful when you have a photograph of a printed
              document, a scanned page saved as an image, or text that you want
              to reuse in a document.
            </p>

            <h2>How to Convert PDF to Word</h2>
            <ol>
              <li>
                <strong>Select your file:</strong> Choose a PDF, JPG, JPEG, PNG
                or WebP file from your device.
              </li>
              <li>
                <strong>Choose an OCR language:</strong> Select English, Hindi
                or English + Hindi for scanned pages and images.
              </li>
              <li>
                <strong>Wait for processing:</strong> The tool extracts
                selectable PDF text and uses OCR when required.
              </li>
              <li>
                <strong>Check the preview:</strong> Review the extracted text
                before downloading.
              </li>
              <li>
                <strong>Download or copy:</strong> Save the result as a DOCX
                Word document or TXT file, or copy the text.
              </li>
            </ol>

            <h2>Features of the NEXORA PDF to Word Tool</h2>
            <ul>
              <li>Extract text from regular digital PDF documents.</li>
              <li>Recognize printed text in scanned PDF pages using OCR.</li>
              <li>Extract text from JPG, JPEG, PNG and WebP images.</li>
              <li>English, Hindi and English + Hindi OCR language choices.</li>
              <li>Create editable DOCX Word documents.</li>
              <li>Copy extracted text or download it as a TXT file.</li>
              <li>Process multi-page PDF documents sequentially.</li>
              <li>Preview extracted text and selected scanned page images.</li>
              <li>No account, registration or watermark required.</li>
            </ul>

            <h2>Is This PDF to Word Converter Private?</h2>
            <p>
              Document processing takes place in your browser. Your selected
              PDF or image is not sent to a NEXORA conversion server. The tool
              loads its processing libraries and OCR language data from public
              content delivery networks when required. You need an internet
              connection to load these resources.
            </p>

            <h2>Does PDF to Word Preserve Original Formatting?</h2>
            <p>
              The main purpose of this tool is to extract editable text. The
              resulting DOCX includes extracted text and page separation, but
              it may not reproduce the original PDF layout exactly. Complex
              tables, multiple columns, graphics, signatures, special fonts
              and detailed formatting may need manual adjustment in Word.
            </p>
            <p>
              OCR is designed to recognize printed text, not to guarantee
              accurate transcription of handwriting. Always review important
              extracted information before using or sharing the converted
              document.
            </p>

            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
              {faqItems.map((item) => (
                <details key={item.question} className="faq-item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>

            <h2>More Free Online Tools</h2>
            <p>
              Explore other NEXORA tools for everyday document and image
              tasks:
            </p>
            <ul>
              <li>
                <a href="/jpg-to-pdf">JPG to PDF Converter</a> – turn supported
                images into PDF documents.
              </li>
              <li>
                <a href="/compress-image">Compress Image</a> – reduce image
                file size for easier sharing and storage.
              </li>
            </ul>
          </article>
        </div>
      </section>

      <style jsx>{`
        .seo-content {
          padding: 0 0 45px;
          color: #514c61;
          font-family: Inter, ui-sans-serif, system-ui, sans-serif;
        }
        .seo-inner {
          width: min(790px, calc(100% - 28px));
          margin: 0 auto;
        }
        .seo-card {
          padding: 21px;
          border: 1px solid #eae5f7;
          border-radius: 19px;
          background: #fff;
          box-shadow: 0 12px 38px rgba(78, 55, 145, 0.045);
        }
        .seo-card h2 {
          margin: 21px 0 8px;
          color: #28223c;
          font-size: 15px;
          line-height: 1.4;
          font-weight: 900;
        }
        .seo-card h2:first-child {
          margin-top: 0;
        }
        .seo-card p,
        .seo-card li {
          color: #6f6a7e;
          font-size: 11px;
          line-height: 1.85;
        }
        .seo-card p {
          margin: 0 0 10px;
        }
        .seo-card ol,
        .seo-card ul {
          margin: 8px 0 12px;
          padding-left: 21px;
        }
        .seo-card li {
          margin: 5px 0;
          padding-left: 2px;
        }
        .seo-card strong {
          color: #454057;
        }
        .seo-card a {
          color: #7153ce;
          font-weight: 800;
          text-decoration: none;
        }
        .seo-card a:hover {
          text-decoration: underline;
        }
        .faq-list {
          display: grid;
          gap: 8px;
          margin-top: 10px;
        }
        .faq-item {
          padding: 12px 13px;
          border: 1px solid #ece7f7;
          border-radius: 11px;
          background: #fbfaff;
        }
        .faq-item summary {
          color: #494064;
          cursor: pointer;
          font-size: 11px;
          line-height: 1.6;
          font-weight: 850;
        }
        .faq-item p {
          margin: 9px 0 0;
          color: #777187;
          font-size: 10.5px;
          line-height: 1.75;
        }
        @media (max-width: 520px) {
          .seo-card {
            padding: 15px;
          }
          .seo-card h2 {
            font-size: 14px;
          }
        }
      `}</style>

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
