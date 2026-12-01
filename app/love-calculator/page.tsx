import type { Metadata } from "next";
import LoveCalculatorClient from "./LoveCalculatorClient";

const SITE_URL =
  "https://thenexoratools.com";

const PAGE_URL =
  `${SITE_URL}/love-calculator`;

const faqItems = [
  {
    question:
      "Is the Love Calculator free?",
    answer:
      "Yes. The Love Calculator is free to use and does not require an account.",
  },
  {
    question:
      "How does the Love Calculator work?",
    answer:
      "Enter two names, choose the type of relationship or connection, select the gender for each person, and calculate a fun percentage-based result. The calculation is intended for entertainment.",
  },
  {
    question:
      "Can I use the Love Calculator for my girlfriend?",
    answer:
      "Yes. Choose Girlfriend from the relationship options, enter both names, and calculate the fun love match percentage.",
  },
  {
    question:
      "Can I use the Love Calculator for my boyfriend?",
    answer:
      "Yes. Choose Boyfriend, enter both names, select the gender options, and calculate a fun relationship match.",
  },
  {
    question:
      "Can I calculate a love percentage for my crush?",
    answer:
      "Yes. Select Crush, enter your name and your crush's name, and calculate a fun crush love percentage.",
  },
  {
    question:
      "Can I calculate a love match with my ex?",
    answer:
      "Yes. Select Ex and enter the two names to generate a fun ex-connection percentage. The result is for entertainment only.",
  },
  {
    question:
      "Can I use this calculator for my husband or wife?",
    answer:
      "Yes. You can choose Husband or Wife and calculate a fun love and bond percentage between the two names.",
  },
  {
    question:
      "Can I use the Love Calculator for friends?",
    answer:
      "Yes. Choose Friend or Best Friend to calculate a fun friendship connection percentage between two names.",
  },
  {
    question:
      "Can I calculate love for my brother or sister?",
    answer:
      "Yes. Choose Brother or Sister and enter the two names. The calculator gives a fun family love and bond percentage rather than a scientific measurement.",
  },
  {
    question:
      "Can I calculate love for my mother or father?",
    answer:
      "Yes. Choose Mother or Father and enter the names to generate a fun family bond percentage.",
  },
  {
    question:
      "Does the calculator store my names?",
    answer:
      "The calculator does not require an account. The name-based calculation is performed in your browser and the tool does not require you to submit your names to use it.",
  },
  {
    question:
      "Is the Love Calculator scientifically accurate?",
    answer:
      "No. A name-based percentage cannot scientifically measure real-world love, family relationships, friendship, or compatibility. The result is designed for entertainment.",
  },
  {
    question:
      "Can I use the Love Calculator on my phone?",
    answer:
      "Yes. The Love Calculator is designed to work on modern smartphones, tablets, laptops, and desktop browsers.",
  },
  {
    question:
      "Can I calculate a match between names from different languages?",
    answer:
      "Yes. The calculator supports names written in many common writing systems and can generate a fun result from the entered names.",
  },
];

export const metadata: Metadata = {
  metadataBase:
    new URL(SITE_URL),

  title:
    "Love Calculator for Everyone – Name Love Match & Compatibility | thenexoratools",

  description:
    "Use the free Love Calculator for girlfriend, boyfriend, crush, ex, husband, wife, friends, brother, sister, mother, father and more. Enter two names and get a fun love match percentage.",

  keywords: [
    "love calculator",
    "love calculator by name",
    "love percentage calculator",
    "love match calculator",
    "love compatibility calculator",
    "name love calculator",
    "love calculator for girlfriend",
    "love calculator for boyfriend",
    "love calculator for crush",
    "love calculator for ex",
    "love calculator for husband",
    "love calculator for wife",
    "love calculator for friends",
    "love calculator for best friend",
    "love calculator for brother",
    "love calculator for sister",
    "love calculator for mother",
    "love calculator for father",
  ],

  alternates: {
    canonical:
      PAGE_URL,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview":
        "large",
      "max-snippet": -1,
      "max-video-preview":
        -1,
    },
  },

  openGraph: {
    type: "website",
    url: PAGE_URL,
    title:
      "Love Calculator for Everyone – Name Love Match & Compatibility",
    description:
      "Calculate a fun love, friendship, family or relationship match between two names with the free Love Calculator.",
    siteName:
      "thenexoratools",
    locale: "en_US",
  },

  twitter: {
    card:
      "summary_large_image",
    title:
      "Love Calculator for Everyone – Name Love Match",
    description:
      "Calculate a fun love, friendship, family or relationship match between two names.",
  },

  applicationName:
    "thenexoratools",

  category:
    "entertainment",

  creator:
    "thenexoratools",

  publisher:
    "thenexoratools",
};

