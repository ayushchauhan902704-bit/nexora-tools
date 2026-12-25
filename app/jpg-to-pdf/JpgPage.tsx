import type { Metadata } from "next";
import JpgToPdf from "./JpgToPdf";

export type JpgPageData = {
  slug: string; title: string; description: string; keywords: string[];
  heading: string; subheading: string;
  contentTitle: string; content: string[];
  faqs: { question: string; answer: string }[];
};

export function jpgMetadata(d: JpgPageData): Metadata {
  const url = `https://thenexoratools.com/${d.slug}`;
  return {
    title: d.title, description: d.description, keywords: d.keywords,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { type: "website", url, title: d.title, description: d.description, siteName: "NEXORA" },
    twitter: { card: "summary_large_image", title: d.title, description: d.description },
  };
}

export default function JpgPage({ data }: { data: JpgPageData }) {
  const url = `https://thenexoratools.com/${data.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: data.heading, url, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", description: data.description, offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, publisher: { "@type": "Organization", name: "NEXORA", url: "https://thenexoratools.com" } },
      { "@type": "FAQPage", mainEntity: data.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
    ],
  };
  const card = { marginTop: "12px", padding: "18px", border: "1px solid #e8e6ed", borderRadius: "18px", background: "#ffffff" } as const;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <style>{`.jpg-tool-wrap h1{display:none!important}.jpg-tool-wrap section:nth-of-type(n+2){display:none!important}`}</style>
      <div style={{ background: "#faf9fc", padding: "22px 14px 0", fontFamily: "Inter,system-ui,sans-serif", textAlign: "center" }}>
        <h1 style={{ margin: 0, fontSize: "clamp(24px,6vw,36px)", fontWeight: 950, letterSpacing: "-1px", color: "#18151f" }}>{data.heading}</h1>
        <p style={{ margin: "8px auto 0", maxWidth: "620px", fontSize: "12.5px", lineHeight: 1.6, color: "#706b77" }}>{data.subheading}</p>
      </div>
      <div className="jpg-tool-wrap"><JpgToPdf /></div>
      <section style={{ maxWidth: "760px", margin: "0 auto", padding: "0 14px 50px", fontFamily: "Inter,system-ui,sans-serif", color: "#18151f" }}>
        <div style={card}>
          <h2 style={{ margin: "0 0 9px", fontSize: "17px", fontWeight: 950 }}>{data.contentTitle}</h2>
          {data.content.map((p, i) => (<p key={i} style={{ margin: i === 0 ? 0 : "10px 0 0", fontSize: "12px", lineHeight: 1.75, color: "#706b77" }}>{p}</p>))}
        </div>
        <div style={card}>
          <h2 style={{ margin: "0 0 12px", fontSize: "16px", fontWeight: 950 }}>Frequently Asked Questions</h2>
          <div style={{ display: "grid", gap: "10px" }}>
            {data.faqs.map((f) => (
              <details key={f.question} style={{ border: "1px solid #eeeaf1", borderRadius: "12px", padding: "11px 12px", background: "#faf9fc" }}>
                <summary style={{ cursor: "pointer", fontSize: "11.5px", fontWeight: 900 }}>{f.question}</summary>
                <p style={{ margin: "8px 0 1px", fontSize: "11px", lineHeight: 1.7, color: "#706b77" }}>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
