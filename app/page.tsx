"use client";

import { useMemo, useState } from "react";

const TOOLS = [
  {
    t: "Background Remover",
    d: "Remove backgrounds and download transparent PNG images.",
    h: "/background-remover",
    c: "IMAGE",
    img: "/backgroundremover.jpg",
    tags: ["AI", "HD"],
  },
  {
    t: "Compress Image to Any KB",
    d: "Compress images to 20KB, 50KB, 100KB or 200KB for forms.",
    h: "/compress-image",
    c: "IMAGE",
    img: "/compressimage.png",
    tags: ["Exact KB", "Private"],
  },
  {
    t: "Passport Photo Maker",
    d: "Create passport and document photos in multiple standard sizes.",
    h: "/passport-size-photo-maker",
    c: "IMAGE",
    img: "/passportphotomaker.png",
    tags: ["10 Sizes", "Exact KB"],
  },
  {
    t: "Video Compressor to Any MB",
    d: "Compress videos to a target MB size with no watermark.",
    h: "/video-compressor",
    c: "VIDEO",
    img: "/videocompressor.jpg",
    tags: ["Exact Size", "HD"],
  },
  {
    t: "Internet Speed Test - Pro",
    d: "Check download speed, upload speed and ping quickly.",
    h: "/internet-speed-test",
    c: "TEXT",
    img: "/internetspeedtest.jpg",
    tags: ["Speed", "Private"],
  },
  {
    t: "Image DPI Changer",
    d: "Change image DPI for printing, forms and document requirements.",
    h: "/image-dpi-changer",
    c: "IMAGE",
    img: "/imagedpichanger.jpg",
    tags: ["300 DPI", "No Watermark"],
  },
  {
    t: "Image to Text - OCR",
    d: "Extract editable text from images using OCR.",
    h: "/image-to-text",
    c: "IMAGE",
    img: "/imagetotext.jpg",
    tags: ["OCR", "Private"],
  },
  {
    t: "Handwriting to Text",
    d: "Convert handwritten notes into editable digital text.",
    h: "/handwriting-to-text",
    c: "IMAGE",
    img: "/handwritingtotext.jpg",
    tags: ["OCR", "Notes"],
  },
  {
    t: "Text to Speech",
    d: "Convert written text into natural-sounding speech.",
    h: "/text-to-speech",
    c: "TEXT",
    img: "/texttospeech.jpg",
    tags: ["40+ Lang", "Voice"],
  },
  {
    t: "Love Calculator",
    d: "Check a fun compatibility score using two names.",
    h: "/love-calculator",
    c: "CALCULATOR",
    img: "/lovecalculator.jpg",
    tags: ["Fun", "Viral"],
  },
  {
    t: "JPG to PDF",
    d: "Convert multiple JPG images into a single PDF.",
    h: "/jpg-to-pdf",
    c: "PDF",
    img: "/jpgtopdf.jpg",
    tags: ["50 Photos", "HD"],
  },
  {
    t: "PDF to JPG",
    d: "Convert PDF pages into high-quality JPG images.",
    h: "/pdf-to-jpg",
    c: "PDF",
    img: "/pdftojpg.png",
    tags: ["HD", "Private"],
  },
  {
    t: "QR Code Generator",
    d: "Create QR codes for links, text and WiFi instantly.",
    h: "/qr-code-generator",
    c: "IMAGE",
    img: "/qrcodegenerator.png",
    tags: ["Instant", "HD"],
  },
  {
    t: "PDF to Word",
    d: "Convert PDF documents into editable Word files.",
    h: "/pdf-to-word",
    c: "PDF",
    img: "/pdftoword.png",
    tags: ["Editable", "HD"],
  },
  {
    t: "Word to PDF",
    d: "Convert Word documents into clean PDF files.",
    h: "/word-to-pdf",
    c: "PDF",
    img: "/wordtopdf.PNG",
    tags: ["A4", "HD"],
  },
  {
    t: "PDF Merge & Split",
    d: "Merge multiple PDFs or split a PDF into separate pages.",
    h: "/pdf-merge-split",
    c: "PDF",
    img: "/pdfmergesplit.PNG",
    tags: ["Merge", "Split"],
  },
  {
    t: "BMI Calculator",
    d: "Calculate BMI and view your healthy weight range.",
    h: "/bmi-calculator",
    c: "CALCULATOR",
    img: "/bmicalculator.jpg",
    tags: ["Health", "Instant"],
  },
  {
    t: "Age Calculator",
    d: "Calculate your exact age in years, months and days.",
    h: "/age-calculator",
    c: "CALCULATOR",
    img: "/agecalculator.jpg",
    tags: ["DOB", "Exact"],
  },
  {
    t: "Loan EMI Calculator",
    d: "Calculate EMI, interest and total loan payment.",
    h: "/loan-emi-calculator",
    c: "CALCULATOR",
    img: "/loanemicalculator.jpg",
    tags: ["EMI", "Finance"],
  },
  {
    t: "Percentage Calculator",
    d: "Calculate percentages and solve common percentage problems.",
    h: "/percentage-calculator",
    c: "CALCULATOR",
    img: "/percentagecalculator.jpg",
    tags: ["Instant", "Fast"],
  },
  {
    t: "Discount Calculator",
    d: "Calculate final price, discount amount and total savings.",
    h: "/discount-calculator",
    c: "CALCULATOR",
    img: "/discountcalculator.jpg",
    tags: ["Savings", "Instant"],
  },
  {
    t: "Date Difference Calculator",
    d: "Calculate the exact difference between two dates.",
    h: "/date-difference-calculator",
    c: "CALCULATOR",
    img: "/datedifferencecalculator.jpg",
    tags: ["Duration", "Exact"],
  },
  {
    t: "Word Counter",
    d: "Count words, characters and estimated reading time.",
    h: "/word-counter",
    c: "TEXT",
    img: "/wordcounter.jpg",
    tags: ["Instant", "Private"],
  },
  {
    t: "Character Counter",
    d: "Count characters with or without spaces.",
    h: "/character-counter",
    c: "TEXT",
    img: "/charactercounter.jpg",
    tags: ["Social", "Instant"],
  },
  {
    t: "AI Text Humanizer",
    d: "Rewrite AI-generated text to sound more natural.",
    h: "/ai-text-humanizer",
    c: "TEXT",
    img: "/aitexthumanizer.jpg",
    tags: ["AI", "Writing"],
  },
  {
    t: "Unit Converter",
    d: "Convert length, weight, temperature and other units.",
    h: "/unit-converter",
    c: "TEXT",
    img: "/unitconverter.jpg",
    tags: ["Instant", "All Units"],
  },
  {
    t: "Password Generator",
    d: "Generate strong random passwords directly in your browser.",
    h: "/password-generator",
    c: "TEXT",
    img: "/passwordgenerator.jpg",
    tags: ["Secure", "Private"],
  },
  {
    t: "Resume Builder",
    d: "Create a clean ATS-friendly resume and download it as PDF.",
    h: "/resume-builder",
    c: "TEXT",
    img: "/resumebuilder.jpg",
    tags: ["ATS", "PDF"],
  },
  {
    t: "CPS Test",
    d: "Test how many clicks you can make per second.",
    h: "/cps-test",
    c: "TEXT",
    img: "/cpstest.jpg",
    tags: ["Game", "Speed"],
  },
  {
    t: "Reaction Time Test",
    d: "Measure your reaction speed in milliseconds.",
    h: "/reaction-time-test",
    c: "TEXT",
    img: "/reactiontimetest.jpg",
    tags: ["Game", "Brain"],
  },
  {
    t: "Spin Wheel",
    d: "Spin a customizable wheel to randomly pick a result.",
    h: "/spin-wheel",
    c: "TEXT",
    img: "/spinwheel.jpg",
    tags: ["Fun", "Random"],
  },
  {
    t: "Coin Flip & Dice",
    d: "Flip a coin or roll a dice instantly.",
    h: "/coin-flip-dice",
    c: "TEXT",
    img: "/coinflipdice.jpg",
    tags: ["Fun", "Random"],
  },
  {
    t: "Countdown Timer",
    d: "Create a live countdown for events, exams and important dates.",
    h: "/countdown-timer",
    c: "TEXT",
    img: "/countdown.jpg",
    tags: ["Timer", "Live"],
  },
  {
    t: "Random Team Generator",
    d: "Split a list of names into random teams in seconds.",
    h: "/random-team-generator",
    c: "TEXT",
    img: "/randomteamgenerator.jpg",
    tags: ["Random", "Teams"],
  },
  {
    t: "Invoice Generator",
    d: "Create professional invoices with GST and PDF download.",
    h: "/invoice-generator",
    c: "TEXT",
    img: "/invoicegenerator.jpg",
    tags: ["GST", "PDF"],
  },
  {
    t: "Salary Counter",
    d: "Convert monthly salary into hourly, daily and weekly rates.",
    h: "/salary-counter",
    c: "CALCULATOR",
    img: "/salarytohourly.jpg",
    tags: ["Salary", "Instant"],
  },
  {
    t: "Tip Calculator",
    d: "Calculate tips and split restaurant bills with friends.",
    h: "/tip-calculator",
    c: "CALCULATOR",
    img: "/tipcalculator.jpg",
    tags: ["Bill Split", "Instant"],
  },
];

