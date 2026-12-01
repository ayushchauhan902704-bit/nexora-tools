import type { Metadata } from "next";
import LoanEMIHinglishClient from "./LoanEMIHinglishClient";

const SITE_URL = "https://thenexoratools.com";
const ENGLISH_URL = `${SITE_URL}/loan-emi-calculator`;
const PAGE_URL = `${SITE_URL}/loan-emi-calculator/Hinglish`;
const SITE_NAME = "Thenexora Tools";

const faqItems = [
  {
    question: "EMI kya hoti hai?",
    answer:
      "EMI ka full form Equated Monthly Instalment hai. Ye loan ko selected repayment period mein pay karne ke liye regular monthly payment hoti hai, jisme principal aur interest dono include ho sakte hain.",
  },
  {
    question: "EMI kaise calculate hoti hai?",
    answer:
      "EMI standard reducing-balance formula se calculate hoti hai. Isme principal loan amount, monthly interest rate aur total monthly payments ka use hota hai.",
  },
  {
    question: "Loan EMI Calculator kya hota hai?",
    answer:
      "Loan EMI Calculator ek online tool hai jo loan amount, annual interest rate aur repayment tenure ke basis par estimated monthly EMI calculate karta hai. Ye total interest aur total repayment bhi show kar sakta hai.",
  },
  {
    question:
      "Kya main is calculator ko home loan, car loan aur personal loan ke liye use kar sakta hoon?",
    answer:
      "Haan. Loan amount, interest rate aur repayment period available hone par calculator ko home loan, car loan, personal loan aur similar reducing-balance loans ke estimate ke liye use kiya ja sakta hai.",
  },
  {
    question: "Kya different currencies mein EMI calculate kar sakte hain?",
    answer:
      "Haan. Calculator INR, USD, EUR, GBP, CAD, AUD aur JPY currencies mein calculated amounts display kar sakta hai.",
  },
  {
    question: "0% interest rate par EMI kaise calculate hogi?",
    answer:
      "0% interest par principal amount selected number of monthly payments mein equally divide hota hai, kyunki interest component zero hota hai.",
  },
  {
    question:
      "Kya monthly EMI se maximum loan amount calculate kar sakte hain?",
    answer:
      "Haan. EMI Calculator mode mein affordable monthly EMI, annual interest rate aur repayment tenure enter karein. Calculator in assumptions ke basis par estimated maximum loan amount calculate karta hai.",
  },
  {
    question: "Kya longer loan tenure se EMI kam hoti hai?",
    answer:
      "Generally haan. Longer repayment tenure monthly EMI ko kam kar sakta hai, lekin total interest badh sakta hai kyunki loan longer period tak outstanding rehta hai.",
  },
  {
    question:
      "EMI, total interest aur total payment mein kya difference hai?",
    answer:
      "EMI monthly payment hoti hai. Total interest complete repayment period mein paid interest ka sum hota hai. Total payment principal aur total interest ka combined amount hota hai, calculator ki assumptions ke according.",
  },
  {
    question: "Kya total loan interest calculate kar sakte hain?",
    answer:
      "Haan. Loan amount, interest rate aur tenure enter karne ke baad calculator estimated total interest ko total repayment se separately show karta hai.",
  },
  {
    question: "Kya loan tenure months mein enter kar sakte hain?",
    answer:
      "Haan. Repayment tenure years ya months dono mein enter ki ja sakti hai. Calculator selected tenure ko required monthly payments mein convert karta hai.",
  },
  {
    question: "Kya loan prepayment savings estimate kar sakte hain?",
    answer:
      "Haan. Loan Calculator mode mein extra monthly payment enter karke possible interest savings aur repayment time mein possible reduction ka estimate dekha ja sakta hai.",
  },
  {
    question: "Loan amortization schedule kya hota hai?",
    answer:
      "Amortization schedule month-by-month payment breakdown dikhata hai. Isme payment, principal, interest aur remaining balance show kiya ja sakta hai. Calculator first 120 months ka schedule display kar sakta hai.",
  },
  {
    question: "Kya calculator ka result lender ke final result ki guarantee hai?",
    answer:
      "Nahi. Ye mathematical estimates hain. Actual lender calculation processing fees, taxes, insurance, rate changes, rounding, prepayment rules aur lender-specific terms ki wajah se different ho sakti hai.",
  },
  {
    question: "Kya main is calculator ko phone par use kar sakta hoon?",
    answer:
      "Haan. Calculator modern web browsers mein phones, tablets aur desktop devices par use karne ke liye designed hai.",
  },
  {
    question: "Kya calculator use karne ke liye account banana zaroori hai?",
    answer:
      "Nahi. Displayed calculations perform karne ke liye account ya phone number ki requirement nahi hai.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title:
    "Loan EMI Calculator – Apni Monthly EMI, Interest & Total Payment Calculate Karein",

  description:
    "Free Loan EMI Calculator se apni monthly EMI, total interest aur total payment calculate karein. Home, car aur personal loan ke liye EMI aur maximum loan amount estimate karein.",

  keywords: [
    "loan emi calculator",
    "emi calculator",
    "emi calculator online",
    "monthly emi calculator",
    "loan calculator",
    "loan ki emi kaise calculate karein",
    "loan emi calculate karein",
    "monthly loan payment calculator",
    "loan interest calculator",
    "loan repayment calculator",
    "home loan emi calculator",
    "home loan calculator",
    "car loan emi calculator",
    "car loan calculator",
    "personal loan emi calculator",
    "personal loan calculator",
    "maximum loan calculator",
    "maximum loan amount calculator",
    "emi se loan amount calculate",
    "maximum loan amount",
    "emi payment calculator",
    "emi interest calculator",
    "total interest calculator",
    "loan tenure calculator",
    "loan amortization calculator",
    "amortization schedule calculator",
    "prepayment savings calculator",
    "loan prepayment calculator",
    "calculate emi",
    "calculate loan emi",
    "calculate monthly emi",
    "calculate loan interest",
  ],

  alternates: {
    canonical: PAGE_URL,
    languages: {
      en: ENGLISH_URL,
      "hi-Latn": PAGE_URL,
      "x-default": ENGLISH_URL,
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
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    url: PAGE_URL,
    title:
      "Loan EMI Calculator – Apni Monthly EMI, Interest & Total Payment Calculate Karein",
    description:
      "Monthly EMI, total interest aur total repayment calculate karein. Home, car aur personal loan ke liye EMI aur maximum loan amount estimate karein.",
    siteName: SITE_NAME,
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/og/loan-emi-calculator.png`,
        width: 1200,
        height: 630,
        alt: "Loan EMI Calculator - Thenexora Tools",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Loan EMI Calculator – Monthly EMI & Interest Calculate Karein",
    description:
      "Free Loan EMI Calculator se monthly EMI, total interest, total payment aur maximum loan amount estimate karein.",
    images: [
      `${SITE_URL}/og/loan-emi-calculator.png`,
    ],
  },

  category: "Finance",
};

const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Loan EMI Calculator – Hinglish",
  url: PAGE_URL,
  description:
    "Free online Hinglish Loan EMI Calculator se monthly EMI, total interest, total repayment aur estimated maximum loan amount calculate karein.",
  applicationCategory: "FinanceApplication",
  applicationSubCategory: "Loan Calculator",
  operatingSystem: "Any",
  browserRequirements:
    "Requires a modern web browser with JavaScript enabled.",
  isAccessibleForFree: true,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Monthly EMI calculation",
    "Total interest calculation",
    "Total repayment calculation",
    "Maximum loan amount calculation",
    "Loan amortization schedule",
    "Monthly prepayment savings estimate",
    "Multiple currency display",
    "Years or months loan tenure",
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: SITE_NAME,
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Loan EMI Calculator",
      item: ENGLISH_URL,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Hinglish",
      item: PAGE_URL,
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

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Loan EMI Calculate Kaise Karein",
  description:
    "Loan amount, interest rate aur repayment tenure use karke monthly EMI, total interest aur total repayment calculate karein.",
  totalTime: "PT1M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Loan amount enter karein",
      text:
        "Loan Calculator mein jitna amount borrow karna hai, woh enter karein.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Interest rate enter karein",
      text:
        "Loan ka annual interest rate enter karein.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Loan tenure select karein",
      text:
        "Repayment period enter karein aur years ya months select karein.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "EMI aur repayment details dekhein",
      text:
        "Estimated monthly EMI, total interest, total payment aur optional amortization schedule review karein.",
    },
  ],
};

const financePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name:
    "Loan EMI Calculator – Hinglish",
  url: PAGE_URL,
  description:
    "Hinglish Loan EMI Calculator se monthly EMI, loan interest, total repayment aur maximum loan amount estimate karein.",
  inLanguage: "hi-Latn",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
  about: [
    {
      "@type": "Thing",
      name: "Loan EMI",
    },
    {
      "@type": "Thing",
      name: "Loan repayment",
    },
    {
      "@type": "Thing",
      name: "Loan interest",
    },
  ],
};

export default function Page() {
  return (
    <>
      <LoanEMIHinglishClient />

      {/* SEO CONTENT */}

      <section
        style={{
          maxWidth: 900,
          width:
            "min(900px, calc(100% - 22px))",
          margin: "0 auto",
          padding: "0 0 40px",
          color: "#151827",
          fontFamily:
            "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e6e9ef",
            borderRadius: 18,
            padding: "18px 15px",
            boxShadow:
              "0 6px 28px rgba(16,24,40,.035)",
          }}
        >
          <h2
            style={{
              fontSize: 20,
              lineHeight: 1.25,
              letterSpacing: "-.5px",
              margin: "0 0 8px",
              fontWeight: 950,
            }}
          >
            Loan EMI Calculator Online
          </h2>

          <p
            style={{
              margin: 0,
              color: "#667085",
              fontSize: 12,
              lineHeight: 1.75,
            }}
          >
            Is free Loan EMI Calculator se apni
            monthly EMI, total interest aur total
            payment calculate karein. Loan amount,
            annual interest rate aur repayment
            tenure enter karke EMI instantly
            estimate karein. Aap home loan, car
            loan aur personal loan ke liye bhi
            estimated EMI calculate kar sakte hain.
            Agar monthly EMI already pata hai, to
            maximum loan amount bhi estimate kiya
            ja sakta hai.
          </p>

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            Loan EMI Calculator Kya Hai?
          </h2>

          <p
            style={{
              margin: 0,
              color: "#667085",
              fontSize: 11,
              lineHeight: 1.75,
            }}
          >
            Loan EMI Calculator ek online tool hai
            jo loan ke monthly payment ko estimate
            karta hai. Loan amount, annual interest
            rate aur repayment tenure ke basis par
            monthly EMI calculate hoti hai. Calculator
            total interest aur total repayment bhi
            show karta hai, jisse different loan
            amounts aur tenures ko compare karna
            easier ho sakta hai.
          </p>

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            Home Loan EMI Calculator
          </h2>

          <p
            style={{
              margin: 0,
              color: "#667085",
              fontSize: 11,
              lineHeight: 1.75,
            }}
          >
            Home loan ke liye expected loan amount,
            annual interest rate aur repayment
            tenure enter karke monthly home loan EMI
            ka estimate nikala ja sakta hai. Different
            tenures compare karke monthly EMI aur
            total interest mein possible difference
            samjha ja sakta hai. Final EMI lender ke
            actual loan terms par depend karegi.
          </p>

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            Car Loan EMI Calculator
          </h2>

          <p
            style={{
              margin: 0,
              color: "#667085",
              fontSize: 11,
              lineHeight: 1.75,
            }}
          >
            Car ya vehicle loan ke liye loan amount,
            annual interest rate aur repayment period
            enter karein. Calculator estimated monthly
            car loan EMI, total interest aur total
            payment show karta hai. Isse different
            loan amounts aur repayment periods compare
            karne mein help mil sakti hai.
          </p>

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            Personal Loan EMI Calculator
          </h2>

          <p
            style={{
              margin: 0,
              color: "#667085",
              fontSize: 11,
              lineHeight: 1.75,
            }}
          >
            Personal loan ke liye amount, annual
            interest rate aur expected tenure enter
            karke estimated monthly personal loan EMI
            calculate karein. Saath mein total interest
            aur total repayment bhi dekha ja sakta hai.
          </p>

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            EMI Kaise Calculate Karein?
          </h2>

          <p
            style={{
              margin: 0,
              color: "#667085",
              fontSize: 11,
              lineHeight: 1.75,
            }}
          >
            Standard reducing-balance EMI formula
            mein principal loan amount, monthly
            interest rate aur total monthly payments
            ka use hota hai. Ye calculator in values
            ke basis par estimated EMI calculate
            karta hai.
          </p>

          <div
            style={{
              marginTop: 10,
              padding: 12,
              borderRadius: 11,
              background: "#f8fafc",
              border:
                "1px solid #eaecf0",
              overflowX: "auto",
            }}
          >
            <div
              style={{
                fontSize: 9,
                fontWeight: 900,
                color: "#475467",
                marginBottom: 4,
              }}
            >
              STANDARD EMI FORMULA
            </div>

            <div
              style={{
                fontSize: 12,
                fontWeight: 850,
                color: "#151827",
                whiteSpace: "nowrap",
              }}
            >
              EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)
            </div>

            <div
              style={{
                marginTop: 5,
                fontSize: 9,
                color: "#98a2b3",
                lineHeight: 1.6,
              }}
            >
              P = principal loan amount • r =
              monthly interest rate • n = monthly
              payments ki total number
            </div>
          </div>

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            EMI, Interest Aur Total Payment Mein Difference
          </h2>

          <p
            style={{
              margin: 0,
              color: "#667085",
              fontSize: 11,
              lineHeight: 1.75,
            }}
          >
            EMI woh monthly amount hai jo loan ke
            against pay kiya jata hai. Interest loan
            lene ki cost hoti hai jo outstanding
            balance par calculate hoti hai. Complete
            repayment period mein total payment
            principal aur total interest ka combined
            amount hota hai, calculator ki assumptions
            ke according.
          </p>

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            Loan Tenure Ka EMI Par Kya Effect Hota Hai?
          </h2>

          <p
            style={{
              margin: 0,
              color: "#667085",
              fontSize: 11,
              lineHeight: 1.75,
            }}
          >
            Loan tenure repayment ka total time hota
            hai. Generally longer tenure monthly EMI ko
            kam kar sakta hai, lekin total interest
            badh sakta hai kyunki loan longer period
            tak outstanding rehta hai. Shorter tenure
            mein monthly EMI higher ho sakti hai, lekin
            total interest lower ho sakta hai, same
            principal aur rate ki assumptions par.
          </p>

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            EMI Se Maximum Loan Amount Kaise Calculate Karein?
          </h2>

          <p
            style={{
              margin: 0,
              color: "#667085",
              fontSize: 11,
              lineHeight: 1.75,
            }}
          >
            Agar aapko pata hai ki aap har month
            maximum kitni EMI pay kar sakte hain, to
            EMI Calculator mode use karein. Monthly
            EMI, annual interest rate aur repayment
            tenure enter karein. Calculator reverse
            EMI calculation ke through estimated
            maximum loan amount calculate karta hai.
          </p>

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            Loan Amortization Schedule Kya Hai?
          </h2>

          <p
            style={{
              margin: 0,
              color: "#667085",
              fontSize: 11,
              lineHeight: 1.75,
            }}
          >
            Amortization schedule month-by-month loan
            payment ka breakdown dikhata hai. Isme
            payment, principal, interest aur remaining
            balance show hota hai. Isse loan repayment
            ke different stages ko samajhna easier ho
            sakta hai.
          </p>

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            Loan Prepayment Se Interest Kaise Bach Sakta Hai?
          </h2>

          <p
            style={{
              margin: 0,
              color: "#667085",
              fontSize: 11,
              lineHeight: 1.75,
            }}
          >
            Loan principal par extra payment karne se
            outstanding balance faster reduce ho sakta
            hai. Is calculator mein additional monthly
            payment enter karke possible interest savings
            aur repayment time mein possible reduction
            ka estimate dekha ja sakta hai. Actual
            prepayment rules aur charges lender ke
            according different ho sakte hain.
          </p>

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            Kya Loan EMI Calculator Accurate Hai?
          </h2>

          <p
            style={{
              margin: 0,
              color: "#667085",
              fontSize: 11,
              lineHeight: 1.75,
            }}
          >
            Calculator standard reducing-balance
            mathematical formula ke basis par result
            calculate karta hai. Actual lender EMI
            different ho sakti hai kyunki processing
            fees, taxes, insurance, rate changes,
            rounding, prepayment conditions aur
            lender-specific loan terms result ko affect
            kar sakte hain. Isliye result ko planning
            estimate samjhein, final lender quotation
            nahi.
          </p>

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            Frequently Asked Questions
          </h2>

          {faqItems.map((item) => (
            <details
              key={item.question}
              style={{
                marginTop: 7,
                padding: "10px 11px",
                borderRadius: 10,
                background: "#fafbfc",
                border:
                  "1px solid #e7eaf0",
              }}
            >
              <summary
                style={{
                  cursor: "pointer",
                  fontSize: 10,
                  fontWeight: 900,
                  color: "#151827",
                }}
              >
                {item.question}
              </summary>

              <p
                style={{
                  margin: "6px 0 0",
                  color: "#667085",
                  fontSize: 9,
                  lineHeight: 1.7,
                }}
              >
                {item.answer}
              </p>
            </details>
          ))}

          <h2
            style={{
              fontSize: 17,
              margin: "22px 0 7px",
              fontWeight: 950,
            }}
          >
            Related Calculators
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 7,
              marginTop: 8,
            }}
          >
            {[
              {
                href: "/percentage-calculator",
                label: "Percentage Calculator",
              },
              {
                href: "/discount-calculator",
                label: "Discount Calculator",
              },
              {
                href: "/tip-calculator",
                label: "Tip Calculator",
              },
              {
                href: "/age-calculator",
                label: "Age Calculator",
              },
              {
                href: "/bmi-calculator",
                label: "BMI Calculator",
              },
              {
                href: "/loan-emi-calculator",
                label: "English Loan EMI Calculator →",
              },
              {
                href: "/",
                label: "All Tools →",
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: 31,
                  padding: "0 10px",
                  borderRadius: 8,
                  background: "#f5f3ff",
                  border:
                    "1px solid #e8e4ff",
                  color: "#5c4bdd",
                  textDecoration: "none",
                  fontSize: 8,
                  fontWeight: 850,
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div
            style={{
              marginTop: 18,
              paddingTop: 12,
              borderTop:
                "1px solid #eaecf0",
              color: "#98a2b3",
              fontSize: 8,
              lineHeight: 1.7,
            }}
          >
            <strong>Important:</strong>{" "}
            Ye calculator mathematical estimates
            provide karta hai. Ye loan offer, financial
            advice ya approval guarantee nahi hai.
            Final interest rate, fees, repayment
            schedule aur loan terms ke liye relevant
            lender ki information verify karein.
          </div>
        </div>
      </section>

      {/* STRUCTURED DATA */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webApplicationSchema
          ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema
          ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            faqSchema
          ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            howToSchema
          ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            financePageSchema
          ),
        }}
      />
    </>
  );
}
