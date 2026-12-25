import AgePage, { ageMetadata, type AgePageData } from "../age-calculator/AgePage";
const data: AgePageData = {
  slug: "age-on-a-specific-date",
  title: "Age on a Specific Date Calculator - Past or Future Age | NEXORA",
  description: "Calculate how old you were or will be on any specific date. Perfect for eligibility cutoffs, anniversaries and future planning.",
  keywords: ["age on a specific date", "age calculator specific date", "how old will i be", "age as of date calculator"],
  heading: "Age on a Specific Date",
  subheading: "Pick any past or future date and see exactly how old you were, or will be, on that day.",
  badge: "✦ AGE ON A DATE",
  contentTitle: "Eligibility Cutoffs and Future Milestones",
  content: [
    "Exams, jobs, sports categories and visas often set an age cutoff on a fixed date. Enter your date of birth, set the second box to that cutoff date, and the result tells you your exact age on that day, so there is no guessing about whether you qualify.",
    "It also answers fun questions. How old will you be in 2050? How old were you when a famous event happened? Change the calculation date and find out in one click.",
  ],
  faqs: [
    { question: "How do I calculate age on a future date?", answer: "Enter your date of birth, set the second date to the future day you want, and press Calculate." },
    { question: "Can I calculate age on a past date?", answer: "Yes, any date after your birth works, past or future." },
    { question: "Is this useful for eligibility checks?", answer: "Yes, it gives your exact age on the cutoff date in years, months and days." },
  ],
};
export const metadata = ageMetadata(data);
export default function Page() { return <AgePage data={data} />; }
