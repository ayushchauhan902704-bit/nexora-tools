import JpgPage, { jpgMetadata, type JpgPageData } from "../jpg-to-pdf/JpgPage";
const data: JpgPageData = {
  slug: "multiple-photo-ek-pdf-me",
  title: "Multiple Photo Ek PDF Me Kaise Dale? 50 Photo Tak Free | NEXORA",
  description: "Bahut saari photo ko ek hi PDF me jodo. Notes, assignment ya document ki 50 photo tak ek file me, mobile se free.",
  keywords: ["multiple photo ek pdf me", "bahut saari photo pdf", "photo jodkar pdf", "images ko ek pdf me kaise kare"],
  heading: "Multiple Photo Ek PDF Me Dale",
  subheading: "Notes ya assignment ki saari photo ek saath chuno, ek hi PDF ban jayegi. 50 photo tak free.",
  contentTitle: "Notes Aur Assignment Ke Liye Best Tarika",
  content: [
    "Teacher ko assignment bhejna ho to 15-20 photo alag-alag bhejne se achha hai ek PDF bhej do. Saari photo ek saath chuno, bas dhyaan rakho ki order sahi ho, pehla page pehle. Galat photo aa jaye to uspar bane laal nishan se hata do.",
    "Har photo PDF ka ek page banti hai. A4 size rakhne se har page ek jaisa dikhta hai, print karne me bhi aasan rehta hai. PDF banne ke baad preview me saare page palat ke dekh lo ki koi page ulta ya kata hua to nahi hai.",
  ],
  faqs: [
    { question: "Kitni photo ek PDF me jod sakte hai?", answer: "50 photo tak ek PDF me jod sakte ho." },
    { question: "Photo ka order kaise sahi rakhu?", answer: "Photo usi order me chuno jis order me page chahiye. Upar number dikhta hai, galat photo hata sakte ho." },
    { question: "Assignment ke liye kaunsa size rakhu?", answer: "A4 rakho. Teacher print kare ya phone me padhe, dono me sahi dikhega." },
  ],
};
export const metadata = jpgMetadata(data);
export default function Page() { return <JpgPage data={data} />; }
