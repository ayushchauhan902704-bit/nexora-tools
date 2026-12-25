import JpgPage, { jpgMetadata, type JpgPageData } from "../jpg-to-pdf/JpgPage";
const data: JpgPageData = {
  slug: "jpg-to-pdf-without-watermark",
  title: "JPG to PDF Without Watermark - Free Online, No Signup | NEXORA",
  description: "Convert JPG to PDF without watermark and without signing up. Clean PDF output, up to 50 images, works on mobile.",
  keywords: ["jpg to pdf without watermark", "jpg to pdf no watermark", "free jpg to pdf no signup", "clean jpg pdf converter"],
  heading: "JPG to PDF Without Watermark",
  subheading: "No watermark stamped across your pages. No account, no payment, just a clean PDF.",
  contentTitle: "Why Watermarked PDFs Get Rejected",
  content: [
    "Many free converters stamp their logo across every page, which looks unprofessional and gets documents rejected by schools, offices and government portals. The PDF you make here contains only your images, nothing else.",
    "There is also no signup wall and no daily limit trick. Convert up to 50 images at once, preview the result, and download. Your files are processed in your browser, so they never leave your device.",
  ],
  faqs: [
    { question: "Is there really no watermark?", answer: "Correct. No logo, no text, nothing added to your pages." },
    { question: "Do I need an account?", answer: "No account and no email. Open the page and convert." },
    { question: "Is there a file limit?", answer: "Up to 50 images per PDF, as many PDFs as you need." },
  ],
};
export const metadata = jpgMetadata(data);
export default function Page() { return <JpgPage data={data} />; }
