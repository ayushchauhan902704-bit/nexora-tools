import SalaryPage, { salaryMetadata, type SalaryPageData } from "../salary-counter/SalaryPage";
const data: SalaryPageData = {
  slug: "salary-per-second-kitna-hota-hai",
  title: "Salary Per Second Kitna Hota Hai? Apni Salary Check Karo | NEXORA",
  description: "Apni mahine ki salary daalo aur jaano tum per second kitna kamate ho. 30000, 50000 salary ka per second hisab live counter ke saath, bilkul free.",
  keywords: ["salary per second kitna hota hai", "per second salary", "salary per second calculator hindi", "ek second me kitna kamate ho"],
  heading: "Salary Per Second Kitna Hota Hai?",
  subheading: "Apni salary daalo, Start dabao, aur dekho tum har second kitne paise kama rahe ho, live.",
  badge: "FREE • PER SECOND SALARY",
  contentTitle: "30000 Salary Ka Per Second Kitna Banta Hai?",
  content: [
    "Agar tumhari salary 30000 rupay mahina hai aur tum roz 8 ghante, hafte me 5 din kaam karte ho, to tumhara per second hisab lagbhag 0.048 rupay banta hai. Matlab har second me lagbhag 5 paise. Sunne me chhota lagta hai, par yahi 5 paise jud-jud ke ek ghante me 173 rupay aur ek din me 1385 rupay ban jate hai.",
    "50000 salary wale ka per second lagbhag 0.08 rupay hota hai, aur 1 lakh salary wale ka lagbhag 0.16 rupay. Upar apni asal salary daalo aur apne kaam ke ghante set karo, tumhara sahi wala hisab turant aa jayega. Counter Start karke dost ko screenshot bhej sakte ho.",
  ],
  faqs: [
    { question: "30000 salary per second kitna hota hai?", answer: "Roz 8 ghante aur hafte me 5 din kaam karne par 30000 salary ka per second lagbhag 0.048 rupay, matlab karib 5 paise banta hai." },
    { question: "Per second salary kaise nikale?", answer: "Mahine ki salary ko 12 se guna karke saal ki salary nikalo, fir use saal bhar ke kaam ke ghanto se bhaag do, fir 3600 se bhaag do. Upar wala calculator yehi hisab ek second me kar deta hai." },
    { question: "Kya ye bilkul free hai?", answer: "Haan, bilkul free hai. Koi signup nahi, koi paisa nahi. Salary daalo aur result dekho." },
  ],
};
export const metadata = salaryMetadata(data);
export default function Page() { return <SalaryPage data={data} />; }
