import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";
import { FAVICONS, DEFAULT_FAVICON } from "./favicon-config";

const SITE_URL = "https://thenexoratools.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "THE NEXORA TOOLS - Free Online Tools",
    template: "%s | THE NEXORA TOOLS",
  },

  description:
    "Free online tools for images, PDFs, calculators, text, video and everyday tasks. Simple, fast and easy to use.",

  authors: [
    {
      name: "Ayush Chauhan",
      url: `${SITE_URL}/about`,
    },
  ],

  creator: "Ayush Chauhan",
  publisher: "THE NEXORA TOOLS",

  verification: {
    other: {
      "msvalidate.01": "474E2EE68AB6A8A3A10F9960CD2E396C",
    },
  },

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: SITE_URL,
  },

  openGraph: {
    siteName: "THE NEXORA TOOLS",
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "THE NEXORA TOOLS - Free Online Tools",
    description:
      "Free online tools for images, PDFs, calculators, text, video and everyday tasks. Simple, fast and easy to use.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "THE NEXORA TOOLS - Free Online Tools",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "THE NEXORA TOOLS - Free Online Tools",
    description:
      "Free online tools for images, PDFs, calculators, text, video and everyday tasks. Simple, fast and easy to use.",
    images: ["/og-image.png"],
  },

  manifest: "/manifest.webmanifest",

  themeColor: "#0a0a0f",

  icons: {
    icon: "/icon-192.jpg",
    apple: "/icon-512.jpg",
  },

  appleWebApp: {
    capable: true,
    title: "THE NEXORA TOOLS",
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "THE NEXORA TOOLS",
        alternateName: [
          "THE NEXORA",
          "thenexora",
          "thenexoratools",
        ],
        description:
          "Free online tools for everyday tasks.",
        inLanguage: "en",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },

      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "THE NEXORA TOOLS",
        alternateName: "THE NEXORA",
        url: SITE_URL,
        logo: `${SITE_URL}/og-image.jpg`,
        founder: {
          "@id": `${SITE_URL}/#ayush`,
        },
        email: "ayushchauhan902704@gmail.com",
      },

      {
        "@type": "Person",
        "@id": `${SITE_URL}/#ayush`,
        name: "Ayush Chauhan",
        url: `${SITE_URL}/about`,
        image: `${SITE_URL}/ayushchauhan.jpg`,
        jobTitle: "Founder of THE NEXORA TOOLS",
        description:
          "Ayush Chauhan is the founder of THE NEXORA TOOLS, a free online tools platform.",
      },
    ],
  };

  const faviconMap = JSON.stringify(FAVICONS);
  const defaultFavicon = JSON.stringify(DEFAULT_FAVICON);

  const faviconScript = `
    (() => {
      const faviconMap = ${faviconMap};
      const defaultFavicon = ${defaultFavicon};

      function getFaviconPath() {
        const path = window.location.pathname.replace(/\\/+$/, "") || "/";
        return faviconMap[path] || defaultFavicon;
      }

      function updateFavicon() {
        const faviconPath = getFaviconPath();

        // Purane saare icon ko bhi badal do, taaki browser purana N wala na pakde
        const allLinks = document.querySelectorAll("link[rel='icon'], link[rel='shortcut icon']");
        allLinks.forEach((l) => {
          l.setAttribute("href", faviconPath);
          l.setAttribute("type", "image/jpeg");
        });

        let link = document.querySelector(
          'link[data-nexora-dynamic-favicon]'
        );

        if (!link) {
          link = document.createElement("link");
          link.setAttribute("rel", "icon");
          link.setAttribute("data-nexora-dynamic-favicon", "true");
          document.head.appendChild(link);
        }

        link.setAttribute("type", "image/jpeg");
        link.setAttribute("href", faviconPath);
      }

      updateFavicon();

      const originalPushState = history.pushState;
      const originalReplaceState = history.replaceState;

      history.pushState = function () {
        originalPushState.apply(this, arguments);
        setTimeout(updateFavicon, 0);
      };

      history.replaceState = function () {
        originalReplaceState.apply(this, arguments);
        setTimeout(updateFavicon, 0);
      };

      window.addEventListener("popstate", updateFavicon);
    })();
  `;

  return (
    <html lang="en" style={{ background: "#ffffff" }}>
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3441427422658895"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-MJ8PSVYB6T"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MJ8PSVYB6T');
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />

        <script
          dangerouslySetInnerHTML={{
            __html: faviconScript,
          }}
        />
      </head>

      <body
        style={{
          margin: 0,
          background: "#ffffff",
        }}
      >
        {children}

        {/* 1-2 LINE GAP - Bas itna hi space */}
        <div style={{ height: "24px", background: "#ffffff" }} />

        {/* ===== WHITE CLEAN FOOTER ===== */}
        <footer
          style={{
            background: "#ffffff",
            color: "#334155",
            padding: "14px 12px 12px",
            borderTop: "1px solid #e2e8f0",
            fontFamily:
              "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
          }}
        >
          <div
            style={{
              maxWidth: "760px",
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              THE NEXORA TOOLS
            </div>

            <div
              style={{
                marginTop: "3px",
                fontSize: "10px",
                color: "#64748b",
              }}
            >
              Founded by{" "}
              <span
                style={{
                  color: "#0f172a",
                  fontWeight: 700,
                }}
              >
                Ayush Chauhan
              </span>{" "}
              - Dehradun, Uttarakhand, India
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "4px 12px",
                marginTop: "9px",
                fontSize: "10px",
                fontWeight: 600,
              }}
            >
              <a
                href="/about"
                style={{
                  color: "#0f172a",
                  textDecoration: "none",
                }}
              >
                About Us
              </a>

              <span style={{ color: "#cbd5e1" }}>•</span>

              <a
                href="/contact"
                style={{
                  color: "#0f172a",
                  textDecoration: "none",
                }}
              >
                Contact Us
              </a>

              <span style={{ color: "#cbd5e1" }}>•</span>

              <a
                href="/privacy-policy"
                style={{
                  color: "#0f172a",
                  textDecoration: "none",
                }}
              >
                Privacy Policy
              </a>

              <span style={{ color: "#cbd5e1" }}>•</span>

              <a
                href="/terms"
                style={{
                  color: "#0f172a",
                  textDecoration: "none",
                }}
              >
                Terms & Conditions
              </a>

              <span style={{ color: "#cbd5e1" }}>•</span>

              <a
                href="/disclaimer"
                style={{
                  color: "#0f172a",
                  textDecoration: "none",
                }}
              >
                Disclaimer
              </a>

              <span style={{ color: "#cbd5e1" }}>•</span>

              <a
                href="/tools"
                style={{
                  color: "#0f172a",
                  textDecoration: "none",
                }}
              >
                All Tools
              </a>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "6px 14px",
                marginTop: "9px",
                fontSize: "10px",
              }}
            >
              <a
                href="mailto:ayushchauhan902704@gmail.com"
                style={{
                  color: "#64748b",
                  textDecoration: "none",
                }}
              >
                ayushchauhan902704@gmail.com
              </a>

              <a
                href="https://www.instagram.com/ius.chauhann"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#0f172a",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  fontWeight: 600,
                }}
              >
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect
                    width="20"
                    height="20"
                    x="2"
                    y="2"
                    rx="5"
                  />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line
                    x1="17.5"
                    x2="17.51"
                    y1="6.5"
                    y2="6.5"
                  />
                </svg>
                @ius.chauhann
              </a>

              <a
                href="https://www.linkedin.com/in/ayush-chauhan-0b0960444"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#0f172a",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  fontWeight: 600,
                }}
              >
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="#0f172a"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>

            <div
              style={{
                marginTop: "9px",
                paddingTop: "8px",
                borderTop: "1px solid #e2e8f0",
                fontSize: "9px",
                color: "#94a3b8",
              }}
            >
              © 2026 THE NEXORA TOOLS • Last Updated: 29 November 2026
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
