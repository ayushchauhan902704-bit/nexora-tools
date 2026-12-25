import AgePage, { ageMetadata, type AgePageData } from "../age-calculator/AgePage";
const data: AgePageData = {
  slug: "umar-calculator-hindi-me",
  title: "Umar Calculator Hindi Me - Age Calculator Free Online | NEXORA",
  description: "Hindi me umar calculator. Janm tithi daalo aur umar saal mahine din me nikalo, saath me agla birthday bhi. Mobile par free.",
  keywords: ["umar calculator hindi me", "age calculator hindi", "umar nikalne wala calculator", "hindi age calculator"],
  heading: "Umar Calculator Hindi Me",
  subheading: "Janm tithi daalo aur umar nikalo, aasan Hindi me samjhaya hua. Koi signup nahi, bilkul free.",
  badge: "✦ HINDI UMAR CALCULATOR",
  contentTitle: "Umar Calculator Kaise Chalaye?",
  content: [
    "Pehle box me apni janm tithi chuno, jaise 15 August 2005. Dusre box me aaj ki tareekh apne aap aayi hogi, use waisa hi rehne do. Fir Calculate My Age wala button dabao. Tumhari umar bade aksharo me aa jayegi.",
    "Uske neeche chhote box me umar din, hafte, mahine, ghante aur second me bhi dikhegi. Sabse neeche agla birthday dikhega. Kuch samajh na aaye to Reset dabaa ke dobara try kar lo, kuch bigdega nahi.",
  ],
  faqs: [
    { question: "Umar calculator kaise chalaye?", answer: "Janm tithi chuno aur Calculate My Age dabao. Bas itna hi kaam hai." },
    { question: "Kya ye mobile par chalega?", answer: "Haan, Android aur iPhone dono ke browser me chalega, app lagane ki zaroorat nahi." },
    { question: "Paisa lagega kya?", answer: "Nahi, bilkul free hai aur signup bhi nahi mangta." },
  ],
};
export const metadata = ageMetadata(data);
export default function Page() { return <AgePage data={data} />; }
