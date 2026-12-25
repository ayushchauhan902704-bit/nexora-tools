import SalaryPage, { salaryMetadata, type SalaryPageData } from "../salary-counter/SalaryPage";
const data: SalaryPageData = {
  slug: "ghante-ki-salary-calculator",
  title: "Ghante Ki Salary Calculator - Per Hour Kitna Kamate Ho? | NEXORA",
  description: "Apni salary se ghante ka hisab nikalo. Overtime, part time aur freelance kaam ke liye per hour rate jaanna sabse zaroori hai.",
  keywords: ["ghante ki salary calculator", "per hour salary india", "ek ghante ki salary", "hourly salary calculator hindi"],
  heading: "Ghante Ki Salary Calculator",
  subheading: "Tumhare ek ghante ki keemat kitni hai? Salary daalo aur per hour rate jaano.",
  badge: "FREE • PER HOUR SALARY",
  contentTitle: "Ek Ghante Ki Salary Jaanna Kyu Zaroori Hai?",
  content: [
    "Overtime ka paisa ghante se milta hai, part time kaam ghante se milta hai, aur freelance kaam bhi ghante se milta hai. Agar tumhe apna per hour rate hi nahi pata to tum har jagah saste me kaam kar doge. 30000 salary wale ka ek ghanta lagbhag 173 rupay ka hota hai, 50000 wale ka lagbhag 289 rupay ka.",
    "Maan lo koi tumhe shaam ko 2 ghante ke kaam ke 200 rupay de raha hai aur tumhara rate 173 rupay ghanta hai, to wo kaam tumhare liye ghate ka hai. Upar apna rate nikalo, fir faisla karo.",
  ],
  faqs: [
    { question: "30000 salary ka per hour kitna hota hai?", answer: "Roz 8 ghante, hafte me 5 din kaam karne par lagbhag 173 rupay per hour banta hai." },
    { question: "Overtime ka paisa kaise nikale?", answer: "Apna per hour rate nikalo, use overtime ke ghanto se guna kar do. Kuch company overtime ka dedh guna ya dugna deti hai." },
    { question: "Part time ke liye rate kaise rakhu?", answer: "Apni maujuda naukri ka per hour rate nikalo, part time ka rate usse kam kabhi mat rakho." },
  ],
};
export const metadata = salaryMetadata(data);
export default function Page() { return <SalaryPage data={data} />; }
