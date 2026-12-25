import SalaryPage, { salaryMetadata, type SalaryPageData } from "../salary-counter/SalaryPage";
const data: SalaryPageData = {
  slug: "salary-counter-hindi-me",
  title: "Salary Counter Hindi Me - Live Dekho Kitna Kama Rahe Ho | NEXORA",
  description: "Live salary counter hindi me. Salary daalo, Start dabao aur har second badhta hua paisa dekho. Dost ko bhejne ke liye best.",
  keywords: ["salary counter hindi me", "live salary counter hindi", "salary counter india", "paisa counter live"],
  heading: "Salary Counter Hindi Me",
  subheading: "Salary daalo, Start dabao, aur live dekho tumhara paisa har second kaise badh raha hai.",
  badge: "FREE • LIVE COUNTER",
  contentTitle: "Live Counter Kaise Chalaye?",
  content: [
    "Upar apni mahine ki salary daalo, jaise 30000. Fir kaale wale box me Start Counter ka button dabao. Paisa har second badhna shuru ho jayega. Kaam ke time chala ke rakh do, shaam ko dekho aaj kitna kamaya. Stop dabane par paisa wahi ruk jayega, Resume dabane par wahi se aage badhega.",
    "Log ise doston ko bhejne ke liye bhi use karte hai ki dekho main ek ghante me kitna kamata hu. Share button se link seedha WhatsApp par bhej sakte ho. Salary ki jaankari tumhare phone me hi rehti hai, kahi jaati nahi.",
  ],
  faqs: [
    { question: "Salary counter kaise chalaye?", answer: "Salary daalo, Start Counter dabao. Paisa live badhne lagega. Rokne ke liye Stop dabao." },
    { question: "Kya meri salary kisi ko dikhegi?", answer: "Nahi. Hisab tumhare phone ke browser me hi hota hai, salary kahi bheji nahi jaati." },
    { question: "Counter band karke fir chalu kar sakte hai?", answer: "Haan, Stop ke baad Resume dabane par paisa wahi se aage badhta hai jaha ruka tha." },
  ],
};
export const metadata = salaryMetadata(data);
export default function Page() { return <SalaryPage data={data} />; }
