import LovePage, { loveMetadata, type LovePageData } from "../love-calculator/LovePage";
const data: LovePageData = {
  slug: "mera-pyar-kitna-percent-hai",
  title: "Mera Pyar Kitna Percent Hai? Naam Daal Ke Jaano ❤️ | NEXORA",
  description: "Jaano mera pyar kitna percent hai. Apna aur uska naam daalo, love percent turant milega. Free online love test.",
  keywords: ["mera pyar kitna percent hai", "pyar kitna percent", "love percent kitna hai", "mera love percent"],
  heading: "Mera Pyar Kitna Percent Hai? ❤️",
  subheading: "Dono naam daalo aur jaano tumhara pyar kitne percent par khada hai.",
  badge: "💘 PYAR PERCENT TEST",
  relationship: "crush",
  contentTitle: "90 Percent Ke Upar Matlab Kya?",
  content: [
    "90 se upar aana matlab naam ka mel bahut tagda hai. 70 se 90 ke beech bhi badhiya mana jata hai. 50 ke aas paas aaya to samjho abhi baat ban sakti hai, bas thodi mehnat aur lagegi.",
    "Yaad rakho ye percent naam ke aksharo se banta hai. Isliye ek akshar badalne se bhi number badal jata hai. Maza lene ke liye hai, dil par lene ke liye nahi.",
  ],
  faqs: [
    { question: "Mera pyar kitna percent hai, kaise jaanu?", answer: "Apna aur uska naam daalo, gender chuno aur Calculate dabao. Percent saamne aa jayega." },
    { question: "Kitna percent achha mana jata hai?", answer: "70 se upar badhiya, 90 se upar zabardast. Par ye sirf mazaak wala number hai." },
    { question: "Dobara check karne par percent badlega?", answer: "Nahi, wahi naam par hamesha wahi percent aayega." },
  ],
};
export const metadata = loveMetadata(data);
export default function Page() { return <LovePage data={data} />; }
