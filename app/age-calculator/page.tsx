import type { Metadata } from "next";
import AgeCalculator from "./AgeCalculator";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/age-calculator`;
const HINGLISH_URL = `${SITE_URL}/age-calculator/hinglish`;

const faqItems = [
  {
    question: "How do I calculate my exact age?",
    answer:
      "Enter your date of birth, choose the calculation date, and select Calculate My Age. The calculator shows your exact age in years, months and days.",
  },
  {
    question:
      "How can I calculate my age from my date of birth?",
    answer:
      "Enter your date of birth and use today's date or another selected date as the calculation date. Your age is calculated automatically.",
  },
  {
    question:
      "Can I calculate my age on another date?",
    answer:
      "Yes. You can choose a past or future date to calculate how old you were or will be on that specific date.",
  },
  {
    question:
      "Can I calculate my age in days, weeks, hours and minutes?",
    answer:
      "Yes. The calculator shows your total age in days, weeks, months, hours, minutes and seconds, as well as your calendar age in years, months and days.",
  },
  {
    question:
      "Does the calculator show my next birthday?",
    answer:
      "Yes. After calculating your age, the tool shows your next birthday date and the number of days remaining.",
  },
  {
    question:
      "Does the age calculator support leap years?",
    answer:
      "Yes. The calendar-based calculation accounts for leap years and different month lengths when calculating your exact age.",
  },
  {
    question:
      "Can I use this as a DOB age calculator?",
    answer:
      "Yes. Enter your date of birth to calculate your exact age. It works as a date of birth age calculator and age finder.",
  },
  {
    question:
      "Can I use the age calculator on my phone?",
    answer:
      "Yes. The calculator works in modern mobile and desktop browsers, including iPhone, Android, Chrome, Safari, Firefox and Edge.",
  },
  {
    question:
      "Do I need an account to use the age calculator?",
    answer:
      "No. You can use the age calculator without registration or an account.",
  },
];

export const metadata: Metadata = {
  title:
    "Age Calculator Online – Calculate Your Exact Age in Years, Months & Days",

  description:
    "Free online age calculator to calculate your exact age from your date of birth in years, months, days, weeks, hours, minutes and seconds. Find your next birthday and days remaining.",

  keywords: [
    "age calculator",
    "age calculator online",
    "calculate age",
    "calculate my age",
    "exact age calculator",
    "date of birth age calculator",
    "DOB age calculator",
    "age calculator by date of birth",
    "age calculator by DOB",
    "current age calculator",
    "birthday age calculator",
    "birthday calculator",
    "age finder",
    "chronological age calculator",
    "age in years months days",
    "age in years months and days",
    "age in days",
    "age in weeks",
    "age in months",
    "age in hours",
    "age in minutes",
    "age in seconds",
    "next birthday calculator",
    "days until birthday calculator",
  ],

  alternates: {
    canonical: PAGE_URL,

    languages: {
      en: PAGE_URL,
      "hi-Latn": HINGLISH_URL,
      "x-default": PAGE_URL,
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
      "Age Calculator Online – Calculate Your Exact Age",

    description:
      "Calculate your exact age from your date of birth in years, months, days, weeks, hours, minutes and seconds. Find your next birthday instantly.",

    siteName: "NEXORA",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Age Calculator Online – Calculate Your Exact Age",

    description:
      "Calculate your exact age in years, months, days, weeks, hours, minutes and seconds and find your next birthday.",
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",

    name: "Age Calculator",

    url: PAGE_URL,

    applicationCategory:
      "UtilitiesApplication",

    operatingSystem: "Any",

    browserRequirements:
      "Requires a modern web browser",

    description:
      "Free online age calculator for calculating exact age from a date of birth in years, months, days, weeks, hours, minutes and seconds, with a next birthday countdown.",

    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },

    featureList: [
      "Calculate exact age",
      "Calculate age from date of birth",
      "Age in years",
      "Age in months",
      "Age in weeks",
      "Age in days",
      "Age in hours",
      "Age in minutes",
      "Age in seconds",
      "Calculate age on a specific date",
      "Find next birthday date",
      "Calculate days remaining until birthday",
      "Leap-year aware calendar calculation",
      "Browser-based calculation",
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

    name: "How to Calculate Your Exact Age",

    description:
      "Calculate your exact age from your date of birth using the online age calculator.",

    totalTime: "PT1M",

    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Enter your date of birth",
        text:
          "Select your exact date of birth using the date picker.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Choose the calculation date",
        text:
          "Use today's date or select another date to calculate your age on that day.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Calculate your age",
        text:
          "Select Calculate My Age to view your exact age and complete time breakdown.",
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

export default function AgeCalculatorPage() {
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
