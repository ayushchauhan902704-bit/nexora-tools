import SalaryPage, { salaryMetadata, type SalaryPageData } from "../salary-counter/SalaryPage";
const data: SalaryPageData = {
  slug: "monthly-salary-to-hourly-calculator",
  title: "Monthly Salary to Hourly Calculator - Convert Monthly Pay to Hourly Rate | NEXORA",
  description: "Convert monthly salary to hourly rate in one click. Compare a salaried job with hourly or freelance work using your real working hours.",
  keywords: ["monthly salary to hourly calculator", "monthly to hourly rate", "convert monthly salary to hourly", "salary to hourly wage"],
  heading: "Monthly Salary to Hourly Calculator",
  subheading: "Turn your monthly pay into an hourly rate so you can compare jobs, overtime and freelance offers fairly.",
  badge: "FREE • MONTHLY TO HOURLY",
  contentTitle: "Why Your Hourly Rate Matters More Than Monthly Pay",
  content: [
    "Two jobs can both pay $4,000 a month and be completely different. One asks for 8 hours a day, 5 days a week, which is about $23.08 an hour. The other asks for 10 hours a day, 6 days a week, which drops to about $15.38 an hour. Same monthly salary, very different deal.",
    "Enter your monthly pay above and set your real hours and days. The Per Hour box is the number to use when a client offers freelance work, when overtime is on the table, or when you are deciding between two offers.",
  ],
  faqs: [
    { question: "How do I convert monthly salary to hourly?", answer: "Multiply monthly salary by 12, then divide by your working hours in a year. This calculator does it instantly with your own schedule." },
    { question: "What is $4,000 a month per hour?", answer: "About $23.08 an hour at 8 hours a day, 5 days a week. More hours or more days lowers the rate." },
    { question: "Can I use this for freelance pricing?", answer: "Yes. Find your job hourly rate first, then never price freelance work below it." },
  ],
};
export const metadata = salaryMetadata(data);
export default function Page() { return <SalaryPage data={data} />; }
