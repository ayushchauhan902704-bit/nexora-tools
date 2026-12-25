import LovePage, { loveMetadata, type LovePageData } from "../love-calculator/LovePage";
const data: LovePageData = {
  slug: "name-compatibility-calculator",
  title: "Name Compatibility Calculator - Are Your Names Compatible? | NEXORA",
  description: "Name compatibility calculator for couples and friends. Enter two names and check your compatibility percentage free online.",
  keywords: ["name compatibility calculator", "compatibility calculator by name", "couple compatibility test", "name match compatibility"],
  heading: "Name Compatibility Calculator 💕",
  subheading: "Enter two names and check how compatible they are, in percentage.",
  badge: "💕 COMPATIBILITY TEST",
  relationship: "girlfriend",
  contentTitle: "Compatibility Is More Than a Number",
  content: [
    "Real compatibility is about how you talk, fight, forgive and laugh together. No calculator can measure that. What this test does is give you a playful number to compare, share and argue about.",
    "Couples often try both name orders and nicknames to find their best score. Friends do the same to see which pair in the group tops the chart. Either way, the sharing is the point.",
  ],
  faqs: [
    { question: "How do I check name compatibility?", answer: "Enter both names above and press Calculate to get your compatibility percentage." },
    { question: "What is a good compatibility score?", answer: "70% and above is strong on paper, 90% and above is rare." },
    { question: "Can friends check compatibility too?", answer: "Yes, switch the relationship to Friend or Best Friend at the top." },
  ],
};
export const metadata = loveMetadata(data);
export default function Page() { return <LovePage data={data} />; }
