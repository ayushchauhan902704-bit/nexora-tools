import type { Metadata } from "next";
import SalaryCounterClient from "./SalaryCounterClient";

export type SalaryPageData = {
  slug: string; title: string; description: string; keywords: string[];
  heading: string; subheading: string; badge: string;
  contentTitle: string; content: string[];
  faqs: { question: string; answer: string }[];
};

export function salaryMetadata(d: SalaryPageData): Metadata {
  const url = `https://thenexoratools.com/${d.slug}`;
  return {
    title: d.title, description: d.description, keywords: d.keywords,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { type: "website", url, title: d.title, description: d.description, siteName: "NEXORA" },
    twitter: { card: "summary_large_image", title: d.title, description: d.description },
  };
}

export default function SalaryPage({ data }: { data: SalaryPageData }) {
  const url = `https://thenexoratools.com/${data.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: data.heading, url, applicationCategory: "FinanceApplication", operatingSystem: "Any", description: data.description, offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, publisher: { "@type": "Organization", name: "NEXORA", url: "https://thenexoratools.com" } },
      { "@type": "FAQPage", mainEntity: data.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
    ],
  };
  const card = { marginTop: "12px", padding: "18px", border: "1px solid #e6eaf0", borderRadius: "18px", background: "#ffffff" } as const;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SalaryCounterClient heading={data.heading} subheading={data.subheading} badge={data.badge} />
      <section style={{ maxWidth: "900px", margin: "0 auto", padding: "0 14px 50px", fontFamily: "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif", color: "#101828" }}>
        <div style={{ ...card, marginTop: "28px" }}>
          <h2 style={{ margin: "0 0 9px", fontSize: "18px", lineHeight: 1.3, fontWeight: 900 }}>{data.contentTitle}</h2>
          {data.content.map((p, i) => (<p key={i} style={{ margin: i === 0 ? 0 : "10px 0 0", fontSize: "12px", lineHeight: 1.7, color: "#667085" }}>{p}</p>))}
        </div>
        <div style={card}>
          <h2 style={{ margin: "0 0 12px", fontSize: "17px", fontWeight: 900 }}>Frequently Asked Questions</h2>
          <div style={{ display: "grid", gap: "12px" }}>
            {data.faqs.map((f) => (
              <details key={f.question} style={{ border: "1px solid #e7eaf0", borderRadius: "12px", padding: "11px 12px", background: "#fafbfc" }}>
                <summary style={{ cursor: "pointer", fontSize: "11px", lineHeight: 1.5, fontWeight: 850 }}>{f.question}</summary>
                <p style={{ margin: "9px 0 1px", fontSize: "10px", lineHeight: 1.7, color: "#667085" }}>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
