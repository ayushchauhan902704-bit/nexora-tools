import type { Metadata } from "next";
import AgeCalculator from "./AgeCalculator";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/age-calculator/hinglish`;
const ENGLISH_URL = `${SITE_URL}/age-calculator`;

const faqItems = [
  {
    question:
      "Main apni exact age kaise calculate karun?",
    answer:
      "Apni date of birth enter karein, calculation date choose karein aur Meri Age Calculate Karein par tap karein. Calculator aapki exact age years, months aur days mein dikhayega.",
  },
  {
    question:
      "DOB se age kaise calculate karein?",
    answer:
      "Apni date of birth enter karein aur aaj ki date ya koi doosri calculation date select karein. Aapki age automatically calculate ho jayegi.",
  },
  {
    question:
      "Kya main kisi aur date par apni age calculate kar sakta hoon?",
    answer:
      "Haan. Aap past ya future ki koi bhi calculation date select karke dekh sakte hain ki us specific date par aapki age kitni thi ya kitni hogi.",
  },
  {
    question:
      "Kya age days, weeks, hours, minutes aur seconds mein dekh sakte hain?",
    answer:
      "Haan. Calculator total age ko days, weeks, months, hours, minutes aur seconds mein bhi dikhata hai, saath hi years, months aur days wali calendar age bhi deta hai.",
  },
  {
    question:
      "Kya ye calculator next birthday batata hai?",
    answer:
      "Haan. Age calculate karne ke baad tool aapki next birthday date aur birthday tak kitne din baaki hain, ye dikhata hai.",
  },
  {
    question:
      "Kya age calculator leap years ko support karta hai?",
    answer:
      "Haan. Calendar-based calculation leap years aur different month lengths ko consider karti hai.",
  },
  {
    question:
      "Kya ye DOB age calculator ki tarah kaam karta hai?",
    answer:
      "Haan. Apni date of birth enter karke exact age calculate karein. Ye date of birth age calculator aur age finder dono ki tarah use kiya ja sakta hai.",
  },
  {
    question:
      "Kya mobile par age calculator use kar sakte hain?",
    answer:
      "Haan. Ye calculator modern mobile aur desktop browsers par kaam karta hai, including iPhone, Android, Chrome, Safari, Firefox aur Edge.",
  },
  {
    question:
      "Kya age calculator use karne ke liye account banana zaroori hai?",
    answer:
      "Nahi. Age calculate karne ke liye registration ya account ki zaroorat nahi hai.",
  },
];

export const metadata: Metadata = {
  title:
    "Age Calculator Online – Apni Exact Age Calculate Karein | Years, Months & Days",

  description:
    "Free online age calculator se apni exact age calculate karein. DOB se age nikalein aur years, months, days, weeks, hours, minutes, seconds aur next birthday dekhein.",

  keywords: [
    "age calculator",
    "age calculator online",
    "apni age calculate kare",
    "meri age kitni hai",
    "age kitni hai calculator",
    "exact age calculator",
    "apni exact age",
    "DOB se age calculate",
    "date of birth se age",
    "birth date se age",
    "age calculator by DOB",
    "DOB age calculator",
    "date of birth age calculator",
    "current age calculator",
    "birthday age calculator",
    "birthday calculator",
    "age finder",
    "umar calculator",
    "umar kaise nikale",
    "age kaise calculate kare",
    "age in years months days",
    "age in days",
    "age in weeks",
    "age in months",
    "age in hours",
    "age in minutes",
    "age in seconds",
    "next birthday kab hai",
    "birthday tak kitne din",
    "next birthday calculator",
    "days until birthday calculator",
  ],

  alternates: {
    canonical: PAGE_URL,

    languages: {
      en: ENGLISH_URL,
      "hi-Latn": PAGE_URL,
      "x-default": ENGLISH_URL,
    },
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    url: PAGE_URL,

    title:
      "Age Calculator Online – Apni Exact Age Calculate Karein",

    description:
      "DOB se apni exact age calculate karein aur years, months, days, weeks, hours, minutes, seconds aur next birthday dekhein.",

    siteName: "NEXORA",
    locale: "hi_IN",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Age Calculator Online – Apni Exact Age Calculate Karein",

    description:
      "DOB se apni exact age calculate karein aur next birthday tak kitne din baaki hain ye dekhein.",
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",

    name: "Age Calculator Online",

    url: PAGE_URL,

    applicationCategory:
      "UtilitiesApplication",

    operatingSystem: "Any",

    browserRequirements:
      "Requires a modern web browser",

    description:
      "Free online age calculator se date of birth ke basis par exact age years, months, days, weeks, hours, minutes aur seconds mein calculate karein aur next birthday dekhein.",

    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },

    featureList: [
      "Apni exact age calculate karein",
      "DOB se age calculate karein",
      "Age years mein dekhein",
      "Age months mein dekhein",
      "Age weeks mein dekhein",
      "Age days mein dekhein",
      "Age hours mein dekhein",
      "Age minutes mein dekhein",
      "Age seconds mein dekhein",
      "Kisi specific date par age calculate karein",
      "Next birthday date dekhein",
      "Birthday tak kitne din baaki hain dekhein",
      "Leap years ke saath calendar-based calculation",
      "Browser-based age calculation",
    ],
  },

  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Age Calculator",
        item: ENGLISH_URL,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Hinglish Age Calculator",
        item: PAGE_URL,
      },
    ],
  },

  {
    "@context": "https://schema.org",
    "@type": "FAQPage",

    mainEntity: faqItems.map((item) => ({
      "@type": "Question",

      name: item.question,

      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  },

  {
    "@context": "https://schema.org",
    "@type": "HowTo",

    name: "Apni Exact Age Kaise Calculate Karein",

    description:
      "Date of birth se apni exact age calculate karne ke liye age calculator ka use kaise karein.",

    totalTime: "PT1M",

    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Apni date of birth enter karein",
        text:
          "Date picker se apni exact date of birth select karein.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Calculation date choose karein",
        text:
          "Aaj ki date use karein ya kisi doosri date ko select karke us date par apni age calculate karein.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Apni age calculate karein",
        text:
          "Meri Age Calculate Karein par tap karke exact age aur complete time breakdown dekhein.",
      },
    ],
  },

  {
    "@context": "https://schema.org",
    "@type": "Organization",

    name: "NEXORA",

    url: SITE_URL,
  },
];

export default function AgeCalculatorHinglishPage() {
  return (
    <>
      {structuredData.map(
        (schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html:
                JSON.stringify(schema),
            }}
          />
        )
      )}

      <AgeCalculator />
    </>
  );
}
