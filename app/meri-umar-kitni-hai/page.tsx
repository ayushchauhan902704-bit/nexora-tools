import AgePage, { ageMetadata, type AgePageData } from "../age-calculator/AgePage";
const data: AgePageData = {
  slug: "meri-umar-kitni-hai",
  title: "Meri Umar Kitni Hai? Janm Tithi Se Sahi Umar Nikalo | NEXORA",
  description: "Apni janm tithi daalo aur jaano meri umar kitni hai, saal mahine din me sahi-sahi. Saath me agla birthday bhi pata chalega, bilkul free.",
  keywords: ["meri umar kitni hai", "umar kitni hai", "meri age kitni hai", "umar nikalo"],
  heading: "Meri Umar Kitni Hai?",
  subheading: "Apni janm tithi daalo, tumhari sahi umar saal, mahine aur din me turant aa jayegi.",
  badge: "✦ FREE UMAR CALCULATOR",
  contentTitle: "Umar Sirf Saal Me Nahi, Din Me Bhi",
  content: [
    "Hum sabko apni umar saal me pata hoti hai, par mahine aur din me bahut kam logo ko pata hoti hai. Janm tithi daalte hi yaha tumhari umar saal, mahine aur din teeno me aayegi. Saath me ye bhi dikhega ki tum kul kitne din, kitne ghante aur kitne second jee chuke ho. Second wala number dekh ke sab hairaan ho jate hai.",
    "Neeche agle birthday ki tareekh aur bache hue din bhi dikhenge. Result ko Copy karke ya Share karke dost ko bhej sakte ho. Janm tithi tumhare phone me hi rehti hai, kahi jaati nahi.",
  ],
  faqs: [
    { question: "Meri umar kaise nikalu?", answer: "Upar apni janm tithi chuno aur Calculate My Age dabao. Umar saal, mahine aur din me aa jayegi." },
    { question: "Kya umar second me bhi dikhegi?", answer: "Haan, result me umar din, hafte, mahine, ghante, minute aur second sab me dikhti hai, aur second wala live badhta rehta hai." },
    { question: "Agla birthday kab hai, ye bhi pata chalega?", answer: "Haan, result ke neeche agle birthday ki tareekh aur bache hue din dono dikhenge." },
  ],
};
export const metadata = ageMetadata(data);
export default function Page() { return <AgePage data={data} />; }
