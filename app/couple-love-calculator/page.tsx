import LovePage, { loveMetadata, type LovePageData } from "../love-calculator/LovePage";
const data: LovePageData = {
  slug: "couple-love-calculator",
  title: "Couple Love Calculator - Love Match for Couples ❤️ | NEXORA",
  description: "Couple love calculator by name. Enter both partner names and get your couple love percentage to share with each other.",
  keywords: ["couple love calculator", "couples love test", "love calculator for couples", "partner love percentage"],
  heading: "Couple Love Calculator ❤️",
  subheading: "Enter both partner names and get your couple love percentage.",
  badge: "👩‍❤️‍👨 FOR COUPLES",
  relationship: "girlfriend",
  contentTitle: "A Small Game for Two People",
  content: [
    "Couples use this on anniversaries, Valentine week, or just a boring evening. Enter your names, see the percentage, and send it to your partner before they check it themselves. Whoever gets the higher score with their spelling wins the round.",
    "Married couples can switch the relationship to Husband or Wife for a message written for them. The score stays the same, only the words change.",
  ],
  faqs: [
    { question: "How do couples use this calculator?", answer: "Enter both partner names and press Calculate, then share the result with each other." },
    { question: "Is there a husband and wife option?", answer: "Yes, choose Husband or Wife at the top for a married couple message." },
    { question: "Can we try nicknames?", answer: "Yes, nicknames give different scores, so try a few versions." },
  ],
};
export const metadata = loveMetadata(data);
export default function Page() { return <LovePage data={data} />; }
