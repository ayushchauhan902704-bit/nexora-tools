import LovePage, { loveMetadata, type LovePageData } from "../love-calculator/LovePage";
const data: LovePageData = {
  slug: "love-percentage-calculator",
  title: "Love Percentage Calculator - Find Your Love % by Name | NEXORA",
  description: "Free love percentage calculator. Enter two names and get your love match percentage instantly, then share the result.",
  keywords: ["love percentage calculator", "love percent calculator", "love match percentage", "calculate love percentage"],
  heading: "Love Percentage Calculator 💘",
  subheading: "Enter two names and get your love percentage in seconds.",
  badge: "💘 LOVE PERCENTAGE",
  relationship: "crush",
  contentTitle: "What Does Your Percentage Mean?",
  content: [
    "Above 90 is a rare, strong name match. Between 70 and 90 shows great chemistry on paper. Around 50 means there is something there worth exploring. Below that, the names simply do not line up, which says nothing about real feelings.",
    "The same two names always give the same percentage, so when you share your result, the other person can check and get the identical number. That is what makes it fun to send.",
  ],
  faqs: [
    { question: "How do I calculate my love percentage?", answer: "Enter both names, pick the genders and press Calculate. Your percentage appears with a message." },
    { question: "Is 99% the highest score?", answer: "Almost. Identical names score 100%, everything else lands between 35% and 99%." },
    { question: "Is this scientifically accurate?", answer: "No, it is a fun name-based game, not a real compatibility test." },
  ],
};
export const metadata = loveMetadata(data);
export default function Page() { return <LovePage data={data} />; }
