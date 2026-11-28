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
    "Free online tools for everyday tasks. Fast, simple, private and easy to use.",

  authors: [
    {
      name: "Ayush Chauhan",
      url: `${SITE_URL}/about`,
    },
  ],

  creator: "Ayush Chauhan",
  publisher: "THE NEXORA TOOLS",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    siteName: "THE NEXORA TOOLS",
    type: "website",
    locale: "en_US",
  },

  manifest: "/manifest.webmanifest",
  themeColor: "#0a0a0f",
  icons: {
    icon: "/icon-192.jpg",
    apple: "/icon-512.jpg",
  },
  appleWebApp: {
    capable: true,
    title: "Countdown Timer",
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
        logo: `${SITE_URL}/ayushchauhan.jpg`,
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
    <html lang="en">
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3441427422658895"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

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
          background: "#080b14",
        }}
      >
        {children}

        {/* ===== GLOBAL FOOTER - Har Tool Ke Niche ===== */}
        <footer
          style={{
            background: "#1d4ed8",
            color: "#ffffff",
            padding: "28px 16px 20px",
            fontFamily:
              "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
          }}
        >
          <div
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "20px",
                fontWeight: 900,
                letterSpacing: "-0.5px",
                color: "#ffffff",
              }}
            >
              THE NEXORA TOOLS
            </div>

            <div
              style={{
                marginTop: "6px",
                fontSize: "12px",
                color: "#dbeafe",
              }}
            >
              Founded by <b style={{ color: "#ffffff" }}>Ayush Chauhan</b> • Dehradun, Uttarakhand, India
            </div>

            {/* 5 LEGAL PAGES */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "8px",
                marginTop: "16px",
              }}
            >
              <a href="/about" style={{ color: "#ffffff", fontSize: "12px", fontWeight: 700, textDecoration: "none", background: "rgba(255,255,255,0.15)", padding: "7px 13px", borderRadius: "999px" }}>About Us</a>
              <a href="/contact" style={{ color: "#ffffff", fontSize: "12px", fontWeight: 700, textDecoration: "none", background: "rgba(255,255,255,0.15)", padding: "7px 13px", borderRadius: "999px" }}>Contact Us</a>
              <a href="/privacy-policy" style={{ color: "#ffffff", fontSize: "12px", fontWeight: 700, textDecoration: "none", background: "rgba(255,255,255,0.15)", padding: "7px 13px", borderRadius: "999px" }}>Privacy Policy</a>
              <a href="/terms" style={{ color: "#ffffff", fontSize: "12px", fontWeight: 700, textDecoration: "none", background: "rgba(255,255,255,0.15)", padding: "7px 13px", borderRadius: "999px" }}>Terms & Conditions</a>
              <a href="/disclaimer" style={{ color: "#ffffff", fontSize: "12px", fontWeight: 700, textDecoration: "none", background: "rgba(255,255,255,0.15)", padding: "7px 13px", borderRadius: "999px" }}>Disclaimer</a>
            </div>

            {/* CONTACT + SOCIAL */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "18px",
                fontSize: "12px",
                fontWeight: 600,
              }}
            >
              <a
                href="mailto:ayushchauhan902704@gmail.com"
                style={{
                  color: "#ffffff",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span style={{ fontSize: "14px" }}>✉️</span> ayushchauhan902704@gmail.com
              </a>

              <a
                href="https://www.instagram.com/ius.chauhann"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#ffffff",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "rgba(255,255,255,0.15)",
                  padding: "6px 12px",
                  borderRadius: "999px",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                @ius.chauhann
              </a>

              <a
                href="https://www.linkedin.com/in/ayush-chauhan-0b0960444"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#ffffff",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "rgba(255,255,255,0.15)",
                  padding: "6px 12px",
                  borderRadius: "999px",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </a>
            </div>

            <div
              style={{
                marginTop: "18px",
                paddingTop: "14px",
                borderTop: "1px solid rgba(255,255,255,0.2)",
                fontSize: "11px",
                color: "#dbeafe",
                lineHeight: 1.6,
              }}
            >
              © 2026 THE NEXORA TOOLS • All Rights Reserved
              <br />
              Last Updated: 29 November 2026
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
