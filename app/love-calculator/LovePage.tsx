import type { Metadata } from "next";
import LoveCalculatorClient from "./LoveCalculatorClient";

type Relationship = "girlfriend" | "boyfriend" | "crush" | "ex" | "husband" | "wife" | "friend" | "best-friend" | "brother" | "sister" | "mother" | "father";

export type LovePageData = {
  slug: string; title: string; description: string; keywords: string[];
  heading: string; subheading: string; badge: string; relationship: Relationship;
  contentTitle: string; content: string[];
  faqs: { question: string; answer: string }[];
};

const ALL_PAGES = [
  ["crush-ka-naam-love-percent", "Crush Ka Love Percent"],
  ["girlfriend-love-calculator", "Girlfriend Love Calculator"],
  ["mera-pyar-kitna-percent-hai", "Mera Pyar Kitna Percent"],
  ["naam-se-love-test", "Naam Se Love Test"],
  ["best-friend-love-calculator", "Best Friend Love Calculator"],
  ["love-percentage-calculator", "Love Percentage Calculator"],
  ["crush-love-calculator", "Crush Love Calculator"],
  ["love-calculator-by-name", "Love Calculator by Name"],
  ["name-compatibility-calculator", "Name Compatibility Calculator"],
  ["couple-love-calculator", "Couple Love Calculator"],
];

export function loveMetadata(d: LovePageData): Metadata {
  const url = `https://thenexoratools.com/${d.slug}`;
  return {
    title: d.title, description: d.description, keywords: d.keywords,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { type: "website", url, title: d.title, description: d.description, siteName: "thenexoratools" },
    twitter: { card: "summary_large_image", title: d.title, description: d.description },
  };
}

export default function LovePage({ data }: { data: LovePageData }) {
  const url = `https://thenexoratools.com/${data.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: data.heading, url, applicationCategory: "EntertainmentApplication", operatingSystem: "Any", description: data.description, isAccessibleForFree: true, publisher: { "@type": "Organization", name: "thenexoratools", url: "https://thenexoratools.com" } },
      { "@type": "FAQPage", mainEntity: data.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
    ],
  };
  const card = { marginTop: "12px", background: "#ffffff", border: "1px solid #fce7f3", borderRadius: "18px", padding: "16px" } as const;
  const font = 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <LoveCalculatorClient heading={data.heading} subheading={data.subheading} badge={data.badge} showSeo={false} defaultRelationship={data.relationship} />
      <section style={{ width: "min(760px, calc(100% - 28px))", margin: "0 auto", padding: "0 0 50px", fontFamily: font, color: "#5f4b54" }}>
        <div style={card}>
          <h2 style={{ margin: "0 0 6px", fontSize: "13px", fontWeight: 950, color: "#24151d" }}>{data.contentTitle}</h2>
          {data.content.map((p, i) => (<p key={i} style={{ margin: "0 0 8px", fontSize: "10.5px", lineHeight: 1.65 }}>{p}</p>))}
        </div>
        <div style={card}>
          <h2 style={{ margin: "0 0 6px", fontSize: "13px", fontWeight: 950, color: "#24151d" }}>FAQ</h2>
          {data.faqs.map((f) => (
            <details key={f.question} style={{ padding: "10px 0", borderBottom: "1px solid #fce7f3" }}>
              <summary style={{ cursor: "pointer", fontSize: "10.5px", fontWeight: 850, color: "#24151d" }}>{f.question}</summary>
              <p style={{ margin: "6px 0 0", fontSize: "10px", lineHeight: 1.6 }}>{f.answer}</p>
            </details>
          ))}
        </div>
        <div style={{ ...card, background: "linear-gradient(135deg,#fff3f7,#fff)" }}>
          <h2 style={{ margin: "0 0 6px", fontSize: "13px", fontWeight: 950, color: "#24151d" }}>More Love Calculators</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "8px" }}>
            {ALL_PAGES.filter(([slug]) => slug !== data.slug).map(([slug, name]) => (
              <a key={slug} href={`/${slug}`} style={{ textDecoration: "none", padding: "7px 9px", borderRadius: "999px", background: "#fff", border: "1px solid #fbcfe8", color: "#9d174d", fontSize: "8.5px", fontWeight: 850 }}>{name} →</a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
