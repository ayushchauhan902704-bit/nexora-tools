import type { Metadata } from "next";
import LoanEMIClient from "./LoanEMIClient";

const SITE_URL = "https://thenexoratools.com";
const PAGE_URL = `${SITE_URL}/loan-emi-calculator`;
const HINGLISH_URL = `${SITE_URL}/loan-emi-calculator/hinglish`;
const SITE_NAME = "Thenexora Tools";

const faqItems = [
  {
    question: "What is an EMI?",
    answer:
      "EMI stands for Equated Monthly Instalment. It is the fixed or calculated periodic payment made toward a loan over a selected repayment period. An EMI generally includes both principal and interest.",
  },
  {
    question: "How is EMI calculated?",
    answer:
      "EMI is calculated using the standard reducing-balance formula based on the loan principal, monthly interest rate and number of monthly payments. The formula is EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1).",
  },
  {
    question: "What is a loan EMI calculator?",
    answer:
      "A loan EMI calculator is an online tool that estimates the monthly payment for a loan using the loan amount, annual interest rate and repayment tenure. It can also show total interest and total repayment.",
  },
  {
    question:
      "Can I use this calculator for home loans, car loans and personal loans?",
    answer:
      "Yes. The calculator can be used for home loans, car loans, personal loans and other standard reducing-balance loans when you know the loan amount, interest rate and repayment period.",
  },
  {
    question: "Can I calculate EMI for different currencies?",
    answer:
      "Yes. The calculator supports INR, USD, EUR, GBP, CAD, AUD and JPY for displaying the calculated amounts.",
  },
  {
    question: "What happens when the interest rate is 0%?",
    answer:
      "At 0% interest, the principal amount is divided equally across the selected number of monthly payments because there is no interest component.",
  },
  {
    question: "Can I calculate the maximum loan amount from my EMI?",
    answer:
      "Yes. Switch to EMI Calculator mode, enter the monthly EMI you can afford, annual interest rate and repayment tenure. The calculator then estimates the maximum loan amount that fits those assumptions.",
  },
  {
    question: "Does a longer loan tenure reduce EMI?",
    answer:
      "Usually, yes. Increasing the repayment tenure generally reduces the monthly EMI, but it can increase the total interest paid because the loan remains outstanding for a longer period.",
  },
  {
    question: "What is the difference between EMI and total interest?",
    answer:
      "EMI is the periodic payment made toward the loan. Total interest is the cumulative interest paid over the repayment period. Total repayment is the principal plus the total interest under the calculator's assumptions.",
  },
  {
    question: "Can I calculate total loan interest?",
    answer:
      "Yes. After entering the loan amount, interest rate and tenure, the calculator shows the estimated total interest separately from the total repayment.",
  },
  {
    question: "Can I calculate loan repayment in months?",
    answer:
      "Yes. You can enter the repayment tenure in either years or months. The calculator converts the selected tenure into the required number of monthly payments.",
  },
  {
    question: "Can I estimate loan prepayment savings?",
    answer:
      "Yes. Loan Calculator mode includes an optional monthly prepayment estimate. Enter an additional monthly amount to estimate potential interest savings and how many months earlier the loan could be completed.",
  },
  {
    question: "What is an amortization schedule?",
    answer:
      "An amortization schedule shows how each monthly payment can be divided between principal and interest and how the outstanding balance decreases over time. This calculator can display the first 120 months of the schedule.",
  },
  {
    question: "Are the calculator results guaranteed by a lender?",
    answer:
      "No. The results are mathematical estimates for planning purposes. Actual lender calculations can differ because of processing fees, taxes, insurance, rate changes, rounding, prepayment rules and lender-specific loan terms.",
  },
  {
    question: "Can I use this calculator on my phone?",
    answer:
      "Yes. The calculator is designed to work in modern web browsers on phones, tablets and desktop devices.",
  },
  {
    question: "Do I need an account to use the calculator?",
    answer:
      "No. The calculator does not require an account or phone number to perform the displayed calculations.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Loan EMI Calculator – Calculate Monthly EMI, Interest & Total Payment",
  description:
    "Free Loan EMI Calculator to calculate monthly EMI, total interest and total payment. Calculate home, car and personal loan payments or estimate the maximum loan from an affordable EMI.",
  keywords: [
    "loan calculator",
    "loan emi calculator",
    "emi calculator",
    "emi calculator online",
    "monthly emi calculator",
    "loan payment calculator",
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
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title:
      "Loan EMI Calculator – Calculate Monthly EMI, Interest & Total Payment",
    description:
      "Calculate your monthly EMI, total interest and total loan payment. Also estimate the maximum loan amount from an affordable EMI.",
    siteName: SITE_NAME,
    locale: "en_US",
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
    title: "Loan EMI Calculator – Monthly EMI & Interest",
    description:
      "Free online calculator for monthly EMI, total interest, total payment and maximum loan amount.",
    images: [`${SITE_URL}/og/loan-emi-calculator.png`],
  },
  category: "Finance",
};

const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Loan EMI Calculator",
  url: PAGE_URL,
  description:
    "Free online Loan EMI Calculator for calculating monthly EMI, total interest, total repayment and estimated maximum loan amount.",
  applicationCategory: "FinanceApplication",
  applicationSubCategory: "Loan Calculator",
  operatingSystem: "Any",
  browserRequirements: "Requires a modern web browser with JavaScript enabled.",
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
  name: "How to calculate loan EMI online",
  description:
    "Calculate monthly loan EMI, total interest and total repayment using the Loan EMI Calculator.",
  totalTime: "PT1M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Enter the loan amount",
      text: "Enter the amount you want to borrow in the Loan Calculator.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Enter the interest rate",
      text: "Enter the annual interest rate for the loan.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Select the loan tenure",
      text: "Enter the repayment period and choose whether the tenure is in years or months.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "View the EMI and repayment details",
      text: "Review the estimated monthly EMI, total interest, total payment and optional amortization schedule.",
    },
  ],
};

const financePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Loan EMI Calculator",
  url: PAGE_URL,
  description:
    "Online Loan EMI Calculator for calculating monthly EMI, loan interest, total repayment and maximum loan amount.",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
  about: [
    { "@type": "Thing", name: "Loan EMI" },
    { "@type": "Thing", name: "Loan repayment" },
    { "@type": "Thing", name: "Loan interest" },
  ],
};

export default function Page() {
  return (
    <>
      <LoanEMIClient />

      {/* HINGLISH VERSION LINK */}
      <section
        style={{
          maxWidth: 900,
          width: "min(900px, calc(100% - 22px))",
          margin: "0 auto",
          padding: "0 0 12px",
        }}
      >
        <a
          href="/loan-emi-calculator/hinglish"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: 34,
            padding: "0 12px",
            borderRadius: 9,
            background: "#f5f3ff",
            border: "1px solid #e8e4ff",
            color: "#5c4bdd",
            textDecoration: "none",
            fontSize: 9,
            fontWeight: 850,
          }}
        >
          🇮🇳 Loan EMI Calculator Hinglish Version →
        </a>
      </section>

      {/* SEO CONTENT */}
      <section
        style={{
          maxWidth: 900,
          width: "min(900px, calc(100% - 22px))",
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
            boxShadow: "0 6px 28px rgba(16,24,40,.035)",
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

          <p style={{ margin: 0, color: "#667085", fontSize: 12, lineHeight: 1.75 }}>
            Use this free Loan EMI Calculator to estimate your monthly loan payment, total interest and total
            repayment. Enter the loan amount, annual interest rate and repayment tenure to calculate EMI instantly.
            You can also use the reverse EMI calculator to estimate the maximum loan amount based on the
            monthly EMI you can afford.
          </p>

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
            What Does a Loan EMI Calculator Calculate?
          </h2>
          <p style={{ margin: 0, color: "#667085", fontSize: 11, lineHeight: 1.75 }}>
            A loan EMI calculator helps you understand the estimated cost of borrowing before you apply for a
            loan. Depending on the information you enter, it can calculate the monthly EMI, principal amount, total
            interest, total payment and repayment period. This makes it useful for comparing different loan amounts,
            interest rates and tenures.
          </p>

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
            Home Loan EMI Calculator
          </h2>
          <p style={{ margin: 0, color: "#667085", fontSize: 11, lineHeight: 1.75 }}>
            If you are planning a home loan, enter the expected loan amount, annual interest rate and repayment tenure
            to estimate your monthly home loan EMI. You can compare shorter and longer tenures to understand how
            the monthly payment and total interest may change. The result is a mathematical estimate and not a lender
            approval or quotation.
          </p>

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
            Car Loan EMI Calculator
          </h2>
          <p style={{ margin: 0, color: "#667085", fontSize: 11, lineHeight: 1.75 }}>
            For a car or vehicle loan, use the loan amount, annual interest rate and repayment period to estimate the
            monthly car loan EMI. The calculator also shows the estimated total interest and total repayment so you
            can understand the overall cost of the loan.
          </p>

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
            Personal Loan EMI Calculator
          </h2>
          <p style={{ margin: 0, color: "#667085", fontSize: 11, lineHeight: 1.75 }}>
            You can also use this tool for personal loan calculations. Enter the amount you are considering
            borrowing, the annual interest rate and the expected tenure to estimate your monthly personal loan EMI and
            total interest.
          </p>

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
            How to Calculate EMI
          </h2>
          <p style={{ margin: 0, color: "#667085", fontSize: 11, lineHeight: 1.75 }}>
            The standard reducing-balance EMI formula uses three main values: the principal loan amount, the monthly
            interest rate and the total number of monthly payments.
          </p>

          <div
            style={{
              marginTop: 10,
              padding: 12,
              borderRadius: 11,
              background: "#f8fafc",
              border: "1px solid #eaecf0",
              overflowX: "auto",
            }}
          >
            <div style={{ fontSize: 9, fontWeight: 900, color: "#475467", marginBottom: 4 }}>
              STANDARD EMI FORMULA
            </div>
            <div style={{ fontSize: 12, fontWeight: 850, color: "#151827", whiteSpace: "nowrap" }}>
              EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)
            </div>
            <div style={{ marginTop: 5, fontSize: 9, color: "#98a2b3", lineHeight: 1.6 }}>
              P = principal loan amount • r = monthly interest rate • n = number of monthly payments
            </div>
          </div>

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
            What Is the Difference Between EMI, Interest and Total Payment?
          </h2>
          <p style={{ margin: 0, color: "#667085", fontSize: 11, lineHeight: 1.75 }}>
            Your EMI is the amount paid each month. The interest component is the cost charged on the outstanding loan
            balance. Over the complete repayment period, the total payment is the principal amount plus the total interest
            under the assumptions used by the calculator.
          </p>

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
            How Loan Tenure Affects Your EMI
          </h2>
          <p style={{ margin: 0, color: "#667085", fontSize: 11, lineHeight: 1.75 }}>
            Loan tenure is the length of time over which you repay the loan. A longer tenure generally results in a lower
            monthly EMI, while a shorter tenure generally results in a higher monthly EMI. However, extending the tenure
            can increase the total interest paid because interest accrues over more monthly payments.
          </p>

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
            Calculate Maximum Loan Amount From Your EMI
          </h2>
          <p style={{ margin: 0, color: "#667085", fontSize: 11, lineHeight: 1.75 }}>
            If you already know the monthly EMI you can afford, switch to the EMI Calculator mode. Enter your
            affordable monthly EMI, annual interest rate and repayment tenure. The calculator works backward from
            those values to estimate the maximum loan amount that fits the mathematical assumptions.
          </p>

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
            Loan Amortization Schedule
          </h2>
          <p style={{ margin: 0, color: "#667085", fontSize: 11, lineHeight: 1.75 }}>
            The amortization schedule shows how the loan balance can change month by month. Each row displays the
            payment, principal portion, interest portion and remaining balance. This can help you understand how
            payments are distributed throughout the repayment period.
          </p>

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
            Loan Prepayment and Interest Savings
          </h2>
          <p style={{ margin: 0, color: "#667085", fontSize: 11, lineHeight: 1.75 }}>
            Making additional payments toward the principal can potentially reduce the outstanding balance faster.
            In Loan Calculator mode, you can enter an additional monthly payment to estimate possible interest savings
            and the reduction in repayment time. Actual lender prepayment rules, charges and savings can vary.
          </p>

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
            Is This Loan EMI Calculator Accurate?
          </h2>
          <p style={{ margin: 0, color: "#667085", fontSize: 11, lineHeight: 1.75 }}>
            The calculator uses the standard reducing-balance mathematical formula and calculates results from the
            values you enter. Actual loan payments can differ from the estimate because lenders may apply processing fees,
            taxes, insurance, changing interest rates, rounding, prepayment conditions or other loan-specific charges.
          </p>

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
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
                border: "1px solid #e7eaf0",
              }}
            >
              <summary style={{ cursor: "pointer", fontSize: 10, fontWeight: 900, color: "#151827" }}>
                {item.question}
              </summary>
              <p style={{ margin: "6px 0 0", color: "#667085", fontSize: 9, lineHeight: 1.7 }}>
                {item.answer}
              </p>
            </details>
          ))}

          <h2 style={{ fontSize: 17, margin: "22px 0 7px", fontWeight: 950 }}>
            Related Calculators
          </h2>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 8 }}>
            {[
              { href: "/percentage-calculator", label: "Percentage Calculator" },
              { href: "/discount-calculator", label: "Discount Calculator" },
              { href: "/tip-calculator", label: "Tip Calculator" },
              { href: "/age-calculator", label: "Age Calculator" },
              { href: "/bmi-calculator", label: "BMI Calculator" },
              { href: "/", label: "All Tools →" },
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
                  border: "1px solid #e8e4ff",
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
              borderTop: "1px solid #eaecf0",
              color: "#98a2b3",
              fontSize: 8,
              lineHeight: 1.7,
            }}
          >
            <strong>Important:</strong> This calculator provides mathematical estimates for informational and planning
            purposes. It is not a loan offer, financial advice or a guarantee of approval. Always verify the final loan
            terms, fees, interest rate and repayment schedule with the relevant lender.
          </div>
        </div>
      </section>

      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webApplicationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howToSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(financePageSchema),
        }}
      />
    </>
  );
}
