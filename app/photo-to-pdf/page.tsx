import JpgPage, { jpgMetadata, type JpgPageData } from "../jpg-to-pdf/JpgPage";
const data: JpgPageData = {
  slug: "photo-to-pdf",
  title: "Photo to PDF Converter - Turn Phone Photos Into PDF Free | NEXORA",
  description: "Convert photos to PDF from your phone or computer. Combine up to 50 photos into one shareable PDF, free and private.",
  keywords: ["photo to pdf", "photos to pdf", "photo to pdf converter", "convert photo to pdf"],
  heading: "Photo to PDF Converter",
  subheading: "Turn phone photos into one tidy PDF you can send anywhere. Up to 50 photos, free, no watermark.",
  contentTitle: "One PDF Beats Fifty Loose Photos",
  content: [
    "Receipts, whiteboard notes, textbook pages, property documents. When photos matter, sending them as one PDF keeps them in order, stops WhatsApp from crushing the quality, and lets the other person print everything at once.",
    "Pick your photos above, keep A4 size for a document feel or choose Fit Image to preserve each photo exactly as shot. Preview the PDF, check every page, then download and share it.",
  ],
  faqs: [
    { question: "How do I turn photos into a PDF on my phone?", answer: "Open this page, tap Choose Images, select your photos, tap Preview PDF, then Download PDF. No app needed." },
    { question: "Will photo quality drop?", answer: "Photos are prepared for a practical file size while staying clear for reading and printing." },
    { question: "Can I reorder photos?", answer: "Photos follow the order you select them. Remove any wrong one with the red button and add it again in the right place." },
  ],
};
export const metadata = jpgMetadata(data);
export default function Page() { return <JpgPage data={data} />; }
