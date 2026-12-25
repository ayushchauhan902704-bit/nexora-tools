import SalaryPage, { salaryMetadata, type SalaryPageData } from "../salary-counter/SalaryPage";
const data: SalaryPageData = {
  slug: "ek-din-ki-salary-kaise-nikale",
  title: "Ek Din Ki Salary Kaise Nikale? Per Day Salary Calculator | NEXORA",
  description: "Mahine ki salary se ek din ki salary nikalna seekho. 20000, 30000, 50000 salary ka per day hisab turant nikalo, free calculator ke saath.",
  keywords: ["ek din ki salary kaise nikale", "per day salary calculator", "ek din ki tankhwah", "daily salary kaise nikale"],
  heading: "Ek Din Ki Salary Kaise Nikale?",
  subheading: "Mahine ki salary daalo, tumhari ek din ki salary turant nikal aayegi. Chhutti ka paisa katne ka hisab bhi yahi se lagega.",
  badge: "FREE • PER DAY SALARY",
  contentTitle: "Ek Din Ki Salary Nikalne Ka Sahi Tarika",
  content: [
    "Bahut log mahine ki salary ko seedha 30 se bhaag de dete hai, ye galat hai. Sahi hisab kaam wale dino se lagta hai. Agar tum hafte me 5 din kaam karte ho to mahine me lagbhag 22 kaam wale din hote hai. 30000 salary ko 22 se bhaag do to ek din ki salary lagbhag 1385 rupay aati hai, 1000 nahi.",
    "Ye hisab tab kaam aata hai jab ek din ki chhutti ka paisa kat ta hai, ya overtime ka paisa judta hai, ya tum daily wage wali naukri se compare karte ho. Upar salary daalo, hafte ke din set karo, Per Day wala box tumhara jawab hai.",
  ],
  faqs: [
    { question: "30000 salary me ek din ka kitna banta hai?", answer: "Hafte me 5 din kaam karne par lagbhag 1385 rupay roz. Agar hafte me 6 din kaam hai to lagbhag 1154 rupay roz banta hai." },
    { question: "Ek din ki salary 30 se bhaag karke nikale ya 26 se?", answer: "Company ke niyam par hai. Kuch company 26 se, kuch 30 se, kuch kaam wale dino se hisab karti hai. Upar din badal-badal ke teeno hisab dekh sakte ho." },
    { question: "Chhutti ka paisa kaise katega?", answer: "Ek din ki salary jitni aayi, aam taur par utna hi ek din ki bina bataye chhutti par kat ta hai." },
  ],
};
export const metadata = salaryMetadata(data);
export default function Page() { return <SalaryPage data={data} />; }
