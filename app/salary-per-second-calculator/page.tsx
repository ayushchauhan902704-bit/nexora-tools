import SalaryPage, { salaryMetadata, type SalaryPageData } from "../salary-counter/SalaryPage";
const data: SalaryPageData = {
  slug: "salary-per-second-calculator",
  title: "Salary Per Second Calculator - How Much Do You Earn Every Second? | NEXORA",
  description: "Enter your salary and calculate your earnings per second, minute, hour and day. Free live salary per second calculator, no signup needed.",
  keywords: ["salary per second calculator", "earnings per second", "per second salary", "how much per second"],
  heading: "Salary Per Second Calculator",
  subheading: "Enter your salary and see exactly what one second of your work is worth, live.",
  badge: "FREE • PER SECOND SALARY",
  contentTitle: "What Is Your Salary Per Second?",
  content: [
    "A salary of $60,000 a year, working 8 hours a day and 5 days a week, works out to about $0.008 per second. That is less than one cent, yet it adds up to roughly $28.85 an hour and $230.77 a day. A $100,000 salary comes to about $0.013 per second, or $48.08 an hour.",
    "This calculator uses your real working hours instead of assuming a 24 hour day, so the number matches your actual job. Change the hours and days above and every rate updates instantly, from per second all the way to per year.",
  ],
  faqs: [
    { question: "How much is $60,000 a year per second?", answer: "About $0.008 per second when working 8 hours a day, 5 days a week. That equals roughly $28.85 per hour." },
    { question: "How is salary per second calculated?", answer: "Your salary is converted to a yearly amount, divided by your working hours in a year, then divided by 3600 to get the per second rate." },
    { question: "Is this calculator free?", answer: "Yes, it is completely free and needs no signup. Your salary stays in your browser." },
  ],
};
export const metadata = salaryMetadata(data);
export default function Page() { return <SalaryPage data={data} />; }
