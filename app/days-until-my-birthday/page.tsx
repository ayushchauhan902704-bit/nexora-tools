import AgePage, { ageMetadata, type AgePageData } from "../age-calculator/AgePage";
const data: AgePageData = {
  slug: "days-until-my-birthday",
  title: "Days Until My Birthday - Birthday Countdown Calculator | NEXORA",
  description: "How many days until your birthday? Enter your date of birth and get your next birthday date with an exact day countdown.",
  keywords: ["days until my birthday", "birthday countdown", "how many days until my birthday", "next birthday calculator"],
  heading: "Days Until My Birthday",
  subheading: "Enter your date of birth and see your next birthday date with the exact days remaining.",
  badge: "🎂 BIRTHDAY COUNTDOWN",
  contentTitle: "Plan the Party Before the Day Arrives",
  content: [
    "Knowing the exact countdown helps you plan leave from work, book a place, or just drop hints to family. Enter your date of birth and the result shows your next birthday date and how many days are left, whether it is next week or eleven months away.",
    "It works for anyone, not just you. Enter a friend or family member birth date to check their countdown and never miss wishing them on time.",
  ],
  faqs: [
    { question: "How many days until my birthday?", answer: "Enter your date of birth above and the countdown appears under your result." },
    { question: "What if my birthday is today?", answer: "The result shows Happy Birthday with TODAY instead of a day count." },
    { question: "What about February 29 birthdays?", answer: "In years without February 29, the birthday is counted on February 28." },
  ],
};
export const metadata = ageMetadata(data);
export default function Page() { return <AgePage data={data} />; }
