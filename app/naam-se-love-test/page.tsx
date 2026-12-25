import LovePage, { loveMetadata, type LovePageData } from "../love-calculator/LovePage";
const data: LovePageData = {
  slug: "naam-se-love-test",
  title: "Naam Se Love Test - Do Naam Daalo, Love Percent Paao | NEXORA",
  description: "Naam se love test karo. Koi bhi do naam daalo, girlfriend, crush, dost ya family, aur love percent nikalo free me.",
  keywords: ["naam se love test", "name love test hindi", "do naam love calculator", "naam wala love calculator"],
  heading: "Naam Se Love Test 💖",
  subheading: "Koi bhi do naam daalo aur unka love percent nikalo, crush ho ya best friend.",
  badge: "✍️ NAAM SE LOVE TEST",
  relationship: "crush",
  contentTitle: "Sirf Crush Ke Liye Nahi Hai Ye",
  content: [
    "Upar wale button se rishta badal sakte ho. Best friend ke saath dosti wala percent, bhai behen ke saath family wala, ex ke saath purani wali feeling wala. Har rishte ka message alag aata hai.",
    "Naam Hindi me bhi likh sakte ho, jaise आयुष. English me likho ya Hindi me, dono chalega. Bas dono baar ek jaisa likhna, tabhi percent wahi aayega.",
  ],
  faqs: [
    { question: "Naam se love test kaise kare?", answer: "Do naam daalo, rishta chuno aur Calculate dabao. Percent aur message dono aayega." },
    { question: "Hindi me naam likh sakte hai?", answer: "Haan, Hindi aksharo me naam bhi chalega." },
    { question: "Dost ke saath bhi test kar sakte hai?", answer: "Haan, upar Friend ya Best Friend chun lo, dosti wala result aayega." },
  ],
};
export const metadata = loveMetadata(data);
export default function Page() { return <LovePage data={data} />; }
