import JpgPage, { jpgMetadata, type JpgPageData } from "../jpg-to-pdf/JpgPage";
const data: JpgPageData = {
  slug: "document-photo-pdf-banaye",
  title: "Document Ki Photo Ko PDF Banaye - Form Ke Liye | NEXORA",
  description: "Aadhaar, marksheet, certificate ki photo ko ek PDF me badlo form bharne ke liye. Mobile se free, bina watermark.",
  keywords: ["document photo pdf", "aadhaar photo pdf kaise banaye", "marksheet pdf kaise banaye", "document ko pdf kaise banaye"],
  heading: "Document Ki Photo Ko PDF Banaye",
  subheading: "Form bharte time document PDF me mangte hai. Photo kheecho, yaha daalo, PDF taiyaar.",
  contentTitle: "Form Ke Liye Document PDF Kaise Banaye?",
  content: [
    "Sarkari form, school admission ya naukri ke form me aksar Aadhaar, marksheet aur certificate ek hi PDF me mang lete hai. Teeno ki saaf photo kheecho, upar teeno ek saath chuno, A4 size rakho aur PDF bana lo. Teeno document ek file me aa jayenge, page ke order me.",
    "Photo kheechte time dhyaan rakho ki kagaz seedha ho aur roshni achhi ho, warna form wale reject kar dete hai. PDF banne ke baad Preview me dekh lo ki sab saaf dikh raha hai ya nahi, fir hi upload karo. Document ki photo phone se bahar nahi jaati.",
  ],
  faqs: [
    { question: "Aadhaar card ki photo PDF kaise banaye?", answer: "Aadhaar ke aage aur peeche ki photo chuno, A4 rakho, Preview PDF dabao. Dono side ek PDF ke 2 page ban jayenge." },
    { question: "Kya document ki photo surakshit hai?", answer: "Haan, PDF tumhare phone ke browser me banti hai. Photo kisi server par upload nahi hoti." },
    { question: "Form me PDF ka size zyada ho to kya kare?", answer: "Photo kam rakho aur A4 size chuno. Fir bhi size zyada ho to pehle photo compress karke fir PDF banao." },
  ],
};
export const metadata = jpgMetadata(data);
export default function Page() { return <JpgPage data={data} />; }
