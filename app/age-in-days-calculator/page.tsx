import AgePage, { ageMetadata, type AgePageData } from "../age-calculator/AgePage";
const data: AgePageData = {
  slug: "age-in-days-calculator",
  title: "Age in Days Calculator - How Many Days Old Are You? | NEXORA",
  description: "Calculate your age in days from your date of birth. Also get age in weeks, hours, minutes and seconds, free online.",
  keywords: ["age in days calculator", "how many days old am i", "age in days", "days old calculator"],
  heading: "Age in Days Calculator",
  subheading: "Find out exactly how many days old you are, plus weeks, hours, minutes and seconds.",
  badge: "✦ AGE IN DAYS",
  contentTitle: "10,000 Days Old Is a Real Milestone",
  content: [
    "Most people celebrate birthdays in years, but the day count has its own milestones. You turn 10,000 days old at about 27 years and 5 months. 20,000 days arrives near 54 years and 9 months. Enter your date of birth to see which milestone is coming next for you.",
    "The result also breaks your age into weeks, months, hours, minutes and seconds, all calculated from the calendar so leap years are counted correctly.",
  ],
  faqs: [
    { question: "How many days old am I?", answer: "Enter your date of birth above and the Age in Days box shows your exact day count." },
    { question: "When do I turn 10,000 days old?", answer: "At about 27 years and 5 months. Enter your birth date to see how close you are." },
    { question: "Does it count leap days?", answer: "Yes, every leap day since your birth is included in the count." },
  ],
};
export const metadata = ageMetadata(data);
export default function Page() { return <AgePage data={data} />; }
