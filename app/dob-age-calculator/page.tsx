import AgePage, { ageMetadata, type AgePageData } from "../age-calculator/AgePage";
const data: AgePageData = {
  slug: "dob-age-calculator",
  title: "DOB Age Calculator - Age From Date of Birth Online | NEXORA",
  description: "DOB age calculator to find exact age from date of birth in years, months and days. Free, accurate and works on mobile.",
  keywords: ["dob age calculator", "date of birth age calculator", "age calculator by dob", "age from date of birth"],
  heading: "DOB Age Calculator",
  subheading: "Enter a date of birth and get the exact age in years, months and days, instantly.",
  badge: "✦ DOB AGE CALCULATOR",
  contentTitle: "Why Subtracting Years Gives the Wrong Age",
  content: [
    "Subtracting the birth year from the current year overstates age for everyone whose birthday has not happened yet this year. Month lengths and leap years add more small errors. A DOB calculator does the full calendar maths, so the years, months and days are exact.",
    "Use it for forms, school admissions, insurance, sports age groups, or checking a child age for eligibility. The date stays in your browser, so it is safe to enter real birth dates.",
  ],
  faqs: [
    { question: "How does a DOB age calculator work?", answer: "It measures the exact calendar time between the date of birth and the calculation date, accounting for month lengths and leap years." },
    { question: "Can I calculate a child age?", answer: "Yes, it works for any date of birth, including babies, showing months and days clearly." },
    { question: "Is it accurate for forms?", answer: "Yes, the years, months and days result is the standard chronological age used on forms." },
  ],
};
export const metadata = ageMetadata(data);
export default function Page() { return <AgePage data={data} />; }