export default function LoveCalculatorPage() {
  const webApplicationSchema =
    {
      "@context":
        "https://schema.org",
      "@type":
        "WebApplication",
      name:
        "Love Calculator for Everyone",
      url:
        PAGE_URL,
      description:
        "A free online Love Calculator that generates a fun percentage-based connection result for romantic relationships, friendships and family connections.",
      applicationCategory:
        "EntertainmentApplication",
      operatingSystem:
        "Any",
      browserRequirements:
        "Requires a modern web browser with JavaScript enabled.",
      isAccessibleForFree:
        true,
      inLanguage:
        "en",
      publisher: {
        "@type":
          "Organization",
        name:
          "thenexoratools",
        url:
          SITE_URL,
      },
    };

  const breadcrumbSchema =
    {
      "@context":
        "https://schema.org",
      "@type":
        "BreadcrumbList",
      itemListElement: [
        {
          "@type":
            "ListItem",
          position: 1,
          name:
            "Home",
          item:
            SITE_URL,
        },
        {
          "@type":
            "ListItem",
          position: 2,
          name:
            "Love Calculator",
          item:
            PAGE_URL,
        },
      ],
    };

  const faqSchema =
    {
      "@context":
        "https://schema.org",
      "@type":
        "FAQPage",
      mainEntity:
        faqItems.map(
          (item) => ({
            "@type":
              "Question",
            name:
              item.question,
            acceptedAnswer:
              {
                "@type":
                  "Answer",
                text:
                  item.answer,
              },
          })
        ),
    };

  return (
    <>
      <LoveCalculatorClient />

      <section
        aria-label="Love Calculator information"
        style={{
          width:
            "min(760px, calc(100% - 28px))",
          margin:
            "0 auto",
          padding:
            "0 0 50px",
          color:
            "#5f4b54",
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <div
          style={{
            background:
              "#ffffff",
            border:
              "1px solid #fce7f3",
            borderRadius:
              "18px",
            padding:
              "18px",
          }}
        >
          <h2
            style={{
              margin:
                "0 0 8px",
              color:
                "#24151d",
              fontSize:
                "16px",
              fontWeight:
                900,
            }}
          >
            Love Calculator for Everyone
          </h2>

          <p
            style={{
              margin:
                "0",
              fontSize:
                "11px",
              lineHeight:
                1.7,
            }}
          >
            The thenexoratools Love
            Calculator is a free
            entertainment tool that
            lets you compare two
            names and generate a fun
            percentage-based
            connection result. You
            can use it for romantic
            relationships,
            friendships, family
            connections and other
            personal bonds.
          </p>

          <h2
            style={{
              margin:
                "20px 0 8px",
              color:
                "#24151d",
              fontSize:
                "15px",
              fontWeight:
                900,
            }}
          >
            Love Calculator for Girlfriend, Boyfriend and Crush
          </h2>

          <p
            style={{
              margin:
                "0",
              fontSize:
                "11px",
              lineHeight:
                1.7,
            }}
          >
            Choose Girlfriend,
            Boyfriend or Crush from
            the relationship options.
            Enter both names and
            calculate a fun love match
            percentage. The result is
            designed to be a simple
            way to enjoy a name-based
            love calculation with
            someone you like.
          </p>

          <h2
            style={{
              margin:
                "20px 0 8px",
              color:
                "#24151d",
              fontSize:
                "15px",
                fontWeight:
                  900,
            }}
          >
            Love Calculator for Ex
          </h2>

          <p
            style={{
              margin:
                "0",
              fontSize:
                "11px",
              lineHeight:
                1.7,
            }}
          >
            You can also choose Ex
            and compare two names for
            a fun ex-connection
            percentage. The result
            should be viewed as
            entertainment rather than
            a measurement of whether
            two people should get back
            together.
          </p>

          <h2
            style={{
              margin:
                "20px 0 8px",
              color:
                "#24151d",
              fontSize:
                "15px",
              fontWeight:
                900,
            }}
          >
            Love Calculator for Husband and Wife
          </h2>

          <p
            style={{
              margin:
                "0",
              fontSize:
                "11px",
              lineHeight:
                1.7,
            }}
          >
            Select Husband or Wife
            to calculate a fun love
            and bond percentage
            between two names. It can
            be used as a lighthearted
            couples activity.
          </p>

          <h2
            style={{
              margin:
                "20px 0 8px",
              color:
                "#24151d",
              fontSize:
                "15px",
              fontWeight:
                900,
            }}
          >
            Love Calculator for Friends and Best Friends
          </h2>

          <p
            style={{
              margin:
                "0",
              fontSize:
                "11px",
              lineHeight:
                1.7,
            }}
          >
            Love is not limited to
            romantic relationships.
            Choose Friend or Best
            Friend to calculate a fun
            friendship connection
            percentage between two
            names.
          </p>

          <h2
            style={{
              margin:
                "20px 0 8px",
              color:
                "#24151d",
              fontSize:
                "15px",
              fontWeight:
                900,
            }}
          >
            Love Calculator for Brother and Sister
          </h2>

          <p
            style={{
              margin:
                "0",
              fontSize:
                "11px",
              lineHeight:
                1.7,
            }}
          >
            The calculator can also
            be used for family
            relationships. Choose
            Brother or Sister to
            generate a fun family
            love and bond percentage.
            This is about family
            affection and connection,
            not romantic love.
          </p>

          <h2
            style={{
              margin:
                "20px 0 8px",
              color:
                "#24151d",
              fontSize:
                "15px",
              fontWeight:
                900,
            }}
          >
            Love Calculator for Mother and Father
          </h2>

          <p
            style={{
              margin:
                "0",
              fontSize:
                "11px",
              lineHeight:
                1.7,
            }}
          >
            Choose Mother or Father
            and enter the two names
            to calculate a fun family
            bond percentage. The
            result is an entertainment
            score and is not a
            scientific measurement of
            family relationships.
          </p>

          <h2
            style={{
              margin:
                "20px 0 8px",
              color:
                "#24151d",
              fontSize:
                "15px",
              fontWeight:
                900,
            }}
          >
            How Does the Love Calculator Work?
          </h2>

          <p
            style={{
              margin:
                "0",
              fontSize:
                "11px",
              lineHeight:
                1.7,
            }}
          >
            Choose the type of
            relationship, enter two
            names, select the gender
            options and start the
            calculation. The
            calculator processes the
            entered names in the
            browser and generates a
            fun percentage-based
            result.
          </p>

          <h2
            style={{
              margin:
                "20px 0 8px",
              color:
                "#24151d",
              fontSize:
                "15px",
              fontWeight:
                900,
            }}
          >
            What Does a 99% Love Match Mean?
          </h2>

          <p
            style={{
              margin:
                "0",
              fontSize:
                "11px",
              lineHeight:
                1.7,
            }}
          >
            A result such as 99% is
            simply a fun result
            generated by the
            calculator. It does not
            prove that two people are
            scientifically compatible
            or that a relationship
            will have a particular
            outcome.
          </p>

          <h2
            style={{
              margin:
                "20px 0 8px",
              color:
                "#24151d",
              fontSize:
                "15px",
              fontWeight:
                900,
            }}
          >
            Is the Love Calculator Accurate?
          </h2>

          <p
            style={{
              margin:
                "0",
              fontSize:
                "11px",
              lineHeight:
                1.7,
            }}
          >
            The Love Calculator is
            not a scientific
            compatibility test. Its
            percentage is intended
            for entertainment and
            casual fun. Real
            relationships depend on
            communication, trust,
            respect, shared values
            and many other factors
            that a name-based
            calculator cannot measure.
          </p>

          <h2
            style={{
              margin:
                "20px 0 8px",
              color:
                "#24151d",
              fontSize:
                "15px",
              fontWeight:
                900,
            }}
          >
            Love Calculator FAQ
          </h2>

          <div
            style={{
              display:
                "grid",
              gap:
                "9px",
            }}
          >
            {faqItems.map(
              (item) => (
                <details
                  key={
                    item.question
                  }
                  style={{
                    border:
                      "1px solid #fce7f3",
                    borderRadius:
                      "12px",
                    padding:
                      "10px 12px",
                    background:
                      "#fff8fc",
                  }}
                >
                  <summary
                    style={{
                      cursor:
                        "pointer",
                      color:
                        "#6d2348",
                      fontSize:
                        "11px",
                      fontWeight:
                        850,
                    }}
                  >
                    {
                      item.question
                    }
                  </summary>

                  <p
                    style={{
                      margin:
                        "8px 0 0",
                      color:
                        "#76636c",
                      fontSize:
                        "10.5px",
                      lineHeight:
                        1.6,
                    }}
                  >
                    {
                      item.answer
                    }
                  </p>
                </details>
              )
            )}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              webApplicationSchema
            ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              breadcrumbSchema
            ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              faqSchema
            ),
        }}
      />
    </>
  );
}
