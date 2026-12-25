import LovePage, { loveMetadata, type LovePageData } from "../love-calculator/LovePage";
const data: LovePageData = {
  slug: "best-friend-love-calculator",
  title: "Best Friend Love Calculator - Dosti Kitni Percent Hai? | NEXORA",
  description: "Apna aur best friend ka naam daalo aur jaano dosti kitni percent tagdi hai. Result dost ko bhej ke use chidhao, free me.",
  keywords: ["best friend love calculator", "dosti percent", "best friend ke saath love test", "friendship calculator hindi"],
  heading: "Best Friend Love Calculator 🫶",
  subheading: "Apna aur best friend ka naam daalo, dosti ka percent aa jayega.",
  badge: "🫶 DOSTI PERCENT TEST",
  relationship: "best-friend",
  contentTitle: "Kam Percent Aaya To Dost Ko Bhejo",
  content: [
    "Best friend ke saath percent kam aana hi sabse mazedaar hota hai. Screenshot bhej ke bolo dekha, tu mera best friend hai hi nahi. Fir wo apna naam dusre tareeke se likh ke zyada percent nikaal ke bhejega. Yahi ladai dosti hai.",
    "Upar Best Friend pehle se chuna hua hai, to message bhi dosti wala aayega, pyar wala nahi. Poore group ke naam ek ek karke try karo aur dekho kiski jodi sabse upar aati hai.",
  ],
  faqs: [
    { question: "Best friend ke saath percent kaise nikale?", answer: "Dono naam daalo aur Calculate dabao, Best Friend pehle se chuna hua hai." },
    { question: "Group me sabke saath try kar sakte hai?", answer: "Haan, Try Again dabaa ke har dost ka naam ek ek karke check karo." },
    { question: "Result dost ko kaise bheju?", answer: "Share Result dabao, WhatsApp par seedha bhej sakte ho." },
  ],
};
export const metadata = loveMetadata(data);
export default function Page() { return <LovePage data={data} />; }
