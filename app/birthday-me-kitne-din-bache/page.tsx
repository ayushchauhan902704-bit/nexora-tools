import AgePage, { ageMetadata, type AgePageData } from "../age-calculator/AgePage";
const data: AgePageData = {
  slug: "birthday-me-kitne-din-bache",
  title: "Birthday Me Kitne Din Bache Hai? Agla Birthday Kab Hai | NEXORA",
  description: "Apni janm tithi daalo aur jaano birthday me kitne din bache hai aur agla birthday kis tareekh ko padega. Bilkul free.",
  keywords: ["birthday me kitne din bache", "agla birthday kab hai", "birthday countdown hindi", "mera birthday kab aayega"],
  heading: "Birthday Me Kitne Din Bache?",
  subheading: "Janm tithi daalo, agle birthday ki tareekh aur bache hue din turant dikhenge.",
  badge: "🎂 BIRTHDAY COUNTDOWN",
  contentTitle: "Agla Birthday Kis Din Padega?",
  content: [
    "Har saal birthday ka din badal jata hai. Kabhi Sunday ko padta hai to maza aa jata hai, kabhi exam wale din. Janm tithi daalte hi neeche agle birthday ki poori tareekh aur bache hue din dikh jayenge, taaki tum pehle se plan bana sako.",
    "Dost ya ghar wale ka birthday yaad rakhna ho to unki janm tithi daal ke din gin lo. Result share karke unhe bhej bhi sakte ho ki dekho tumhare birthday me itne din bache hai.",
  ],
  faqs: [
    { question: "Mere birthday me kitne din bache hai?", answer: "Janm tithi daal ke Calculate dabao, neeche bache hue din dikh jayenge." },
    { question: "29 February walo ka birthday kab manega?", answer: "Jis saal February me 29 din nahi hote, us saal birthday 28 February ko gina jata hai." },
    { question: "Aaj hi birthday ho to kya dikhega?", answer: "Result me Happy Birthday likha aayega aur din ki jagah TODAY dikhega." },
  ],
};
export const metadata = ageMetadata(data);
export default function Page() { return <AgePage data={data} />; }
