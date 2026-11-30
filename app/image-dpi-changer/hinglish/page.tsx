import type { Metadata } from "next";
import DpiChangerClient from "./DpiChangerClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/image-dpi-changer/hinglish`;
const ENGLISH_URL = `${SITE_URL}/image-dpi-changer`;

const faqs = [
  ["Image DPI Changer kya hai?", "Image DPI Changer ek tool hai jo supported image file ke DPI ya print-density metadata ko update karta hai. Ye printing, documents aur photo requirements ke liye useful ho sakta hai."],
  ["Image DPI online kaise change karein?", "JPG, PNG ya HEIC image upload karein, 10 se 1200 ke beech DPI enter karein aur Download button par click karein. DPI metadata browser mein update hota hai."],
  ["Photo ko 300 DPI kaise karein?", "Photo upload karein aur 300 DPI preset select karein ya manually 300 enter karein. Uske baad updated image download karein."],
  ["Image ko 600 DPI kaise karein?", "600 DPI preset select karein ya DPI field mein 600 enter karein aur Download button par click karein."],
  ["Kya image ko 1200 DPI kar sakte hain?", "Haan. Tool 10 se 1200 DPI tak whole-number values support karta hai, isliye 1200 DPI bhi set kiya ja sakta hai."],
  ["Kya ye DPI changer free hai?", "Haan. NEXORA Image DPI Changer free hai aur account ki zarurat nahi hai."],
  ["Kya meri image server par upload hoti hai?", "DPI operation browser mein perform hota hai. NEXORA ko is DPI operation ke liye aapki image apne server par upload karne ki zarurat nahi hoti."],
  ["Kya DPI change karne se image resolution badhta hai?", "Nahi. DPI metadata aur pixel dimensions alag cheezein hain. Sirf DPI change karne se naye pixels ya additional image detail create nahi hoti."],
  ["Kya DPI change karne se photo ki quality improve hoti hai?", "Sirf DPI change karne se nahi. DPI metadata change karne se missing image detail create nahi hoti. Print quality image ke pixel dimensions aur physical print size par bhi depend karti hai."],
  ["Kya JPG supported hai?", "Haan. JPG aur JPEG images supported hain."],
  ["Kya PNG supported hai?", "Haan. PNG images supported hain aur unka physical pixel density metadata update kiya ja sakta hai."],
  ["Kya HEIC supported hai?", "Haan. HEIC aur HEIF images browser mein JPG mein convert ki ja sakti hain aur uske baad DPI metadata process hota hai."],
  ["Kya iPhone par Image DPI Changer use kar sakte hain?", "Haan. Tool modern mobile browsers ke liye designed hai aur supported iPhone aur Android browsers par use kiya ja sakta hai."],
  ["Kya downloaded image par watermark hota hai?", "Nahi. Tool downloaded result mein intentional NEXORA watermark add nahi karta."],
  ["Kya DPI change karne se image dimensions change hote hain?", "Nahi. Jab sirf DPI metadata change hota hai, image ki pixel width aur height same rehti hai."],
];

export const metadata: Metadata = {
  title: "Photo DPI Change Karein Online Free - 10 se 1200 DPI | NEXORA",
  description: "JPG, PNG ya HEIC photo ka DPI 10 se 1200 tak online free change karein. Photo ko 300 DPI, 600 DPI ya 1200 DPI karein. No watermark, no sign-up.",
  keywords: ["photo dpi change karein", "image dpi changer", "photo ko 300 dpi karein", "image ko 600 dpi karein", "dpi changer", "jpg dpi change karein", "png dpi change karein"],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      en: ENGLISH_URL,
      "hi-Latn": PAGE_URL,
      "x-default": ENGLISH_URL,
    },
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "NEXORA Tools",
    title: "Photo DPI Change Karein Online Free - 10 se 1200 DPI",
    description: "JPG, PNG ya HEIC photo ka DPI 10 se 1200 tak online free change karein.",
    locale: "hi_Latn",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Photo DPI Change Karein Online Free - 10 se 1200 DPI",
    description: "JPG, PNG ya HEIC photo ka DPI 10 se 1200 tak online free change karein.",
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Image DPI Changer - Hinglish",
        url: PAGE_URL,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        inLanguage: ["hi-Latn", "en"],
        isRelatedTo: [{ "@type": "WebPage", url: ENGLISH_URL, inLanguage: "en" }],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Image DPI Changer", item: ENGLISH_URL },
          { "@type": "ListItem", position: 3, name: "Hinglish Version", item: PAGE_URL },
        ],
      },
      {
        "@type": "WebPage",
        url: PAGE_URL,
        inLanguage: "hi-Latn",
        isPartOf: { "@type": "WebSite", url: SITE_URL, name: "NEXORA Tools" },
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DpiChangerClient />
    </>
  );
}
