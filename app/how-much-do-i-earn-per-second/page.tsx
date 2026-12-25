import SalaryPage, { salaryMetadata, type SalaryPageData } from "../salary-counter/SalaryPage";
const data: SalaryPageData = {
  slug: "how-much-do-i-earn-per-second",
  title: "How Much Do I Earn Per Second? Live Earnings Counter | NEXORA",
  description: "Curious what you earn per second? Type your salary, press start and watch your earnings grow live, second by second.",
  keywords: ["how much do i earn per second", "earn per second", "money per second calculator", "live earnings counter"],
  heading: "How Much Do I Earn Per Second?",
  subheading: "Type your salary, press Start, and watch your money grow every single second.",
  badge: "FREE • LIVE COUNTER",
  contentTitle: "The Question Everyone Asks in a Boring Meeting",
  content: [
    "If you earn $50,000 a year, one second of your work is worth about $0.0067, one minute is about 40 cents, and that one hour meeting costs roughly $24 of your time alone. Multiply that by everyone in the room and meetings suddenly look very expensive.",
    "Press Start Counter and leave it running while you work. By lunch you will see exactly what the morning paid you. Pause it on your break, resume when you are back, and share the link with a coworker to compare rates.",
  ],
  faqs: [
    { question: "How do I find what I earn per second?", answer: "Enter your salary, pick your pay period, set your working hours, and your per second rate appears instantly." },
    { question: "Can I pause the counter?", answer: "Yes. Press Stop and the amount stays on screen. Press Resume and it continues from the same amount." },
    { question: "Does it work with monthly salary?", answer: "Yes. Select Month, enter your monthly pay, and the counter converts it automatically." },
  ],
};
export const metadata = salaryMetadata(data);
export default function Page() { return <SalaryPage data={data} />; }
