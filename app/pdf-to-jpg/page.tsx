import type { Metadata } from "next";
import PdfToJpgClient from "./PdfToJpgClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/pdf-to-jpg`;

export const metadata: Metadata = {
  title: "PDF to JPG Converter Online Free - HD, No Watermark | THENEXORATOOLS",
  description: "Convert PDF to JPG online free. PDF ke saare page HD quality me JPG banao, bina watermark, bina signup. PDF phone se bahar nahi jati, 100% private.",
  keywords: ["pdf to jpg", "pdf to jpg converter", "pdf ko jpg kaise kare", "pdf to image", "convert pdf to jpg online free"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "PDF to JPG Converter Online Free - HD, No Watermark",
    description: "PDF ke saare page HD JPG me badlo, free, bina watermark, bina signup.",
    url: PAGE_URL,
    type: "website",
    siteName: "THENEXORATOOLS",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "PDF to JPG Converter Online Free - HD, No Watermark",
    description: "PDF ke saare page HD JPG me badlo, free, bina watermark.",
  },
};

export default function Page() {
  return <PdfToJpgClient />;
}
