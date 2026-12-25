import JpgPage, { jpgMetadata, type JpgPageData } from "../jpg-to-pdf/JpgPage";
const data: JpgPageData = {
  slug: "mobile-se-photo-pdf-banaye",
  title: "Mobile Se Photo PDF Kaise Banaye? Bina App Ke Free | NEXORA",
  description: "Mobile se photo ki PDF banao bina koi app download kiye. Android aur iPhone dono par browser me free kaam karta hai.",
  keywords: ["mobile se photo pdf", "phone se pdf kaise banaye", "mobile me photo pdf banana", "bina app pdf banaye"],
  heading: "Mobile Se Photo PDF Banaye",
  subheading: "Koi app download mat karo. Phone ke browser me hi photo ki PDF ban jayegi, Android ho ya iPhone.",
  contentTitle: "App Lagaye Bina Phone Se PDF",
  content: [
    "PDF banane wale app phone ki jagah bhi khate hai aur beech-beech me ad bhi dikhate hai. Yaha kuch lagana nahi hai. Page kholo, gallery se photo chuno, PDF banao aur download kar lo. Download hui PDF phone ke Download folder me milegi.",
    "iPhone par Download dabane par share wala option khulta hai, waha Save to Files chun lena. Android par PDF seedha download ho jati hai. Fir use WhatsApp ya form me jaha chaho laga do.",
  ],
  faqs: [
    { question: "Kya app download karna padega?", answer: "Nahi, ye phone ke browser me chalta hai. Kuch install nahi karna." },
    { question: "iPhone par PDF kaha save hogi?", answer: "Download dabane par share menu khulega, waha Save to Files chun lo. PDF Files app me mil jayegi." },
    { question: "Android par chalega?", answer: "Haan, Android ke Chrome browser me bilkul sahi chalta hai." },
  ],
};
export const metadata = jpgMetadata(data);
export default function Page() { return <JpgPage data={data} />; }
