import LovePage, { loveMetadata, type LovePageData } from "../love-calculator/LovePage";
const data: LovePageData = {
  slug: "love-calculator-by-name",
  title: "Love Calculator by Name - Name Love Match Test Free | NEXORA",
  description: "Love calculator by name for couples, crushes, friends and family. Enter any two names and get a love match percentage.",
  keywords: ["love calculator by name", "name love calculator", "love match by name", "name love test"],
  heading: "Love Calculator by Name 💖",
  subheading: "Any two names, any relationship. Get a fun love match percentage instantly.",
  badge: "✍️ BY NAME",
  relationship: "girlfriend",
  contentTitle: "Names in Any Language Work",
  content: [
    "English, Hindi, Arabic, Chinese, Korean and many other scripts are supported, so you can enter names exactly as they are written. Spelling matters though, one letter changes the score.",
    "Pick the relationship at the top to get the right kind of message. A best friend result talks about friendship, a sister result talks about family bond, and a girlfriend result talks about romance.",
  ],
  faqs: [
    { question: "How does a name love calculator work?", answer: "It turns the letters of both names into a score and shows it as a percentage with a message." },
    { question: "Can I enter names in other languages?", answer: "Yes, names in Hindi, Arabic, Chinese and many other scripts work." },
    { question: "Why did my score change?", answer: "The spelling changed. Even one extra letter gives a different percentage." },
  ],
};
export const metadata = loveMetadata(data);
export default function Page() { return <LovePage data={data} />; }
