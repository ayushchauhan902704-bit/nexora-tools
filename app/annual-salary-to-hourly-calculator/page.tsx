import SalaryPage, { salaryMetadata, type SalaryPageData } from "../salary-counter/SalaryPage";
const data: SalaryPageData = {
  slug: "annual-salary-to-hourly-calculator",
  title: "Annual Salary to Hourly Calculator - Yearly Pay to Hourly Rate | NEXORA",
  description: "Convert annual salary to hourly, daily, weekly and monthly pay. See what a $50,000, $75,000 or $100,000 salary really pays per hour.",
  keywords: ["annual salary to hourly calculator", "yearly salary to hourly", "annual to hourly rate", "salary breakdown calculator"],
  heading: "Annual Salary to Hourly Calculator",
  subheading: "Enter your yearly salary and see the hourly, daily, weekly and monthly breakdown.",
  badge: "FREE • ANNUAL TO HOURLY",
  contentTitle: "What Popular Salaries Pay Per Hour",
  content: [
    "At 8 hours a day and 5 days a week, a $50,000 annual salary pays about $24.04 an hour and $4,167 a month. A $75,000 salary pays about $36.06 an hour, and $100,000 pays about $48.08 an hour or $8,333 a month before tax.",
    "Job offers are usually quoted per year because the number looks bigger. Converting to hourly tells you what your time is actually worth, and it makes comparing a salaried offer with contract work simple. Select Year above, enter the offer amount, and read the breakdown.",
  ],
  faqs: [
    { question: "What is $75,000 a year per hour?", answer: "About $36.06 an hour when working 8 hours a day, 5 days a week, before tax." },
    { question: "What is $100,000 a year per month?", answer: "About $8,333 a month before tax, which is roughly $48.08 an hour on a standard schedule." },
    { question: "Does this include tax?", answer: "No. This shows gross pay before tax and deductions, the same way job offers are quoted." },
  ],
};
export const metadata = salaryMetadata(data);
export default function Page() { return <SalaryPage data={data} />; }
