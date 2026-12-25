import JpgPage, { jpgMetadata, type JpgPageData } from "../jpg-to-pdf/JpgPage";
const data: JpgPageData = {
  slug: "photo-ko-pdf-kaise-banaye",
  title: "Photo Ko PDF Kaise Banaye? Mobile Se Free Me | NEXORA",
  description: "Photo ko PDF banana seekho mobile se, bina app ke. Ek ya 50 photo tak ek PDF me badlo, bina watermark, bilkul free.",
  keywords: ["photo ko pdf kaise banaye", "photo pdf kaise banaye", "image ko pdf kaise banaye", "photo se pdf banana"],
  heading: "Photo Ko PDF Kaise Banaye?",
  subheading: "Photo chuno, Preview PDF dabao, fir Download. Bas 10 second me photo PDF ban jayegi, bina koi app lagaye.",
  contentTitle: "Mobile Se Photo PDF Banane Ka Tarika",
  content: [
    "Sabse pehle upar Choose Images dabao aur gallery se photo chuno. Ek se zyada photo bhi ek saath chun sakte ho, 50 tak. Fir page size me A4 rehne do, ye form aur print ke liye sahi rehta hai. Preview PDF dabate hi PDF ban jayegi, use dekh ke Download PDF daba do.",
    "Ye tab kaam aata hai jab school, college ya naukri ke form me photo PDF me mangte hai, ya kisi ko document ki photo ek file me bhejni hoti hai. Photo tumhare phone me hi PDF banti hai, kisi server par jaati nahi, isliye Aadhaar ya marksheet jaisi photo bhi surakshit rehti hai.",
  ],
  faqs: [
    { question: "Photo ko PDF kaise banaye bina app ke?", answer: "Upar Choose Images se photo chuno, Preview PDF dabao, fir Download PDF. Koi app lagane ki zaroorat nahi, browser me hi ban jati hai." },
    { question: "Kitni photo ek PDF me daal sakte hai?", answer: "Ek PDF me 50 photo tak daal sakte ho. Har photo ek page banegi, usi order me jis order me chuni thi." },
    { question: "Kya PDF par watermark aayega?", answer: "Nahi, PDF bilkul saaf banti hai, koi watermark nahi aata." },
  ],
};
export const metadata = jpgMetadata(data);
export default function Page() { return <JpgPage data={data} />; }
