import AgePage, { ageMetadata, type AgePageData } from "../age-calculator/AgePage";
const data: AgePageData = {
  slug: "how-old-am-i",
  title: "How Old Am I? Calculate Your Exact Age From Date of Birth | NEXORA",
  description: "How old are you exactly? Enter your date of birth and get your age in years, months, days and even seconds, plus your next birthday.",
  keywords: ["how old am i", "how old am i calculator", "what is my age", "exact age finder"],
  heading: "How Old Am I?",
  subheading: "Enter your date of birth and find out your exact age, down to the second.",
  badge: "✦ HOW OLD AM I",
  contentTitle: "Your Age Is Bigger Than You Think",
  content: [
    "You know your age in years, but do you know it in days? A 25 year old has lived more than 9,100 days and over 788 million seconds. Enter your date of birth above and the full breakdown appears, with the seconds ticking live while you watch.",
    "You will also see your next birthday and exactly how many days are left. Copy the result or share it with a friend and compare who has lived more days.",
  ],
  faqs: [
    { question: "How do I find out how old I am exactly?", answer: "Enter your date of birth above and press Calculate My Age. Your exact age in years, months and days appears instantly." },
    { question: "Can I see my age in seconds?", answer: "Yes, and it updates live every second while the result is on screen." },
    { question: "Is my date of birth stored?", answer: "No. The calculation happens in your browser and your date is not uploaded." },
  ],
};
export const metadata = ageMetadata(data);
export default function Page() { return <AgePage data={data} />; }
