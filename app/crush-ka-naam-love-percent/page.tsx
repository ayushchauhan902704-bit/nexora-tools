import LovePage, { loveMetadata, type LovePageData } from "../love-calculator/LovePage";
const data: LovePageData = {
  slug: "crush-ka-naam-love-percent",
  title: "Crush Ka Naam Daal Ke Love Percent Nikalo ❤️ | NEXORA",
  description: "Apna aur crush ka naam daalo aur jaano love percent kitna aaya. Result share karke crush ko bhej bhi sakte ho, bilkul free.",
  keywords: ["crush ka naam love percent", "crush love percent", "crush ke saath love calculator", "mera crush kitna pyar karta hai"],
  heading: "Crush Ka Love Percent ❤️",
  subheading: "Apna naam aur crush ka naam daalo, dil wala percent turant aa jayega.",
  badge: "😍 CRUSH LOVE TEST",
  relationship: "crush",
  contentTitle: "Percent Zyada Aaya To Kya Kare?",
  content: [
    "Crush ka naam daalte hi dil dhadakne lagta hai, ye sabke saath hota hai. Percent 80 se upar aaya to screenshot le lo aur dost ko dikhao. Kam aaya to bhi tension mat lo, ye sirf naam ka khel hai, asli pyar naam se nahi, baat karne se hota hai.",
    "Ek mazedaar baat, wahi do naam dobara daaloge to wahi percent aayega. Isliye result share karne par crush bhi check kare to use bhi wahi number dikhega. Yahi is test ko share karne layak banata hai.",
  ],
  faqs: [
    { question: "Crush ka love percent kaise nikalu?", answer: "Apna naam, crush ka naam aur dono ka gender chuno, fir Calculate dabao. Percent aa jayega." },
    { question: "Percent kam aaya to kya crush pyar nahi karta?", answer: "Nahi, ye sirf mazaak wala test hai. Asli baat uske behaviour se pata chalti hai, percent se nahi." },
    { question: "Result crush ko bhej sakte hai?", answer: "Haan, Share Result dabaa ke WhatsApp ya Instagram par bhej sakte ho." },
  ],
};
export const metadata = loveMetadata(data);
export default function Page() { return <LovePage data={data} />; }
