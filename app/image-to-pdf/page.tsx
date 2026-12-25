import JpgPage, { jpgMetadata, type JpgPageData } from "../jpg-to-pdf/JpgPage";
const data: JpgPageData = {
  slug: "image-to-pdf",
  title: "Image to PDF Converter Online - Free, No Watermark | NEXORA",
  description: "Convert images to PDF online for free. Combine up to 50 JPG, PNG or WEBP images into one PDF with A4, Letter or Fit Image size.",
  keywords: ["image to pdf", "image to pdf converter", "convert image to pdf", "images to pdf online"],
  heading: "Image to PDF Converter",
  subheading: "Turn any image into a clean PDF. Add up to 50 images and download one file, free with no watermark.",
  contentTitle: "Convert Any Image Format to PDF",
  content: [
    "JPG, JPEG, PNG and WEBP images all work here, and you can mix them in the same PDF. Each image becomes one page, in the order you selected it. Choose A4 for documents and printing, US Letter for American paperwork, or Fit Image to keep the exact shape of your picture with no margins.",
    "Everything runs inside your browser, so your images are never uploaded to a server. That makes it safe for ID cards, receipts, signed pages and anything else you would rather keep private.",
  ],
  faqs: [
    { question: "Which image formats can I convert to PDF?", answer: "JPG, JPEG, PNG and WEBP. You can mix different formats in one PDF." },
    { question: "How many images can I add?", answer: "Up to 50 images in a single PDF." },
    { question: "Are my images uploaded anywhere?", answer: "No. The PDF is created in your browser, so images stay on your device." },
  ],
};
export const metadata = jpgMetadata(data);
export default function Page() { return <JpgPage data={data} />; }
