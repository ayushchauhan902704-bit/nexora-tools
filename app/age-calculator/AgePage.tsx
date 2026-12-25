import type { Metadata } from "next";
import AgeCalculator from "./AgeCalculator";

export type AgePageData = {
  slug: string; title: string; description: string; keywords: string[];
  heading: string; subheading: string; badge: string;
  contentTitle: string; content: string[];
  faqs: { question: string; answer: string }[];
};

const ALL_PAGES = [
  ["meri-umar-kitni-hai", "Meri Umar Kitni Hai"],
  ["janm-tithi-se-umar-nikale", "Janm Tithi Se Umar Nikale"],
  ["sarkari-form-ke-liye-umar", "Sarkari Form Ke Liye Umar"],
  ["birthday-me-kitne-din-bache", "Birthday Me Kitne Din Bache"],
  ["umar-calculator-hindi-me", "Umar Calculator Hindi Me"],
  ["how-old-am-i", "How Old Am I"],
  ["age-in-days-calculator", "Age in Days Calculator"],
  ["days-until-my-birthday", "Days Until My Birthday"],
  ["dob-age-calculator", "DOB Age Calculator"],
  ["age-on-a-specific-date", "Age on a Specific Date"],
];

export function ageMetadata(d: AgePageData): Metadata {
  const url = `https://thenexoratools.com/${d.slug}`;
  return {
    title: d.title, description: d.description, keywords: d.keywords,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { type: "website", url, title: d.title, description: d.description, siteName: "NEXORA" },
    twitter: { card: "summary_large_image", title: d.title, description: d.description },
  };
}

export default function AgePage({ data }: { data: AgePageData }) {
  const url = `https://thenexoratools.com/${data.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: data.heading, url, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", description: data.description, offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, publisher: { "@type": "Organization", name: "NEXORA", url: "https://thenexoratools.com" } },
      { "@type": "FAQPage", mainEntity: data.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
    ],
  };
  const card = { marginTop: "11px", padding: "18px", background: "#fff", border: "1px solid #eee9ee", borderRadius: "17px" } as const;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <AgeCalculator heading={data.heading} subheading={data.subheading} badge={data.badge} showSeo={false} />
      <section style={{ width: "min(calc(100% - 28px),980px)", margin: "0 auto", paddingBottom: "40px", fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif', color: "#18151a" }}>
        <div style={card}>
          <div style={{ color: "#e94f87", fontSize: "7.8px", fontWeight: 950, letterSpacing: "1px", marginBottom: "4px" }}>AGE CALCULATOR GUIDE</div>
          <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 950 }}>{data.contentTitle}</h2>
          {data.content.map((p, i) => (<p key={i} style={{ color: "#6e676f", fontSize: "10px", lineHeight: 1.7, margin: "8px 0 0" }}>{p}</p>))}
        </div>
        <div style={card}>
          <div style={{ color: "#e94f87", fontSize: "7.8px", fontWeight: 950, letterSpacing: "1px", marginBottom: "4px" }}>FREQUENTLY ASKED QUESTIONS</div>
          <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 950 }}>FAQ</h2>
          {data.faqs.map((f) => (
            <details key={f.question} style={{ padding: "11px 0", borderBottom: "1px solid #f0ebf0" }}>
              <summary style={{ cursor: "pointer", fontSize: "10px", fontWeight: 850 }}>{f.question}</summary>
              <p style={{ color: "#756e76", fontSize: "9.2px", lineHeight: 1.6, margin: "6px 0 0" }}>{f.answer}</p>
            </details>
          ))}
        </div>
        <div style={{ ...card, border: "1px solid #f3dce6", background: "linear-gradient(135deg,#fff3f7,#fff)" }}>
          <div style={{ color: "#e94f87", fontSize: "7.8px", fontWeight: 950, letterSpacing: "1px", marginBottom: "4px" }}>MORE AGE TOOLS</div>
          <h2 style={{ margin: 0, fontSize: "16px", fontWeight: 950 }}>Explore More Age Calculators</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "10px" }}>
            {ALL_PAGES.filter(([slug]) => slug !== data.slug).map(([slug, name]) => (
              <a key={slug} href={`/${slug}`} style={{ textDecoration: "none", padding: "7px 9px", borderRadius: "999px", background: "#fff", border: "1px solid #efdfe7", color: "#c63d70", fontSize: "8.5px", fontWeight: 850 }}>{name} →</a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
