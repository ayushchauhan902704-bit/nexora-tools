import Link from "next/link";

export const metadata = {
  title: "All Pages - NEXORA",
  description: "All NEXORA tools and pages in one place.",
  robots: {
    index: false,
    follow: true,
  },
};

const ALL_PAGES = [
  { name: "Home", href: "/" },
  { name: "Age Calculator", href: "/age-calculator" },
  { name: "Age Calculator - Hinglish", href: "/age-calculator/hinglish" },
  { name: "AI Text Humanizer", href: "/ai-text-humanizer" },
  { name: "Background Remover", href: "/background-remover" },
  { name: "BMI Calculator", href: "/bmi-calculator" },
  { name: "Character Counter", href: "/character-counter" },
  { name: "Coin Flip & Dice", href: "/coin-flip-dice" },
  { name: "Compress Image", href: "/compress-image" },
  { name: "Countdown Timer", href: "/countdown-timer" },
  { name: "CPS Test", href: "/cps-test" },
  { name: "Date Difference Calculator", href: "/date-difference-calculator" },
  { name: "Discount Calculator", href: "/discount-calculator" },
  { name: "Handwriting to Text", href: "/handwriting-to-text" },
  { name: "Image DPI Changer", href: "/image-dpi-changer" },
  { name: "Image DPI Changer - Hinglish", href: "/image-dpi-changer/hinglish" },
  { name: "Image to Text", href: "/image-to-text" },
  { name: "Internet Speed Test", href: "/internet-speed-test" },
  { name: "Invoice Generator", href: "/invoice-generator" },
  { name: "JPG to PDF", href: "/jpg-to-pdf" },
  { name: "Loan EMI Calculator", href: "/loan-emi-calculator" },
  { name: "Love Calculator", href: "/love-calculator" },
  { name: "Passport Size Photo Maker", href: "/passport-size-photo-maker" },
  { name: "Password Generator", href: "/password-generator" },
  { name: "PDF Merge Split", href: "/pdf-merge-split" },
  { name: "PDF to JPG", href: "/pdf-to-jpg" },
  { name: "PDF to Word", href: "/pdf-to-word" },
  { name: "Percentage Calculator", href: "/percentage-calculator" },
  { name: "QR Code Generator", href: "/qr-code-generator" },
  { name: "Random Team Generator", href: "/random-team-generator" },
  { name: "Reaction Time Test", href: "/reaction-time-test" },
  { name: "Resume Builder", href: "/resume-builder" },
  { name: "Salary Counter", href: "/salary-counter" },
  { name: "Spin Wheel", href: "/spin-wheel" },
  { name: "Text to Speech", href: "/text-to-speech" },
  { name: "Tip Calculator", href: "/tip-calculator" },
  { name: "Unit Converter", href: "/unit-converter" },
  { name: "Video Compressor", href: "/video-compressor" },
  { name: "Word Counter", href: "/word-counter" },
  { name: "Word to PDF", href: "/word-to-pdf" },
];

export default function ToolsPage() {
  return (
    <div style={{ fontFamily: "Arial", maxWidth: 1000, margin: "auto", padding: 20, background: "#fafafa" }}>
      <h1 style={{ textAlign: "center" }}>All Pages - NEXORA</h1>
      <p style={{ textAlign: "center", color: "#666" }}>All tools and pages in one place</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 12, marginTop: 20 }}>
        {ALL_PAGES.map((p) => (
          <Link key={p.href} href={p.href} style={{ border: "1px solid #ddd", padding: 14, borderRadius: 10, textAlign: "center", textDecoration: "none", color: "#000", fontWeight: 600, background: "#fff", display: "block" }}>
            {p.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
