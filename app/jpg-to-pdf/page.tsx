import type { Metadata } from "next";
import JpgToPdf from "./JpgToPdf";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/jpg-to-pdf`;

export const metadata: Metadata = {
  title:
    "JPG to PDF Converter Online – Free, 50 Images, No Watermark | NEXORA",

  description:
    "Convert JPG to PDF online for free. Combine up to 50 JPG, JPEG, PNG or WEBP images into one PDF. Choose A4, US Letter or Fit Image. No registration or watermark.",

  keywords: [
    "jpg to pdf",
    "jpg to pdf converter",
    "jpg to pdf online",
    "jpg to pdf free",
    "convert jpg to pdf",
    "convert jpg to pdf online",
    "jpg to pdf converter online",
    "jpg to pdf no watermark",
    "jpg to pdf without watermark",
    "multiple jpg to pdf",
    "multiple jpg images to pdf",
    "50 jpg to pdf",
    "image to pdf",
    "image to pdf converter",
    "images to pdf",
    "photo to pdf",
    "photo to pdf converter",
    "picture to pdf",
    "pictures to pdf",
    "jpeg to pdf",
    "jpeg to pdf converter",
    "png to pdf",
    "png to pdf converter",
    "webp to pdf",
    "webp to pdf converter",
    "combine images into pdf",
    "combine jpg into pdf",
    "merge images into pdf",
    "make pdf from images",
    "convert photos to pdf",
    "jpg images to one pdf",
    "jpg to a4 pdf",
    "jpg to letter pdf",
    "free image to pdf converter",
  ],

  alternates: {
    canonical: PAGE_URL,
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
    title:
      "JPG to PDF Converter Online – Free, 50 Images | NEXORA",
    description:
      "Convert JPG, JPEG, PNG and WEBP images to one PDF free. Combine up to 50 images with A4, US Letter or Fit Image options.",
    url: PAGE_URL,
    siteName: "NEXORA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "JPG to PDF Converter Online – Free | NEXORA",
    description:
      "Convert JPG, JPEG, PNG and WEBP images to PDF. Combine up to 50 images with no intentional watermark.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#webapp`,
      name: "JPG to PDF Converter",
      alternateName: [
        "JPG to PDF Converter Online",
        "Image to PDF Converter",
        "Photo to PDF Converter",
      ],
      url: PAGE_URL,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements:
        "Requires a modern web browser with JavaScript enabled.",
      description:
        "Free online JPG to PDF converter for converting JPG, JPEG, PNG and WEBP images into a PDF. Supports up to 50 images with A4, US Letter and Fit Image options.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "JPG to PDF conversion",
        "JPEG to PDF conversion",
        "PNG to PDF conversion",
        "WEBP to PDF conversion",
        "Up to 50 images",
        "A4 PDF",
        "US Letter PDF",
        "Fit Image PDF",
        "PDF preview",
        "Browser-based processing",
        "No registration",
        "No intentional watermark",
      ],
    },

    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "NEXORA",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "JPG to PDF Converter",
          item: PAGE_URL,
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How do I convert JPG to PDF?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Select your JPG or other supported image files, choose A4, US Letter or Fit Image, select Preview PDF, and then download the generated PDF.",
          },
        },
        {
          "@type": "Question",
          name: "Can I convert JPG to PDF online for free?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes. NEXORA's JPG to PDF converter is available to use for free without registration.",
          },
        },
        {
          "@type": "Question",
          name: "Can I convert multiple JPG images into one PDF?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes. You can select up to 50 supported images and combine them into a single PDF. Each selected image becomes a page.",
          },
        },
        {
          "@type": "Question",
          name: "Can I convert photos to PDF?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes. Upload your photos as supported image files and combine them into one PDF.",
          },
        },
        {
          "@type": "Question",
          name: "Can I convert PNG to PDF?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes. PNG images are supported and can be included in the generated PDF.",
          },
        },
        {
          "@type": "Question",
          name: "Can I convert WEBP to PDF?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes. WEBP images are supported by the converter and can be added to the PDF.",
          },
        },
        {
          "@type": "Question",
          name: "Can I convert JPEG to PDF?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes. JPEG and JPG files are supported.",
          },
        },
        {
          "@type": "Question",
          name: "How many images can I convert at once?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "You can add up to 50 images to one PDF.",
          },
        },
        {
          "@type": "Question",
          name: "Can I create an A4 PDF from JPG images?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes. Select A4 as the PDF page size before creating the PDF.",
          },
        },
        {
          "@type": "Question",
          name: "Can I create a US Letter PDF?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes. Select US Letter from the PDF Page Size menu.",
          },
        },
        {
          "@type": "Question",
          name: "Does the PDF have a watermark?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "No intentional NEXORA watermark is added to the generated PDF.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need to install software?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "No. The converter works in a modern web browser, so you can use it without installing a desktop PDF converter.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use the JPG to PDF converter on iPhone?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes. The tool is designed to work in modern mobile browsers, including supported browsers on iPhone and Android devices.",
          },
        },
        {
          "@type": "Question",
          name: "Are my images processed in the browser?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes. The image preparation and PDF creation are performed in the browser for this tool. The tool does not require uploading your images to NEXORA's own server for the conversion.",
          },
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <JpgToPdf />
    </>
  );
}
