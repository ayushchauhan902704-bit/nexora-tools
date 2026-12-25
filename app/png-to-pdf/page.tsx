import JpgPage, { jpgMetadata, type JpgPageData } from "../jpg-to-pdf/JpgPage";
const data: JpgPageData = {
  slug: "png-to-pdf",
  title: "PNG to PDF Converter Online - Free, Multiple PNG | NEXORA",
  description: "Convert PNG to PDF online for free. Combine multiple PNG screenshots and images into one PDF, no watermark, no signup.",
  keywords: ["png to pdf", "png to pdf converter", "convert png to pdf", "multiple png to pdf"],
  heading: "PNG to PDF Converter",
  subheading: "Screenshots and PNG images into one PDF in seconds. Add up to 50 files, free with no watermark.",
  contentTitle: "Screenshots Belong in One PDF",
  content: [
    "Screenshots are saved as PNG, and sending ten of them one by one is painful for whoever receives them. Select them all here and they become a single PDF, one screenshot per page, in order. It is the cleanest way to share payment proofs, chats, error messages or step-by-step instructions.",
    "PNG images with transparent backgrounds are placed on a white page, so nothing turns black or looks broken. Pick Fit Image size if you want each page to match the screenshot exactly with no white borders.",
  ],
  faqs: [
    { question: "Can I convert multiple PNG files to one PDF?", answer: "Yes, up to 50 PNG images can go into a single PDF." },
    { question: "What happens to transparent PNG backgrounds?", answer: "They are placed on a white background so the PDF looks clean on every device." },
    { question: "Is PNG to PDF free here?", answer: "Yes, completely free with no signup and no watermark." },
  ],
};
export const metadata = jpgMetadata(data);
export default function Page() { return <JpgPage data={data} />; }
