import SalaryPage, { salaryMetadata, type SalaryPageData } from "../salary-counter/SalaryPage";
const data: SalaryPageData = {
  slug: "live-income-counter",
  title: "Live Income Counter - Watch Your Earnings Grow Every Second | NEXORA",
  description: "A live income counter that shows your earnings growing in real time. Enter your income, press start and watch the money add up.",
  keywords: ["live income counter", "income counter", "money counter live", "earnings counter"],
  heading: "Live Income Counter",
  subheading: "Enter your income, press Start, and watch your earnings grow in real time.",
  badge: "FREE • LIVE INCOME",
  contentTitle: "Watch a Full Workday Add Up",
  content: [
    "Numbers on a payslip feel abstract. Watching them grow second by second does not. Start the counter when your workday begins and check it at lunch, then again before you leave. Most people are surprised how much a single focused hour is worth, and how much a distracted one costs.",
    "The counter works with hourly, daily, weekly, monthly and yearly income, and with dollars, euros, pounds, rupees and more. Pause it whenever you stop working so the total stays honest, then copy or share your result.",
  ],
  faqs: [
    { question: "How does the live income counter work?", answer: "It converts your income into a per second rate using your working hours, then adds that amount every second while it runs." },
    { question: "Which currencies are supported?", answer: "USD, EUR, GBP, INR, CAD, AUD and JPY. Pick yours above the counter." },
    { question: "Can I share my result?", answer: "Yes. Use Copy Results for the full breakdown or Share to send the tool link to anyone." },
  ],
};
export const metadata = salaryMetadata(data);
export default function Page() { return <SalaryPage data={data} />; }
