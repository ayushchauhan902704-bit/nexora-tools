import LovePage, { loveMetadata, type LovePageData } from "../love-calculator/LovePage";
const data: LovePageData = {
  slug: "girlfriend-love-calculator",
  title: "Girlfriend Ke Saath Love Calculator - Naam Daal Ke Percent | NEXORA",
  description: "Apna aur girlfriend ka naam daalo aur love percent nikalo. Result use bhej ke surprise do, bilkul free love calculator.",
  keywords: ["girlfriend love calculator", "girlfriend ke saath love percent", "gf love calculator", "girlfriend naam love test"],
  heading: "Girlfriend Love Calculator 👩‍❤️‍👨",
  subheading: "Apna aur girlfriend ka naam daalo, tum dono ka love percent aa jayega.",
  badge: "💗 GIRLFRIEND LOVE TEST",
  relationship: "girlfriend",
  contentTitle: "Result Girlfriend Ko Bhejna Hi Asli Maza Hai",
  content: [
    "Percent nikaalna aadha kaam hai, use bhej ke uska reaction dekhna poora maza hai. Zyada aaya to wo khush hogi, kam aaya to wo bolegi naam galat likha hai, poora naam likho. Dono haal me baat aage badhegi.",
    "Naam waisa hi likho jaisa wo likhti hai, nickname se percent badal jata hai. Dono naam ke alag alag version try karke dekho kis par sabse zyada aata hai, fir wahi wala bhej do.",
  ],
  faqs: [
    { question: "Girlfriend ke saath love percent kaise nikale?", answer: "Upar Girlfriend pehle se chuna hua hai. Dono naam daalo aur Calculate dabao." },
    { question: "Nickname daalu ya poora naam?", answer: "Dono try kar sakte ho, har naam par alag percent aayega. Jo zyada aaye wahi bhej do." },
    { question: "Kya ye sach me pyar naapta hai?", answer: "Nahi, ye mazaak ke liye hai. Asli pyar time aur care se pata chalta hai." },
  ],
};
export const metadata = loveMetadata(data);
export default function Page() { return <LovePage data={data} />; }
