import type { Metadata } from "next";
import DpiChangerClient from "./DpiChangerClient";

const SITE_URL =
  "https://thenexoratools.com";

const PAGE_URL =
  `${SITE_URL}/image-dpi-changer/hinglish`;

const ENGLISH_PAGE_URL =
  `${SITE_URL}/image-dpi-changer`;

const faqItems = [
  {
    question:
      "Image DPI Changer kya hai?",
    answer:
      "Image DPI Changer ek tool hai jo supported image file ke DPI ya print-density metadata ko update karta hai. Ye printing, documents aur photo requirements ke liye useful ho sakta hai.",
  },
  {
    question:
      "Image DPI online kaise change karein?",
    answer:
      "JPG, PNG ya HEIC image upload karein, 10 se 1200 ke beech DPI enter karein aur Download button par click karein. DPI metadata browser mein update hota hai.",
  },
  {
    question:
      "Photo ko 300 DPI kaise karein?",
    answer:
      "Photo upload karein aur 300 DPI preset select karein ya manually 300 enter karein. Uske baad updated image download karein.",
  },
  {
    question:
      "Image ko 600 DPI kaise karein?",
    answer:
      "600 DPI preset select karein ya DPI field mein 600 enter karein aur Download button par click karein.",
  },
  {
    question:
      "Kya image ko 1200 DPI kar sakte hain?",
    answer:
      "Haan. Tool 10 se 1200 DPI tak whole-number values support karta hai, isliye 1200 DPI bhi set kiya ja sakta hai.",
  },
  {
    question:
      "Kya ye DPI changer free hai?",
    answer:
      "Haan. NEXORA Image DPI Changer free hai aur account ki zarurat nahi hai.",
  },
  {
    question:
      "Kya meri image server par upload hoti hai?",
    answer:
      "DPI operation browser mein perform hota hai. NEXORA ko is DPI operation ke liye aapki image apne server par upload karne ki zarurat nahi hoti.",
  },
  {
    question:
      "Kya DPI change karne se image resolution badhta hai?",
    answer:
      "Nahi. DPI metadata aur pixel dimensions alag cheezein hain. Sirf DPI change karne se naye pixels ya additional image detail create nahi hoti.",
  },
  {
    question:
      "Kya DPI change karne se photo ki quality improve hoti hai?",
    answer:
      "Sirf DPI change karne se nahi. DPI metadata change karne se missing image detail create nahi hoti. Print quality image ke pixel dimensions aur physical print size par bhi depend karti hai.",
  },
  {
    question:
      "Kya JPG supported hai?",
    answer:
      "Haan. JPG aur JPEG images supported hain.",
  },
  {
    question:
      "Kya PNG supported hai?",
    answer:
      "Haan. PNG images supported hain aur unka physical pixel density metadata update kiya ja sakta hai.",
  },
  {
    question:
      "Kya HEIC supported hai?",
    answer:
      "Haan. HEIC aur HEIF images browser mein JPG mein convert ki ja sakti hain aur uske baad DPI metadata process hota hai.",
  },
  {
    question:
      "Kya iPhone par Image DPI Changer use kar sakte hain?",
    answer:
      "Haan. Tool modern mobile browsers ke liye designed hai aur supported iPhone aur Android browsers par use kiya ja sakta hai.",
  },
  {
    question:
      "Kya downloaded image par watermark hota hai?",
    answer:
      "Nahi. Tool downloaded result mein intentional NEXORA watermark add nahi karta.",
  },
  {
    question:
      "Kya DPI change karne se image dimensions change hote hain?",
    answer:
      "Nahi. Jab sirf DPI metadata change hota hai, image ki pixel width aur height same rehti hai.",
  },
];

