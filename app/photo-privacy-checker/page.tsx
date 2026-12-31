import type { Metadata } from "next";
import PhotoPrivacyCheckerClient from "./PhotoPrivacyCheckerClient";

export const metadata: Metadata = {
  title: "Photo Privacy Checker & Metadata Cleaner | NEXORA",
  description:
    "Check photos for hidden GPS location and private metadata. Remove photo location, camera details and EXIF data directly in your browser. Free, private and no upload.",
  keywords: [
    "photo privacy checker",
    "remove location from photo",
    "remove EXIF data",
    "photo metadata remover",
    "GPS location remover",
    "check photo location",
  ],
  alternates: {
    canonical: "https://thenexoratools.com/photo-privacy-checker",
  },
  openGraph: {
    title: "Photo Privacy Checker & Metadata Cleaner | NEXORA",
    description:
      "Find hidden GPS location in your photos and remove it before sharing. Works in your browser, photo is not uploaded.",
    url: "https://thenexoratools.com/photo-privacy-checker",
    siteName: "NEXORA Tools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Photo Privacy Checker | NEXORA",
    description:
      "Check and remove hidden photo location and metadata privately in your browser.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PhotoPrivacyCheckerPage() {
  return <PhotoPrivacyCheckerClient />;
}
