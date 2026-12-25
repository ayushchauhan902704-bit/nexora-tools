import AgePage, { ageMetadata, type AgePageData } from "../age-calculator/AgePage";
const data: AgePageData = {
  slug: "janm-tithi-se-umar-nikale",
  title: "Janm Tithi Se Umar Nikale - DOB Se Age Calculator Hindi | NEXORA",
  description: "Janm tithi yani date of birth se sahi umar nikalo saal mahine din me. Leap year ka hisab bhi sahi lagta hai, bilkul free.",
  keywords: ["janm tithi se umar nikale", "dob se umar", "date of birth se age", "janm tithi age calculator"],
  heading: "Janm Tithi Se Umar Nikale",
  subheading: "Date of birth daalo aur sahi umar nikalo. Leap year aur mahine ke din ka hisab apne aap sahi lagega.",
  badge: "✦ DOB SE UMAR",
  contentTitle: "Haath Se Umar Nikalne Me Galti Kyu Hoti Hai?",
  content: [
    "Log aaj ke saal me se janm ka saal ghata ke umar nikaal lete hai, par ye aadha hisab hai. Agar is saal birthday abhi aaya hi nahi hai to umar ek saal kam hogi. Fir mahine 30 ke hai ya 31 ke, February me 28 din hai ya 29, ye sab haath se ginne me galti hoti hai.",
    "Ye calculator calendar ke hisab se gin ta hai, isliye umar bilkul sahi aati hai. Form me umar likhni ho ya kisi ki umar jaanni ho, janm tithi daalo aur sahi jawab le lo.",
  ],
  faqs: [
    { question: "Janm tithi se umar kaise nikale?", answer: "Upar janm tithi chuno, dusri tareekh aaj ki rehne do, Calculate dabao. Sahi umar aa jayegi." },
    { question: "Leap year ka hisab lagta hai kya?", answer: "Haan, 29 February walo ki umar aur birthday dono sahi nikalte hai." },
    { question: "Kisi aur ki umar bhi nikaal sakte hai?", answer: "Haan, jiski bhi janm tithi pata hai uski umar nikaal sakte ho." },
  ],
};
export const metadata = ageMetadata(data);
export default function Page() { return <AgePage data={data} />; }