export const metadata: Metadata = {
  title:
    "Image DPI Changer Hinglish – Photo Ko 300, 600 Ya 1200 DPI Karein",

  description:
    "Photo ka DPI online 10 se 1200 tak change karein. JPG, PNG aur HEIC image ko 300, 600 ya 1200 DPI mein set karein. Free browser-based DPI changer.",

  alternates: {
    canonical:
      PAGE_URL,

    languages: {
      en:
        ENGLISH_PAGE_URL,

      "hi-Latn":
        PAGE_URL,

      "x-default":
        ENGLISH_PAGE_URL,
    },
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview":
        "large",
      "max-snippet": -1,
    },
  },

  keywords: [
    "image dpi changer hinglish",
    "image dpi changer hindi",
    "photo dpi changer",
    "photo ka dpi change kaise kare",
    "image ka dpi kaise change kare",
    "photo ko 300 dpi kaise kare",
    "photo 300 dpi",
    "image 300 dpi",
    "photo ko 600 dpi kaise kare",
    "image 600 dpi",
    "image ko 1200 dpi kaise kare",
    "dpi changer online",
    "dpi converter",
    "image dpi converter",
    "photo dpi converter",
    "jpg dpi changer",
    "jpg dpi converter",
    "png dpi changer",
    "png dpi converter",
    "heic dpi changer",
    "heic dpi converter",
    "photo dpi for printing",
    "image dpi for printing",
    "300 dpi photo online",
    "600 dpi photo online",
  ],

  openGraph: {
    title:
      "Image DPI Changer Hinglish – Photo Ko 300, 600 Ya 1200 DPI Karein",

    description:
      "Photo ka DPI 10 se 1200 tak change karein. JPG, PNG aur HEIC images ko 300, 600 ya custom DPI mein set karein.",

    url:
      PAGE_URL,

    type:
      "website",

    siteName:
      "NEXORA",

    locale:
      "hi_IN",

    images: [
      {
        url:
          `${SITE_URL}/og-image-dpi-changer.jpg`,
        width: 1200,
        height: 630,
        alt:
          "Image DPI Changer Hinglish – Photo DPI Change Karein",
      },
    ],
  },

  twitter: {
    card:
      "summary_large_image",

    title:
      "Image DPI Changer – Photo Ko 300, 600 Ya 1200 DPI Karein",

    description:
      "JPG, PNG ya HEIC photo ka DPI 10 se 1200 tak browser mein change karein.",

    images: [
      `${SITE_URL}/og-image-dpi-changer.png`,
    ],
  },
};

export default function Page() {
  const webApplicationSchema = {
    "@context":
      "https://schema.org",

    "@type":
      "WebApplication",

    name:
      "NEXORA Image DPI Changer Hinglish",

    url:
      PAGE_URL,

    description:
      "Free browser-based image DPI changer jisse JPG, PNG aur HEIC images ka DPI 10 se 1200 tak change kiya ja sakta hai.",

    applicationCategory:
      "MultimediaApplication",

    operatingSystem:
      "Any",

    browserRequirements:
      "Requires a modern web browser with JavaScript enabled.",

    offers: {
      "@type":
        "Offer",

      price:
        "0",

      priceCurrency:
        "USD",
    },

    featureList: [
      "Image DPI 10 se 1200 tak change karein",
      "Photo DPI printing ke liye change karein",
      "300 DPI support",
      "600 DPI support",
      "1200 DPI support",
      "Custom DPI input",
      "JPG aur JPEG support",
      "PNG support",
      "HEIC aur HEIF support",
      "Browser-based DPI processing",
      "No account required",
      "No intentional watermark",
      "Mobile browser support",
    ],
  };

  const breadcrumbSchema = {
    "@context":
      "https://schema.org",

    "@type":
      "BreadcrumbList",

    itemListElement: [
      {
        "@type":
          "ListItem",

        position: 1,

        name:
          "Home",

        item:
          SITE_URL,
      },
      {
        "@type":
          "ListItem",

        position: 2,

        name:
          "Image DPI Changer Hinglish",

        item:
          PAGE_URL,
      },
    ],
  };

  const howToSchema = {
    "@context":
      "https://schema.org",

    "@type":
      "HowTo",

    name:
      "Image DPI Online Kaise Change Karein",

    description:
      "NEXORA Image DPI Changer se JPG, PNG ya HEIC image ka DPI metadata change karne ka simple process.",

    step: [
      {
        "@type":
          "HowToStep",

        position: 1,

        name:
          "Image Upload Karein",

        text:
          "Apni JPG, PNG ya HEIC image upload karein.",
      },
      {
        "@type":
          "HowToStep",

        position: 2,

        name:
          "DPI Value Enter Karein",

        text:
          "10 se 1200 ke beech required DPI value enter karein.",
      },
      {
        "@type":
          "HowToStep",

        position: 3,

        name:
          "DPI Select Karein",

        text:
          "300 DPI ya 600 DPI jaise preset select karein ya custom DPI enter karein.",
      },
      {
        "@type":
          "HowToStep",

        position: 4,

        name:
          "Image Download Karein",

        text:
          "Download button par click karke updated image save karein.",
      },
    ],
  };

  const faqSchema = {
    "@context":
      "https://schema.org",

    "@type":
      "FAQPage",

    mainEntity:
      faqItems.map(
        (item) => ({
          "@type":
            "Question",

          name:
            item.question,

          acceptedAnswer: {
            "@type":
              "Answer",

            text:
              item.answer,
          },
        })
      ),
  };

  const organizationSchema = {
    "@context":
      "https://schema.org",

    "@type":
      "Organization",

    name:
      "NEXORA",

    url:
      SITE_URL,
  };

  const schemas = [
    webApplicationSchema,
    breadcrumbSchema,
    howToSchema,
    faqSchema,
    organizationSchema,
  ];

  return (
    <>
      {schemas.map(
        (
          schema,
          index
        ) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html:
                JSON.stringify(
                  schema
                ),
            }}
          />
        )
      )}

      <DpiChangerClient />
    </>
  );
}
