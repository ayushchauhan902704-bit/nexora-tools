import type { Metadata } from "next";
import DpiChangerClient from "./DpiChangerClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/image-dpi-changer`;
const HINGLISH_URL = `${SITE_URL}/image-dpi-changer/hinglish`;

const faqItems = [
  {
    question: "What is an image DPI changer?",
    answer:
      "An image DPI changer updates the DPI or print-density metadata stored in a supported image file. It can be useful when a printing service, document workflow, or application requires a specific DPI value.",
  },
  {
    question: "How can I change image DPI online?",
    answer:
      "Upload your JPG, PNG, or HEIC image, enter a DPI value from 10 to 1200, and click Download. The DPI metadata is updated in your browser.",
  },
  {
    question: "Can I change a photo to 300 DPI?",
    answer:
      "Yes. Upload your photo and select 300 DPI or enter 300 manually. The tool updates the DPI metadata without changing the image's pixel dimensions.",
  },
  {
    question: "Can I change an image to 600 DPI?",
    answer:
      "Yes. Select the 600 DPI preset or enter 600 in the custom DPI field and download the updated image.",
  },
  {
    question: "Can I set an image to 1200 DPI?",
    answer:
      "Yes. The tool supports custom whole-number values from 10 through 1200 DPI, including 1200 DPI.",
  },
  {
    question: "Is this DPI changer free?",
    answer:
      "Yes. NEXORA's Image DPI Changer is free to use and does not require an account.",
  },
  {
    question: "Is my image uploaded to a server?",
    answer:
      "The DPI operation is performed in your browser. NEXORA does not need to upload your image to its own server for this DPI operation.",
  },
  {
    question: "Does changing DPI increase image resolution?",
    answer:
      "No. DPI metadata and pixel dimensions are different. Changing DPI alone does not add new pixels or create additional image detail.",
  },
  {
    question: "Does changing DPI make a photo higher quality?",
    answer:
      "Not by itself. Changing the DPI value does not create missing image detail. Print quality also depends on the image's pixel dimensions and physical print size.",
  },
  {
    question: "Does this tool support JPG?",
    answer:
      "Yes. JPG and JPEG images are supported.",
  },
  {
    question: "Does this tool support PNG?",
    answer:
      "Yes. PNG images are supported and their physical pixel density metadata can be updated.",
  },
  {
    question: "Does this tool support HEIC?",
    answer:
      "Yes. HEIC and HEIF images can be converted to JPG in the browser before the DPI metadata is processed.",
  },
  {
    question: "Can I use this DPI changer on iPhone?",
    answer:
      "Yes. The tool is designed to work in modern mobile browsers, including supported browsers on iPhone and Android devices.",
  },
  {
    question: "Does the downloaded image have a watermark?",
    answer:
      "No. The tool does not intentionally add a NEXORA watermark to the downloaded result.",
  },
  {
    question: "Will changing DPI change my image dimensions?",
    answer:
      "No. When only DPI metadata is changed, the image's pixel width and height remain the same.",
  },
];

export const metadata: Metadata = {
  title:
    "Image DPI Changer Online – Change JPG, PNG & HEIC to 300/600 DPI",

  description:
    "Change image DPI online from 10 to 1200. Convert photo DPI to 300, 600 or 1200 DPI for printing. Supports JPG, PNG and HEIC with browser-based processing.",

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
    },
  },

  keywords: [
    "image dpi changer",
    "change image dpi",
    "change photo dpi",
    "dpi converter",
    "image dpi converter",
    "photo dpi converter",
    "change dpi online",
    "change dpi for printing",
    "300 dpi converter",
    "300 dpi image",
    "change image to 300 dpi",
    "change photo to 300 dpi",
    "600 dpi converter",
    "600 dpi image",
    "change image to 600 dpi",
    "1200 dpi image",
    "change image to 1200 dpi",
    "jpg dpi changer",
    "jpg dpi converter",
    "png dpi changer",
    "png dpi converter",
    "heic dpi changer",
    "heic dpi converter",
    "image dpi metadata",
    "photo dpi for printing",
  ],

  openGraph: {
    title:
      "Image DPI Changer Online – Change JPG, PNG & HEIC to 300/600 DPI",

    description:
      "Change image DPI from 10 to 1200. Set photos to 300, 600 or 1200 DPI and download JPG, PNG or HEIC results with browser-based processing.",

    url: PAGE_URL,
    type: "website",
    siteName: "NEXORA",
    locale: "en_US",

    images: [
      {
        url: `${SITE_URL}og-image-dpi-changer.jpg`,
        width: 1200,
        height: 630,
        alt: "Image DPI Changer Online – Change Photo DPI",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Image DPI Changer – Change Photo to 300, 600 or 1200 DPI",

    description:
      "Change JPG, PNG or HEIC image DPI from 10 to 1200 directly in your browser.",

    images: [
      `${SITE_URL}/og-image-dpi-changer.png`,
    ],
  },
};

export default function Page() {
  const webApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",

    name: "NEXORA Image DPI Changer",

    url: PAGE_URL,

    description:
      "Free browser-based image DPI changer for JPG, PNG and HEIC images from 10 to 1200 DPI.",

    applicationCategory:
      "MultimediaApplication",

    operatingSystem: "Any",

    browserRequirements:
      "Requires a modern web browser with JavaScript enabled.",

    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },

    featureList: [
      "Change image DPI from 10 to 1200",
      "Change photo DPI for printing",
      "300 DPI support",
      "600 DPI support",
      "1200 DPI support",
      "Custom DPI input",
      "JPG and JPEG support",
      "PNG support",
      "HEIC and HEIF support",
      "Browser-based DPI processing",
      "No account required",
      "No intentional watermark",
      "Mobile browser support",
    ],
  };

  const breadcrumbSchema = {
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
        name: "Image DPI Changer",
        item: PAGE_URL,
      },
    ],
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",

    name: "How to Change Image DPI Online",

    description:
      "Change the DPI metadata of a JPG, PNG or HEIC image using the NEXORA Image DPI Changer.",

    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Upload an image",
        text:
          "Upload a JPG, PNG or HEIC image.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Enter a DPI value",
        text:
          "Enter the DPI value you need, from 10 to 1200.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Choose a DPI",
        text:
          "Choose a preset such as 300 DPI or 600 DPI, or enter a custom value.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Download the image",
        text:
          "Click Download to save the updated image.",
      },
    ],
  };

  const faqSchema = {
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
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",

    name: "NEXORA",
    url: SITE_URL,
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

      <DpiChangerClient />
    </>
  );
}
