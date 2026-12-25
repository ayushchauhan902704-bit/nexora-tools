import LovePage, { loveMetadata, type LovePageData } from "../love-calculator/LovePage";
const data: LovePageData = {
  slug: "crush-love-calculator",
  title: "Crush Love Calculator - Does Your Crush Like You? 😍 | NEXORA",
  description: "Crush love calculator by name. Enter your name and your crush name to get a fun love percentage, free and instant.",
  keywords: ["crush love calculator", "crush calculator", "does my crush like me calculator", "crush name love test"],
  heading: "Crush Love Calculator 😍",
  subheading: "Enter your name and your crush name, and see the love percentage.",
  badge: "😍 CRUSH LOVE TEST",
  relationship: "crush",
  contentTitle: "Before You Send It to Your Crush",
  content: [
    "A high percentage is a perfect excuse to start a conversation. Send the result and ask what they think. A low one works too, because laughing about it together is also a conversation starter.",
    "Try their full name and their nickname. Each version gives a different score, and finding the highest one is half the fun. Just remember the number is a game, their replies are the real signal.",
  ],
  faqs: [
    { question: "How do I test love with my crush?", answer: "Crush is already selected above. Enter both names and press Calculate." },
    { question: "Can I share the result with my crush?", answer: "Yes, use Share Result to send it on WhatsApp or Instagram." },
    { question: "Does a low score mean they do not like me?", answer: "No. The score comes from name letters, not from their feelings." },
  ],
};
export const metadata = loveMetadata(data);
export default function Page() { return <LovePage data={data} />; }
