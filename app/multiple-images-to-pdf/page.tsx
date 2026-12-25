import JpgPage, { jpgMetadata, type JpgPageData } from "../jpg-to-pdf/JpgPage";
const data: JpgPageData = {
  slug: "multiple-images-to-pdf",
  title: "Multiple Images to PDF - Combine 50 Images Into One PDF | NEXORA",
  description: "Combine multiple images into one PDF online. Merge up to 50 JPG, PNG or WEBP files into a single document, free.",
  keywords: ["multiple images to pdf", "combine images into pdf", "merge images to pdf", "many images one pdf"],
  heading: "Multiple Images to PDF",
  subheading: "Merge up to 50 images into a single PDF document. One file to send, print or upload.",
  contentTitle: "Merge Scanned Pages Into One Document",
  content: [
    "Scanned contracts, assignment pages, medical reports and application documents rarely fit in one photo. Select every page here and they merge into one PDF, each image on its own page, ready to upload wherever a single file is required.",
    "The counter at the top shows how many images you have added out of 50. Wrong page slipped in? Remove it with the red button before creating the PDF, and always check the preview so no page is upside down or missing.",
  ],
  faqs: [
    { question: "How many images can I merge into one PDF?", answer: "Up to 50 images in one PDF." },
    { question: "Can I mix JPG and PNG in one PDF?", answer: "Yes, JPG, JPEG, PNG and WEBP can be mixed freely." },
    { question: "What page size should I choose?", answer: "A4 for most documents, US Letter for US paperwork, Fit Image to match each picture exactly." },
  ],
};
export const metadata = jpgMetadata(data);
export default function Page() { return <JpgPage data={data} />; }
