import SalaryPage, { salaryMetadata, type SalaryPageData } from "../salary-counter/SalaryPage";
const data: SalaryPageData = {
  slug: "mahine-ki-salary-se-per-day-salary",
  title: "Mahine Ki Salary Se Per Day Salary Nikalo - Free Calculator | NEXORA",
  description: "Monthly salary ko per day, per hour aur per second me badlo. 15000 se 1 lakh tak ki salary ka roz ka hisab ek click me.",
  keywords: ["mahine ki salary se per day salary", "monthly to daily salary", "salary per day calculator india", "roz ki salary calculator"],
  heading: "Mahine Ki Salary Se Per Day Salary",
  subheading: "Monthly salary daalo aur roz, ghante aur second ka hisab ek saath dekho.",
  badge: "FREE • MONTHLY TO DAILY",
  contentTitle: "15000, 20000, 25000 Salary Ka Roz Ka Hisab",
  content: [
    "15000 mahina kamane wale ki roz ki salary lagbhag 692 rupay banti hai agar hafte me 5 din kaam ho. 20000 wale ki lagbhag 923 rupay, aur 25000 wale ki lagbhag 1154 rupay roz. Ye hisab naukri badalne ke time sabse zyada kaam aata hai, kyunki dusri jagah daily wage me baat hoti hai.",
    "Upar apni salary daal ke dekho tum roz kitna kama rahe ho. Agar tum hafte me 6 din kaam karte ho to slider ko 6 par kar do, hisab apne aap badal jayega. Per Hour wala box bhi saath me dikhega.",
  ],
  faqs: [
    { question: "15000 salary ka per day kitna hota hai?", answer: "Hafte me 5 din kaam par lagbhag 692 rupay roz, aur 6 din kaam par lagbhag 577 rupay roz banta hai." },
    { question: "20000 salary roz ki kitni hoti hai?", answer: "5 din wale hafte me lagbhag 923 rupay roz banti hai." },
    { question: "Kya main saal ki salary se bhi nikal sakta hu?", answer: "Haan, salary ke saath wala box Year par kar do aur saal ki salary daal do, per day hisab aa jayega." },
  ],
};
export const metadata = salaryMetadata(data);
export default function Page() { return <SalaryPage data={data} />; }
