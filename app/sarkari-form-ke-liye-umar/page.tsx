import AgePage, { ageMetadata, type AgePageData } from "../age-calculator/AgePage";
const data: AgePageData = {
  slug: "sarkari-form-ke-liye-umar",
  title: "Sarkari Form Ke Liye Umar Kaise Nikale? Age As On Date | NEXORA",
  description: "Sarkari naukri aur exam form me mangi jaane wali umar sahi nikalo. 1 January ya form wali tareekh par tumhari umar kitni hogi, turant jaano.",
  keywords: ["sarkari form ke liye umar", "age as on 1 january", "form me umar kaise likhe", "naukri ke liye umar nikale"],
  heading: "Sarkari Form Ke Liye Umar Nikale",
  subheading: "Form me aksar likha hota hai umar is tareekh ko itni honi chahiye. Wo tareekh daalo aur apni umar jaan lo.",
  badge: "✦ FORM KE LIYE UMAR",
  contentTitle: "Age As On Date Ka Matlab Kya Hai?",
  content: [
    "Sarkari form me umar aaj ki nahi mangte. Likha hota hai ki 1 January ko, ya form ki aakhri tareekh ko, tumhari umar itne saal se zyada na ho. Yahi sabse zyada confuse karta hai aur galat umar likhne se form reject ho jata hai.",
    "Yaha dusre box me wahi tareekh daal do jo form me likhi hai. Pehle box me apni janm tithi. Result me jo umar aayegi wahi form wali umar hai. Agar wo had se ek din bhi zyada hai to form mat bharo, paisa bekar jayega.",
  ],
  faqs: [
    { question: "Form me umar kis tareekh se gini jaati hai?", answer: "Form me jo tareekh likhi hoti hai, aam taur par 1 January ya aakhri tareekh, umar usi din se gini jaati hai." },
    { question: "1 January ko meri umar kitni hogi, kaise jaanu?", answer: "Dusre box me 1 January ki tareekh daal do, result me us din ki umar aa jayegi." },
    { question: "Umar ek din zyada ho to form chalega?", answer: "Aam taur par nahi chalta. Had se ek din zyada hone par bhi form reject ho sakta hai, isliye pehle yaha check kar lo." },
  ],
};
export const metadata = ageMetadata(data);
export default function Page() { return <AgePage data={data} />; }