const CATS = ["ALL", "IMAGE", "PDF", "CALCULATOR", "TEXT", "VIDEO"];

const FAQS = [
  {
    q: "Is THENEXORATOOLS free to use?",
    a: "Most tools are available free to use without creating an account. Individual tools may have their own limits or requirements.",
  },
  {
    q: "Do I need to create an account?",
    a: "No account is required for the tools that are available without sign-up. Open a tool and start using it directly.",
  },
  {
    q: "Can I use THENEXORATOOLS on my phone?",
    a: "Yes. The website is designed to work on mobile phones, tablets and desktop devices.",
  },
  {
    q: "What tools are available?",
    a: "THENEXORATOOLS includes image, PDF, calculator, text, video and fun tools such as image compression, PDF conversion, calculators, OCR and online tests.",
  },
];

export default function Home() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("ALL");

  const filtered = useMemo(() => {
    const search = q.trim().toLowerCase();

    return TOOLS.filter((tool) => {
      const matchesCategory = cat === "ALL" || tool.c === cat;
      const matchesSearch =
        !search ||
        `${tool.t} ${tool.d} ${tool.tags.join(" ")}`
          .toLowerCase()
          .includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [q, cat]);

  return (
    <main
      style={{
        background: "#fff",
        color: "#111827",
        fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        minHeight: "100vh",
        fontSize: 14,
      }}
    >
      {/* HEADER */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "rgba(255,255,255,.94)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid #f1f1f4",
        }}
      >
        <div
          style={{
            maxWidth: 1120,
            margin: "0 auto",
            padding: "15px 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <a
            href="/"
            style={{
              textDecoration: "none",
              color: "#111827",
              fontWeight: 850,
              fontSize: 16,
              letterSpacing: "-.3px",
              whiteSpace: "nowrap",
            }}
          >
            THENEXORATOOLS
            <span style={{ color: "#ec4899" }}>.</span>
          </a>

          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <a
              href="/tools"
              style={{
                color: "#6b7280",
                textDecoration: "none",
                fontSize: 13,
                fontWeight: 650,
              }}
            >
              All Tools
            </a>

            <a
              href="#tools"
              style={{
                background: "#111827",
                color: "#fff",
                textDecoration: "none",
                padding: "9px 15px",
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 750,
              }}
            >
              Explore
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section
        style={{
          maxWidth: 820,
          margin: "0 auto",
          padding: "58px 18px 42px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "7px 12px",
            borderRadius: 999,
            background: "#fdf2f8",
            color: "#be185d",
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: ".7px",
          }}
        >
          FREE ONLINE TOOLS
        </div>

        <h1
          style={{
            fontSize: "clamp(32px, 7vw, 52px)",
            lineHeight: 1.08,
            letterSpacing: "-1.8px",
            margin: "18px 0 14px",
            fontWeight: 850,
          }}
        >
          Simple Tools.
          <br />
          <span style={{ color: "#ec4899" }}>Useful Results.</span>
        </h1>

        <p
          style={{
            maxWidth: 650,
            margin: "0 auto",
            color: "#6b7280",
            fontSize: 15,
            lineHeight: 1.7,
          }}
        >
          Free online tools for images, PDFs, calculators, text, video and
          everyday tasks — designed to be simple, fast and easy to use.
        </p>

        <div
          style={{
            marginTop: 24,
            display: "flex",
            justifyContent: "center",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <a
            href="#tools"
            style={{
              background: "#ec4899",
              color: "#fff",
              textDecoration: "none",
              padding: "12px 20px",
              borderRadius: 999,
              fontWeight: 750,
              fontSize: 13,
              boxShadow: "0 8px 24px rgba(236,72,153,.18)",
            }}
          >
            Explore Tools →
          </a>

          <a
            href="/tools"
            style={{
              background: "#fff",
              color: "#111827",
              textDecoration: "none",
              padding: "12px 20px",
              borderRadius: 999,
              fontWeight: 700,
              fontSize: 13,
              border: "1px solid #e5e7eb",
            }}
          >
            View All
          </a>
        </div>

        <div
          style={{
            marginTop: 20,
            color: "#9ca3af",
            fontSize: 11.5,
          }}
        >
          No account required • Mobile friendly • Easy to use
        </div>
      </section>

      {/* TOOL FINDER */}
      <section
        id="tools"
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "0 18px",
          scrollMarginTop: 90,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "end",
            justifyContent: "space-between",
            gap: 15,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: 25,
                letterSpacing: "-.6px",
              }}
            >
              Find a tool
            </h2>

            <p
              style={{
                margin: "5px 0 0",
                color: "#9ca3af",
                fontSize: 12.5,
              }}
            >
              Search by name or choose a category.
            </p>
          </div>

          <div
            style={{
              color: "#9ca3af",
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            {filtered.length} TOOLS
          </div>
        </div>

        {/* SEARCH */}
        <div style={{ marginTop: 18 }}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search tools..."
            aria-label="Search tools"
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "14px 17px",
              borderRadius: 14,
              border: "1px solid #e5e7eb",
              outline: "none",
              fontSize: 13,
              color: "#111827",
              background: "#fff",
            }}
          />
        </div>

        {/* CATEGORIES */}
        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            marginTop: 12,
          }}
        >
          {CATS.map((c) => {
            const active = cat === c;

            return (
              <button
                key={c}
                onClick={() => setCat(c)}
                style={{
                  border: active ? "1px solid #111827" : "1px solid #e5e7eb",
                  background: active ? "#111827" : "#fff",
                  color: active ? "#fff" : "#4b5563",
                  padding: "8px 13px",
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 750,
                  cursor: "pointer",
                }}
              >
                {c}
              </button>
            );
          })}
        </div>
      </section>

      {/* TOOLS GRID */}
      <section
        style={{
          maxWidth: 1120,
          margin: "18px auto 0",
          padding: "0 18px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(245px, 1fr))",
          gap: 15,
        }}
      >
        {filtered.map((tool) => (
          <a
            key={tool.h}
            href={tool.h}
            style={{
              display: "block",
              textDecoration: "none",
              color: "#111827",
              border: "1px solid #eeeeF2",
              borderRadius: 17,
              overflow: "hidden",
              background: "#fff",
              transition: "transform .15s ease",
            }}
          >
            <img
              src={tool.img}
              alt={tool.t}
              loading="lazy"
              style={{
                width: "100%",
                height: 145,
                display: "block",
                objectFit: "cover",
                background: "#f8f8fa",
              }}
            />

            <div style={{ padding: 15 }}>
              <div
                style={{
                  color: "#ec4899",
                  fontSize: 9.5,
                  fontWeight: 850,
                  letterSpacing: "1px",
                }}
              >
                {tool.c}
              </div>

              <h3
                style={{
                  fontSize: 15,
                  lineHeight: 1.3,
                  margin: "6px 0 7px",
                  letterSpacing: "-.15px",
                }}
              >
                {tool.t}
              </h3>

              <p
                style={{
                  color: "#6b7280",
                  fontSize: 12.5,
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {tool.d}
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                  marginTop: 13,
                }}
              >
                <span
                  style={{
                    color: "#16a34a",
                    fontSize: 10.5,
                    fontWeight: 750,
                  }}
                >
                  {tool.tags.join(" • ")}
                </span>

                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    color: "#111827",
                  }}
                >
                  Open →
                </span>
              </div>
            </div>
          </a>
        ))}
      </section>

      {/* EMPTY SEARCH */}
      {filtered.length === 0 && (
        <div
          style={{
            maxWidth: 700,
            margin: "30px auto",
            padding: "0 18px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              border: "1px solid #eeeef2",
              borderRadius: 16,
              padding: 30,
            }}
          >
            <h3 style={{ margin: 0, fontSize: 16 }}>
              No tool found
            </h3>

            <p
              style={{
                color: "#6b7280",
                fontSize: 13,
                margin: "7px 0 15px",
              }}
            >
              Try another search or choose a different category.
            </p>

            <button
              onClick={() => {
                setQ("");
                setCat("ALL");
              }}
              style={{
                border: "0",
                background: "#111827",
                color: "#fff",
                padding: "9px 15px",
                borderRadius: 999,
                fontWeight: 700,
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              Reset Search
            </button>
          </div>
        </div>
      )}

      {/* WHY */}
      <section
        style={{
          maxWidth: 1120,
          margin: "62px auto 0",
          padding: "0 18px",
        }}
      >
        <div style={{ maxWidth: 650 }}>
          <h2
            style={{
              fontSize: 26,
              letterSpacing: "-.7px",
              margin: 0,
            }}
          >
            Built to keep things simple.
          </h2>

          <p
            style={{
              color: "#6b7280",
              fontSize: 13.5,
              lineHeight: 1.7,
              margin: "7px 0 0",
            }}
          >
            Useful tools without unnecessary steps. Open a tool, get your
            result and move on.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 13,
            marginTop: 18,
          }}
        >
          <div
            style={{
              background: "#fdf2f8",
              borderRadius: 16,
              padding: 17,
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 850, color: "#be185d" }}>
              SIMPLE
            </div>
            <p
              style={{
                color: "#4b5563",
                fontSize: 12.5,
                lineHeight: 1.6,
                margin: "7px 0 0",
              }}
            >
              Clean interfaces designed to make each task easy to understand.
            </p>
          </div>

          <div
            style={{
              background: "#f5f3ff",
              borderRadius: 16,
              padding: 17,
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 850, color: "#6d28d9" }}>
              FAST
            </div>
            <p
              style={{
                color: "#4b5563",
                fontSize: 12.5,
                lineHeight: 1.6,
                margin: "7px 0 0",
              }}
            >
              Tools are designed to get you from input to result quickly.
            </p>
          </div>

          <div
            style={{
              background: "#f0fdf4",
              borderRadius: 16,
              padding: 17,
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 850, color: "#15803d" }}>
              PRACTICAL
            </div>
            <p
              style={{
                color: "#4b5563",
                fontSize: 12.5,
                lineHeight: 1.6,
                margin: "7px 0 0",
              }}
            >
              Built around everyday tasks such as documents, images and
              calculations.
            </p>
          </div>

          <div
            style={{
              background: "#eff6ff",
              borderRadius: 16,
              padding: 17,
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 850, color: "#1d4ed8" }}>
              NO ACCOUNT
            </div>
            <p
              style={{
                color: "#4b5563",
                fontSize: 12.5,
                lineHeight: 1.6,
                margin: "7px 0 0",
              }}
            >
              Tools that do not require an account can be used directly.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        style={{
          maxWidth: 1120,
          margin: "58px auto 0",
          padding: "0 18px",
        }}
      >
        <h2
          style={{
            fontSize: 25,
            letterSpacing: "-.6px",
            margin: 0,
          }}
        >
          How it works
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 13,
            marginTop: 17,
          }}
        >
          {[
            ["01", "Choose a tool", "Find the tool you need from the collection."],
            ["02", "Enter your data", "Upload a file, enter text or provide the required details."],
            ["03", "Get your result", "Complete the task and download or use the result."],
          ].map(([num, title, text]) => (
            <div
              key={num}
              style={{
                border: "1px solid #eeeeF2",
                borderRadius: 16,
                padding: 18,
              }}
            >
              <div
                style={{
                  color: "#ec4899",
                  fontWeight: 850,
                  fontSize: 11,
                }}
              >
                {num}
              </div>

              <h3
                style={{
                  fontSize: 15,
                  margin: "8px 0 5px",
                }}
              >
                {title}
              </h3>

              <p
                style={{
                  color: "#6b7280",
                  fontSize: 12.5,
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section
        style={{
          maxWidth: 820,
          margin: "58px auto 0",
          padding: "0 18px",
        }}
      >
        <h2
          style={{
            fontSize: 25,
            letterSpacing: "-.6px",
            margin: 0,
          }}
        >
          Frequently asked questions
        </h2>

        <div style={{ marginTop: 17 }}>
          {FAQS.map((faq) => (
            <details
              key={faq.q}
              style={{
                borderBottom: "1px solid #eeeeF2",
                padding: "17px 0",
              }}
            >
              <summary
                style={{
                  cursor: "pointer",
                  fontWeight: 750,
                  fontSize: 13.5,
                  color: "#111827",
                }}
              >
                {faq.q}
              </summary>

              <p
                style={{
                  color: "#6b7280",
                  fontSize: 12.5,
                  lineHeight: 1.7,
                  margin: "9px 0 0",
                }}
              >
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* FOUNDER */}
      <section
        style={{
          maxWidth: 760,
          margin: "64px auto 0",
          padding: "0 18px 55px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            padding: "7px 12px",
            borderRadius: 999,
            background: "#fdf2f8",
            color: "#be185d",
            fontSize: 10,
            fontWeight: 850,
            letterSpacing: ".8px",
          }}
        >
          FOUNDER
        </div>

        <h2
          style={{
            fontSize: 25,
            letterSpacing: "-.6px",
            margin: "14px 0 8px",
          }}
        >
          Meet Ayush Chauhan
        </h2>

        <p
          style={{
            color: "#9ca3af",
            fontSize: 12,
            margin: 0,
          }}
        >
          Founder of THENEXORATOOLS
        </p>

        <img
          src="/ayushchauhan.jpg"
          alt="Ayush Chauhan, founder of THENEXORATOOLS"
          loading="lazy"
          style={{
            width: 160,
            height: 160,
            objectFit: "cover",
            borderRadius: "50%",
            border: "4px solid #fce7f3",
            marginTop: 20,
          }}
        />

        <p
          style={{
            maxWidth: 610,
            margin: "17px auto 0",
            color: "#6b7280",
            fontSize: 13,
            lineHeight: 1.75,
          }}
        >
          Ayush Chauhan is the founder of THENEXORATOOLS, a platform focused
          on building simple and useful online tools for everyday tasks.
        </p>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: "1px solid #f1f1f4",
          padding: "24px 18px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontWeight: 850,
            fontSize: 14,
            color: "#111827",
          }}
        >
          THENEXORATOOLS<span style={{ color: "#ec4899" }}>.</span>
        </div>

        <p
          style={{
            color: "#9ca3af",
            fontSize: 11.5,
            lineHeight: 1.6,
            margin: "7px 0 14px",
          }}
        >
          Simple online tools for everyday tasks.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 16,
            fontSize: 11.5,
          }}
        >
          <a href="/about" style={{ color: "#6b7280", textDecoration: "none" }}>
            About
          </a>
          <a href="/contact" style={{ color: "#6b7280", textDecoration: "none" }}>
            Contact
          </a>
          <a href="/privacy" style={{ color: "#6b7280", textDecoration: "none" }}>
            Privacy
          </a>
          <a href="/terms" style={{ color: "#6b7280", textDecoration: "none" }}>
            Terms
          </a>
          <a href="/disclaimer" style={{ color: "#6b7280", textDecoration: "none" }}>
            Disclaimer
          </a>
        </div>

        <div
          style={{
            marginTop: 15,
            color: "#b0b3ba",
            fontSize: 10.5,
          }}
        >
          © {new Date().getFullYear()} THENEXORATOOLS. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
