"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";

type Result = {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalMonths: number;
  totalYears: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  birthdayDate: Date;
  birthdayDays: number;
  birthdayToday: boolean;
};

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

const DAY = 24 * 60 * 60 * 1000;

function todayString() {
  const d = new Date();

  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(d.getDate()).padStart(2, "0")}`;
}

function parseDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day);
}

function daysBetween(a: Date, b: Date) {
  const first = new Date(
    a.getFullYear(),
    a.getMonth(),
    a.getDate()
  );

  const second = new Date(
    b.getFullYear(),
    b.getMonth(),
    b.getDate()
  );

  return Math.round(
    (second.getTime() - first.getTime()) / DAY
  );
}

function isLeapYear(year: number) {
  return (
    year % 4 === 0 &&
    (year % 100 !== 0 || year % 400 === 0)
  );
}

function birthdayForYear(
  year: number,
  month: number,
  day: number
) {
  if (
    month === 1 &&
    day === 29 &&
    !isLeapYear(year)
  ) {
    return new Date(year, 1, 28);
  }

  return new Date(year, month, day);
}

function calculateCalendarAge(
  birth: Date,
  current: Date
) {
  let years =
    current.getFullYear() -
    birth.getFullYear();

  let months =
    current.getMonth() -
    birth.getMonth();

  let days =
    current.getDate() -
    birth.getDate();

  if (days < 0) {
    months--;

    const previousMonthDays = new Date(
      current.getFullYear(),
      current.getMonth(),
      0
    ).getDate();

    days += previousMonthDays;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return {
    years,
    months,
    days,
  };
}

function number(value: number) {
  return value.toLocaleString("en-US");
}

function dateLabel(date: Date) {
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function AgeCalculator() {
  const [birth, setBirth] = useState("");
  const [asOf, setAsOf] = useState(todayString());
  const [error, setError] = useState("");
  const [result, setResult] =
    useState<Result | null>(null);
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState(() => new Date());

  const maxDate = useMemo(
    () => todayString(),
    []
  );

  const isLive =
    !!result &&
    !!birth &&
    asOf === todayString();

  useEffect(() => {
    if (!isLive) return;

    const id = setInterval(
      () => setNow(new Date()),
      1000
    );

    return () => clearInterval(id);
  }, [isLive]);

  const liveResult = useMemo(() => {
    if (!result || !birth) return result;
    if (!isLive) return result;

    const birthDate = parseDate(birth);
    const current = now;

    const age = calculateCalendarAge(
      birthDate,
      current
    );

    const totalDays = daysBetween(
      birthDate,
      current
    );

    const exactSeconds = Math.floor(
      (current.getTime() -
        birthDate.getTime()) /
        1000
    );

    const totalMinutes =
      Math.floor(exactSeconds / 60);

    const totalHours =
      Math.floor(totalMinutes / 60);

    return {
      ...result,
      years: age.years,
      months: age.months,
      days: age.days,
      totalDays,
      totalWeeks: Math.floor(
        totalDays / 7
      ),
      totalMonths:
        age.years * 12 + age.months,
      totalYears:
        totalDays / 365.2425,
      totalHours,
      totalMinutes,
      totalSeconds:
        exactSeconds,
    };
  }, [
    result,
    birth,
    isLive,
    now,
  ]);

  const display =
    liveResult || result;

  const calculate = () => {
    setError("");
    setResult(null);
    setCopied(false);

    if (!birth) {
      setError(
        "Apni date of birth enter karein."
      );
      return;
    }

    if (!asOf) {
      setError(
        "Calculation date select karein."
      );
      return;
    }

    const birthDate =
      parseDate(birth);

    const calculationDate =
      parseDate(asOf);

    if (
      Number.isNaN(
        birthDate.getTime()
      ) ||
      Number.isNaN(
        calculationDate.getTime()
      )
    ) {
      setError(
        "Please valid dates enter karein."
      );
      return;
    }

    if (
      birthDate > calculationDate
    ) {
      setError(
        "Date of birth calculation date se baad ki nahi ho sakti."
      );
      return;
    }

    const age =
      calculateCalendarAge(
        birthDate,
        calculationDate
      );

    const totalDays =
      daysBetween(
        birthDate,
        calculationDate
      );

    const totalWeeks =
      Math.floor(totalDays / 7);

    const totalMonths =
      age.years * 12 +
      age.months;

    const totalHours =
      totalDays * 24;

    const totalMinutes =
      totalHours * 60;

    const totalSeconds =
      totalMinutes * 60;

    const totalYears =
      totalDays / 365.2425;

    let birthdayDate =
      birthdayForYear(
        calculationDate.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
      );

    if (
      birthdayDate <
      calculationDate
    ) {
      birthdayDate =
        birthdayForYear(
          calculationDate.getFullYear() + 1,
          birthDate.getMonth(),
          birthDate.getDate()
        );
    }

    const birthdayDays =
      daysBetween(
        calculationDate,
        birthdayDate
      );

    const finalResult: Result = {
      years: age.years,
      months: age.months,
      days: age.days,
      totalDays,
      totalWeeks,
      totalMonths,
      totalYears,
      totalHours,
      totalMinutes,
      totalSeconds,
      birthdayDate,
      birthdayDays,
      birthdayToday:
        birthdayDays === 0,
    };

    setResult(finalResult);
    setNow(new Date());

    if (window.gtag) {
      window.gtag(
        "event",
        "age_calculation_completed",
        {
          tool_name:
            "age_calculator",
        }
      );
    }
  };

  const reset = () => {
    setBirth("");
    setAsOf(todayString());
    setError("");
    setResult(null);
    setCopied(false);
  };

  const resultText = display
    ? [
        `Exact Age: ${display.years} years, ${display.months} months, ${display.days} days`,
        `Age in Years: ${display.totalYears.toFixed(2)}`,
        `Age in Months: ${number(display.totalMonths)}`,
        `Age in Weeks: ${number(display.totalWeeks)}`,
        `Age in Days: ${number(display.totalDays)}`,
        `Age in Hours: ${number(display.totalHours)}`,
        `Age in Minutes: ${number(display.totalMinutes)}`,
        `Age in Seconds: ${number(display.totalSeconds)}`,
        display.birthdayToday
          ? "Next Birthday: Aaj"
          : `Next Birthday: ${dateLabel(
              display.birthdayDate
            )} — ${display.birthdayDays} din baaki`,
      ].join("\n")
    : "";

  const copyResult = async () => {
    if (!resultText) return;

    try {
      await navigator.clipboard.writeText(
        resultText
      );

      setCopied(true);

      if (window.gtag) {
        window.gtag(
          "event",
          "age_result_copied",
          {
            tool_name:
              "age_calculator",
          }
        );
      }

      setTimeout(
        () => setCopied(false),
        1800
      );
    } catch {
      setCopied(false);
    }
  };

  const shareResult = async () => {
    if (!resultText) return;

    try {
      if (navigator.share) {
        await navigator.share({
          title:
            "Age Calculator Result",
          text: resultText,
        });
      } else {
        await navigator.clipboard.writeText(
          resultText
        );

        setCopied(true);

        setTimeout(
          () => setCopied(false),
          1800
        );
      }

      if (window.gtag) {
        window.gtag(
          "event",
          "age_result_shared",
          {
            tool_name:
              "age_calculator",
          }
        );
      }
    } catch {
      // User cancelled sharing.
    }
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <a
            href="/"
            style={styles.logo}
          >
            NEX
            <span style={styles.pink}>
              ORA
            </span>
          </a>

          <a
            href="/"
            style={styles.back}
          >
            ← Saare Tools
          </a>
        </div>
      </header>

      <main style={styles.main}>
        <section style={styles.hero}>
          <div style={styles.badge}>
            ✦ FREE AGE CALCULATOR
          </div>

          <h1 style={styles.h1}>
            Apni{" "}
            <span style={styles.pink}>
              Exact Age
            </span>{" "}
            Calculate Karein
          </h1>

          <p style={styles.heroText}>
            Apni exact age years, months, days,
            weeks, hours, minutes aur seconds
            mein calculate karein. Apni next
            birthday aur birthday tak kitne din
            bache hain, ye turant dekhein.
          </p>
        </section>

        <section style={styles.tool}>
          <div style={styles.toolHead}>
            <div>
              <div style={styles.miniPink}>
                AGE CALCULATOR
              </div>

              <h2 style={styles.toolTitle}>
                Apni Dates Enter Karein
              </h2>
            </div>

            <div style={styles.private}>
              ● Browser Based
            </div>
          </div>

          <div style={styles.inputs}>
            <div>
              <label
                htmlFor="birth"
                style={styles.label}
              >
                Date of Birth
              </label>

              <input
                id="birth"
                type="date"
                value={birth}
                max={maxDate}
                onChange={(e) => {
                  setBirth(
                    e.target.value
                  );
                  setError("");
                }}
                style={styles.input}
              />
            </div>

            <div>
              <label
                htmlFor="asOf"
                style={styles.label}
              >
                Age Kis Date Tak Calculate Karein
              </label>

              <input
                id="asOf"
                type="date"
                value={asOf}
                onChange={(e) => {
                  setAsOf(
                    e.target.value
                  );
                  setError("");
                }}
                style={styles.input}
              />
            </div>
          </div>

          {error && (
            <div style={styles.error}>
              <span>!</span>
              {error}
            </div>
          )}

          <div style={styles.buttons}>
            <button
              onClick={calculate}
              style={styles.calculate}
            >
              Meri Age Calculate Karein →
            </button>

            <button
              onClick={reset}
              style={styles.reset}
            >
              Reset
            </button>
          </div>

          {display && (
            <div style={styles.result}>
              {isLive && (
                <div
                  style={styles.liveBadge}
                >
                  <span
                    style={styles.liveDot}
                  />{" "}
                  LIVE • Aapki age har second
                  update ho rahi hai
                </div>
              )}

              <div
                style={styles.exactBox}
              >
                <div>
                  <div
                    style={
                      styles.resultLabel
                    }
                  >
                    AAPKI EXACT AGE
                  </div>

                  <div
                    style={
                      styles.exactAge
                    }
                  >
                    {display.years}
                    <small>
                      {" "}
                      years
                    </small>{" "}
                    {display.months}
                    <small>
                      {" "}
                      months
                    </small>{" "}
                    {display.days}
                    <small>
                      {" "}
                      days
                    </small>
                  </div>
                </div>

                <div
                  style={styles.check}
                >
                  ✓
                </div>
              </div>

              <div style={styles.stats}>
                <Stat
                  icon="◷"
                  value={number(
                    display.totalSeconds
                  )}
                  label="Age Seconds Mein"
                />

                <Stat
                  icon="◴"
                  value={number(
                    display.totalMinutes
                  )}
                  label="Age Minutes Mein"
                />

                <Stat
                  icon="◫"
                  value={number(
                    display.totalHours
                  )}
                  label="Age Hours Mein"
                />

                <Stat
                  icon="◌"
                  value={number(
                    display.totalDays
                  )}
                  label="Age Days Mein"
                />

                <Stat
                  icon="◍"
                  value={number(
                    display.totalWeeks
                  )}
                  label="Age Weeks Mein"
                />

                <Stat
                  icon="○"
                  value={number(
                    display.totalMonths
                  )}
                  label="Age Months Mein"
                />

                <Stat
                  icon="◎"
                  value={display.totalYears.toFixed(
                    2
                  )}
                  label="Age Years Mein"
                />
              </div>

              <div
                style={styles.birthday}
              >
                <div style={styles.cake}>
                  🎂
                </div>

                <div
                  style={{ flex: 1 }}
                >
                  <div
                    style={
                      styles.birthdayLabel
                    }
                  >
                    NEXT BIRTHDAY
                  </div>

                  {display.birthdayToday ? (
                    <>
                      <div
                        style={
                          styles.birthdayTitle
                        }
                      >
                        Happy Birthday! 🎉
                      </div>

                      <div
                        style={
                          styles.birthdaySub
                        }
                      >
                        Aapka birthday aaj hai.
                      </div>
                    </>
                  ) : (
                    <>
                      <div
                        style={
                          styles.birthdayTitle
                        }
                      >
                        {dateLabel(
                          display.birthdayDate
                        )}
                      </div>

                      <div
                        style={
                          styles.birthdaySub
                        }
                      >
                        {display.birthdayDays ===
                        1
                          ? "1 din baaki"
                          : `${number(
                              display.birthdayDays
                            )} din baaki`}
                      </div>
                    </>
                  )}
                </div>

                <div
                  style={styles.days}
                >
                  {display.birthdayToday
                    ? "AAJ"
                    : `${display.birthdayDays} DIN`}
                </div>
              </div>

              <div
                style={
                  styles.resultButtons
                }
              >
                <button
                  onClick={copyResult}
                  style={
                    styles.resultButton
                  }
                >
                  {copied
                    ? "✓ Copied"
                    : "Result Copy Karein"}
                </button>

                <button
                  onClick={shareResult}
                  style={
                    styles.resultButton
                  }
                >
                  Result Share Karein
                </button>
              </div>
            </div>
          )}
        </section>

        <section style={styles.benefits}>
          <Info
            icon="⚡"
            title="Turant"
            text="Apni complete age breakdown turant dekhein."
          />

          <Info
            icon="🎯"
            title="Accurate"
            text="Calendar-based calculation mein leap years ka support hai."
          />

          <Info
            icon="🔒"
            title="Private"
            text="Aapki date directly browser mein process hoti hai."
          />
        </section>

        <section style={styles.content}>
          <div style={styles.contentTag}>
            AGE CALCULATOR GUIDE
          </div>

          <h2 style={styles.contentTitle}>
            Free Online Age Calculator
          </h2>

          <p style={styles.text}>
            Is free age calculator se apni exact
            age date of birth ke basis par
            calculate karein. Apni birth date enter
            karein aur jis date tak age calculate
            karni hai, woh date select karein.
            Calculator aapki age years, months aur
            days mein dikhata hai, saath hi total
            days, weeks, months, hours, minutes aur
            seconds bhi batata hai.
          </p>

          <p style={styles.text}>
            Agar aap apni current age calculate
            karna chahte hain, pata karna chahte
            hain ki aapki age kitni hai, kisi
            specific date par age dekhna chahte
            hain, ya next birthday tak kitne din
            bache hain ye check karna chahte hain,
            to ye age calculator sab kuch ek hi
            jagah par deta hai.
          </p>

          <h3 style={styles.heading}>
            Age Calculator Kya Hai?
          </h3>

          <p style={styles.text}>
            Age calculator ek online tool hai jo
            date of birth aur selected date ke
            beech ka time calculate karta hai.
            Simple year difference ke bajay exact
            age calculator calendar months,
            different month lengths aur leap years
            ko consider karke years, months aur
            days mein result deta hai.
          </p>

          <p style={styles.text}>
            Aap ise date of birth age calculator,
            DOB age calculator, birthday age
            calculator ya age finder ke roop mein
            use kar sakte hain jab bhi aapko apni
            exact age jaldi calculate karni ho.
          </p>

          <h3 style={styles.heading}>
            Apni Exact Age Kaise Calculate Karein?
          </h3>

          <div style={styles.steps}>
            <Step
              n="01"
              title="Apni date of birth enter karein"
              text="Date picker se apni exact birth date select karein."
            />

            <Step
              n="02"
              title="Calculation date choose karein"
              text="Aaj ki date use karein ya kisi doosri date ko select karein."
            />

            <Step
              n="03"
              title="Apni age calculate karein"
              text="Meri Age Calculate Karein par tap karke complete age breakdown dekhein."
            />
          </div>

          <h3 style={styles.heading}>
            Ye Age Calculator Kya-Kya Batata Hai?
          </h3>

          <div style={styles.features}>
            <Feature text="Exact age years, months aur days mein" />
            <Feature text="Total age years mein" />
            <Feature text="Total age months mein" />
            <Feature text="Total age weeks mein" />
            <Feature text="Total age days mein" />
            <Feature text="Total age hours mein" />
            <Feature text="Total age minutes mein" />
            <Feature text="Total age seconds mein" />
            <Feature text="Next birthday date" />
            <Feature text="Birthday tak kitne din baaki hain" />
          </div>

          <h3 style={styles.heading}>
            Age Years, Months Aur Days Mein
          </h3>

          <p style={styles.text}>
            Calculator aapki chronological age ko
            years, months aur days ke format mein
            dikhata hai. Jaise sirf 25 years
            dikhane ke bajay result 25 years, 4
            months aur 12 days jaisi exact calendar
            age dikha sakta hai.
          </p>

          <h3 style={styles.heading}>
            Age Days, Weeks, Hours, Minutes Aur
            Seconds Mein
          </h3>

          <p style={styles.text}>
            Aap apni age ko total days, weeks,
            hours, minutes aur seconds mein bhi
            dekh sakte hain. Ye values aapko
            birth date se lekar ab tak ka detailed
            time measurement samajhne mein help
            karti hain.
          </p>

          <h3 style={styles.heading}>
            Kisi Specific Date Par Age Calculate
            Karein
          </h3>

          <p style={styles.text}>
            Aapko sirf current age calculate karne
            ki zaroorat nahi hai. Kisi past ya
            future date ko calculation date ke
            roop mein select karke dekh sakte hain
            ki us din aapki age kitni thi ya kitni
            hogi. Ye birthday planning, forms,
            records, eligibility checks aur
            date-related calculations ke liye
            useful ho sakta hai.
          </p>

          <h3 style={styles.heading}>
            Apni Next Birthday Kab Hai?
          </h3>

          <p style={styles.text}>
            Age calculate karne ke baad tool aapki
            next birthday date aur birthday tak
            kitne din baaki hain, ye bhi dikhata
            hai. Agar selected calculation date
            aapka birthday hai, to result mein
            birthday aaj hai dikhaya jayega.
          </p>

          <h3 style={styles.heading}>
            Kya Age Calculation Accurate Hai?
          </h3>

          <p style={styles.text}>
            Exact age result calendar-based
            calculation use karta hai. Sirf days ko
            365 se divide karne ke bajay different
            month lengths aur leap years ko
            calculation mein consider kiya jata
            hai.
          </p>

          <h3 style={styles.heading}>
            Kya Meri Date of Birth Store Hoti Hai?
          </h3>

          <p style={styles.text}>
            Ye calculator age calculation directly
            aapke browser mein perform karta hai.
            Is tool ke through aapki date of birth
            ko intentionally server par upload nahi
            kiya jata.
          </p>
        </section>

        <section style={styles.content}>
          <div style={styles.contentTag}>
            FREQUENTLY ASKED QUESTIONS
          </div>

          <h2 style={styles.contentTitle}>
            Age Calculator FAQ
          </h2>

          <Faq
            q="Main apni exact age kaise calculate karun?"
            a="Apni date of birth enter karein, calculation date choose karein aur Meri Age Calculate Karein par tap karein. Calculator aapki exact age years, months aur days mein dikhayega."
          />

          <Faq
            q="DOB se age kaise calculate karein?"
            a="Apni date of birth enter karein aur aaj ki date ya koi doosri calculation date select karein. Aapki age automatically calculate ho jayegi."
          />

          <Faq
            q="Kya main kisi aur date par apni age calculate kar sakta hoon?"
            a="Haan. Aap past ya future ki koi bhi calculation date select karke dekh sakte hain ki us specific date par aapki age kitni thi ya kitni hogi."
          />

          <Faq
            q="Kya age days, weeks, hours, minutes aur seconds mein dekh sakte hain?"
            a="Haan. Calculator total age ko days, weeks, months, hours, minutes aur seconds mein bhi dikhata hai, saath hi years, months aur days wali calendar age bhi deta hai."
          />

          <Faq
            q="Kya ye calculator next birthday batata hai?"
            a="Haan. Age calculate karne ke baad tool aapki next birthday date aur birthday tak kitne din baaki hain, ye dikhata hai."
          />

          <Faq
            q="Kya age calculator leap years ko support karta hai?"
            a="Haan. Calendar-based calculation leap years aur different month lengths ko consider karti hai."
          />

          <Faq
            q="Kya ye DOB age calculator ki tarah kaam karta hai?"
            a="Haan. Apni date of birth enter karke exact age calculate karein. Ye date of birth age calculator aur age finder dono ki tarah use kiya ja sakta hai."
          />

          <Faq
            q="Kya mobile par age calculator use kar sakte hain?"
            a="Haan. Ye calculator modern mobile aur desktop browsers par kaam karta hai, including iPhone, Android, Chrome, Safari, Firefox aur Edge."
          />

          <Faq
            q="Kya age calculator use karne ke liye account banana zaroori hai?"
            a="Nahi. Age calculate karne ke liye registration ya account ki zaroorat nahi hai."
          />
        </section>

        <section style={styles.related}>
          <div style={styles.contentTag}>
            MORE FREE TOOLS
          </div>

          <h2 style={styles.relatedTitle}>
            Aur Free Calculators
          </h2>

          <div style={styles.links}>
            <a
              href="/age-calculator"
              style={styles.link}
            >
              English Age Calculator →
            </a>

            <a
              href="/bmi-calculator"
              style={styles.link}
            >
              BMI Calculator →
            </a>

            <a
              href="/percentage-calculator"
              style={styles.link}
            >
              Percentage Calculator →
            </a>

            <a
              href="/discount-calculator"
              style={styles.link}
            >
              Discount Calculator →
            </a>

            <a
              href="/loan-emi-calculator"
              style={styles.link}
            >
              Loan EMI Calculator →
            </a>

            <a
              href="/"
              style={styles.link}
            >
              Saare Tools →
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: string;
  value: string;
  label: string;
}) {
  return (
    <div style={styles.stat}>
      <div style={styles.statIcon}>
        {icon}
      </div>

      <div style={styles.statValue}>
        {value}
      </div>

      <div style={styles.statLabel}>
        {label}
      </div>
    </div>
  );
}

function Info({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div style={styles.info}>
      <div style={styles.infoIcon}>
        {icon}
      </div>

      <div>
        <div style={styles.infoTitle}>
          {title}
        </div>

        <div style={styles.infoText}>
          {text}
        </div>
      </div>
    </div>
  );
}

function Step({
  n,
  title,
  text,
}: {
  n: string;
  title: string;
  text: string;
}) {
  return (
    <div style={styles.step}>
      <div style={styles.stepNumber}>
        {n}
      </div>

      <div>
        <div style={styles.stepTitle}>
          {title}
        </div>

        <div style={styles.stepText}>
          {text}
        </div>
      </div>
    </div>
  );
}

function Feature({
  text,
}: {
  text: string;
}) {
  return (
    <div style={styles.feature}>
      <span>✓</span>
      {text}
    </div>
  );
}

function Faq({
  q,
  a,
}: {
  q: string;
  a: string;
}) {
  return (
    <details style={styles.faq}>
      <summary
        style={styles.question}
      >
        <span>{q}</span>

        <span
          style={styles.plus}
        >
          +
        </span>
      </summary>

      <p style={styles.answer}>
        {a}
      </p>
    </details>
  );
}

const styles: Record<
  string,
  CSSProperties
> = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(180deg,#ffffff 0%,#fcf9fb 50%,#ffffff 100%)",
    color: "#18151a",
    fontFamily:
      '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',
  },

  header: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    background:
      "rgba(255,255,255,.94)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter:
      "blur(16px)",
    borderBottom:
      "1px solid #eee9ee",
  },

  headerInner: {
    width:
      "min(calc(100% - 28px),980px)",
    height: 58,
    margin: "auto",
    display: "flex",
    alignItems: "center",
    justifyContent:
      "space-between",
  },

  logo: {
    textDecoration: "none",
    color: "#18151a",
    fontSize: 20,
    fontWeight: 950,
    letterSpacing: "-1px",
  },

  pink: {
    color: "#e94f87",
  },

  back: {
    textDecoration: "none",
    color: "#746d76",
    fontSize: 11,
    fontWeight: 800,
  },

  main: {
    width:
      "min(calc(100% - 28px),980px)",
    margin: "auto",
    paddingBottom: 40,
  },

  hero: {
    textAlign: "center",
    padding: "31px 0 19px",
  },

  badge: {
    display: "inline-flex",
    padding: "6px 10px",
    borderRadius: 999,
    background: "#fff0f6",
    border:
      "1px solid #ffd7e6",
    color: "#d83f76",
    fontSize: 8.5,
    fontWeight: 950,
    letterSpacing: ".8px",
  },

  h1: {
    margin: "10px 0 7px",
    fontSize:
      "clamp(29px,7vw,47px)",
    lineHeight: 1.03,
    letterSpacing: "-1.7px",
    fontWeight: 950,
  },

  heroText: {
    maxWidth: 600,
    margin: "auto",
    color: "#777079",
    fontSize: 12,
    lineHeight: 1.65,
  },

  tool: {
    background: "#fff",
    border:
      "1px solid #eee9ee",
    borderRadius: 22,
    padding: 19,
    boxShadow:
      "0 15px 48px rgba(35,20,32,.07)",
  },

  toolHead: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems:
      "flex-start",
    gap: 10,
    marginBottom: 16,
  },

  miniPink: {
    color: "#e94f87",
    fontSize: 8,
    fontWeight: 950,
    letterSpacing: 1,
  },

  toolTitle: {
    margin: "2px 0 0",
    fontSize: 18,
    fontWeight: 950,
    letterSpacing: "-.4px",
  },

  private: {
    padding: "6px 9px",
    borderRadius: 999,
    background: "#faf8fa",
    border:
      "1px solid #eee9ee",
    color: "#777079",
    fontSize: 8.5,
    fontWeight: 800,
    whiteSpace: "nowrap",
  },

  inputs: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(260px,1fr))",
    gap: 11,
  },

  label: {
    display: "block",
    marginBottom: 5,
    color: "#4e4850",
    fontSize: 10,
    fontWeight: 850,
    lineHeight: 1.35,
  },

  input: {
    width: "100%",
    height: 45,
    boxSizing: "border-box",
    border:
      "1px solid #e1dce3",
    borderRadius: 11,
    background: "#fff",
    color: "#18151a",
    padding: "0 11px",
    fontSize: 12,
    fontWeight: 650,
    outline: "none",
    minWidth: 0,
  },

  error: {
    marginTop: 11,
    padding: "9px 11px",
    borderRadius: 10,
    background: "#fff2f2",
    border:
      "1px solid #ffdada",
    color: "#bf3e3e",
    fontSize: 10,
    fontWeight: 750,
  },

  buttons: {
    display: "flex",
    gap: 8,
    marginTop: 13,
  },

  calculate: {
    flex: 1,
    height: 45,
    border: 0,
    borderRadius: 11,
    background:
      "linear-gradient(135deg,#ed568c,#d93e76)",
    color: "#fff",
    fontSize: 11,
    fontWeight: 950,
    cursor: "pointer",
    boxShadow:
      "0 8px 20px rgba(233,79,135,.22)",
  },

  reset: {
    height: 45,
    padding: "0 17px",
    border:
      "1px solid #e8e2e8",
    borderRadius: 11,
    background: "#faf9fb",
    color: "#5f5861",
    fontSize: 10,
    fontWeight: 850,
    cursor: "pointer",
  },

  result: {
    marginTop: 17,
    paddingTop: 17,
    borderTop:
      "1px solid #eee9ee",
  },

  liveBadge: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
    padding: "7px 10px",
    borderRadius: 999,
    background: "#eafff3",
    border:
      "1px solid #b8f0cd",
    color: "#0a7a3d",
    fontSize: 9,
    fontWeight: 850,
  },

  liveDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#16c05a",
    display: "inline-block",
  } as CSSProperties,

  exactBox: {
    display: "flex",
    alignItems: "center",
    justifyContent:
      "space-between",
    gap: 10,
    padding: 14,
    borderRadius: 15,
    background:
      "linear-gradient(135deg,#fff2f7,#fffafd)",
    border:
      "1px solid #f6d9e5",
  },

  resultLabel: {
    color: "#d93e76",
    fontSize: 8,
    fontWeight: 950,
    letterSpacing: 1,
    marginBottom: 3,
  },

  exactAge: {
    color: "#211c21",
    fontSize:
      "clamp(20px,5vw,28px)",
    lineHeight: 1.15,
    fontWeight: 950,
    letterSpacing: "-.7px",
  },

  check: {
    width: 31,
    height: 31,
    flexShrink: 0,
    borderRadius: "50%",
    background: "#e94f87",
    color: "#fff",
    display: "grid",
    placeItems: "center",
    fontSize: 14,
    fontWeight: 950,
  },

  stats: {
    display: "grid",
    gridTemplateColumns:
      "repeat(4,minmax(0,1fr))",
    gap: 7,
    marginTop: 9,
  },

  stat: {
    minWidth: 0,
    padding: "10px 7px",
    border:
      "1px solid #eee9ee",
    borderRadius: 12,
    textAlign: "center",
    background: "#fff",
  },

  statIcon: {
    color: "#e94f87",
    fontSize: 11,
    height: 15,
  },

  statValue: {
    color: "#252027",
    fontSize:
      "clamp(11px,3vw,16px)",
    fontWeight: 950,
    lineHeight: 1.2,
    wordBreak: "break-word",
  },

  statLabel: {
    color: "#817a82",
    fontSize: 8,
    fontWeight: 750,
    lineHeight: 1.25,
    marginTop: 3,
  },

  birthday: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginTop: 9,
    padding: 12,
    borderRadius: 14,
    background: "#fff0f6",
    border:
      "1px solid #ffd8e7",
  },

  cake: {
    width: 33,
    height: 33,
    flexShrink: 0,
    borderRadius: 9,
    background: "#fff",
    display: "grid",
    placeItems: "center",
    fontSize: 16,
  },

  birthdayLabel: {
    color: "#d93e76",
    fontSize: 7.5,
    fontWeight: 950,
    letterSpacing: ".9px",
  },

  birthdayTitle: {
    color: "#211c21",
    fontSize: 12,
    fontWeight: 950,
    marginTop: 1,
  },

  birthdaySub: {
    color: "#756e76",
    fontSize: 9,
    marginTop: 1,
  },

  days: {
    marginLeft: "auto",
    whiteSpace: "nowrap",
    padding: "6px 8px",
    borderRadius: 999,
    background: "#fff",
    border:
      "1px solid #ffd5e5",
    color: "#d93e76",
    fontSize: 7.5,
    fontWeight: 950,
  },

  resultButtons: {
    display: "flex",
    gap: 7,
    marginTop: 8,
  },

  resultButton: {
    flex: 1,
    height: 37,
    border:
      "1px solid #e8e2e8",
    borderRadius: 10,
    background: "#fff",
    color: "#514a53",
    fontSize: 9.5,
    fontWeight: 850,
    cursor: "pointer",
  },

  benefits: {
    display: "grid",
    gridTemplateColumns:
      "repeat(3,minmax(0,1fr))",
    gap: 9,
    marginTop: 11,
  },

  info: {
    display: "flex",
    gap: 8,
    padding: 12,
    background: "#fff",
    border:
      "1px solid #eee9ee",
    borderRadius: 14,
  },

  infoIcon: {
    width: 28,
    height: 28,
    flexShrink: 0,
    borderRadius: 8,
    background: "#fff0f6",
    display: "grid",
    placeItems: "center",
    fontSize: 12,
  },

  infoTitle: {
    fontSize: 10,
    fontWeight: 900,
  },

  infoText: {
    color: "#817a82",
    fontSize: 8.5,
    lineHeight: 1.4,
    marginTop: 2,
  },

  content: {
    marginTop: 11,
    padding: 18,
    background: "#fff",
    border:
      "1px solid #eee9ee",
    borderRadius: 17,
  },

  contentTag: {
    color: "#e94f87",
    fontSize: 7.8,
    fontWeight: 950,
    letterSpacing: 1,
    marginBottom: 4,
  },

  contentTitle: {
    margin: 0,
    fontSize: 17,
    fontWeight: 950,
    letterSpacing: "-.3px",
  },

  text: {
    color: "#6e676f",
    fontSize: 10,
    lineHeight: 1.7,
    margin: "8px 0 0",
  },

  heading: {
    margin: "18px 0 7px",
    fontSize: 12.5,
    fontWeight: 950,
  },

  steps: {
    display: "grid",
    gap: 7,
  },

  step: {
    display: "flex",
    gap: 9,
    padding: 10,
    borderRadius: 10,
    background: "#faf9fb",
    border:
      "1px solid #f0ebf0",
  },

  stepNumber: {
    color: "#e94f87",
    fontSize: 8.5,
    fontWeight: 950,
  },

  stepTitle: {
    fontSize: 10,
    fontWeight: 900,
  },

  stepText: {
    color: "#817982",
    fontSize: 9,
    marginTop: 1,
  },

  features: {
    display: "grid",
    gridTemplateColumns:
      "repeat(2,minmax(0,1fr))",
    gap: 6,
  },

  feature: {
    display: "flex",
    gap: 6,
    color: "#5e575f",
    fontSize: 9,
  },

  faq: {
    padding: "11px 0",
    borderBottom:
      "1px solid #f0ebf0",
  },

  question: {
    display: "flex",
    justifyContent:
      "space-between",
    gap: 10,
    cursor: "pointer",
    color: "#292329",
    fontSize: 10,
    fontWeight: 850,
    listStyle: "none",
  },

  plus: {
    color: "#e94f87",
    fontSize: 15,
  },

  answer: {
    color: "#756e76",
    fontSize: 9.2,
    lineHeight: 1.6,
    margin: "6px 0 0",
  },

  related: {
    marginTop: 11,
    padding: 17,
    borderRadius: 17,
    border:
      "1px solid #f3dce6",
    background:
      "linear-gradient(135deg,#fff3f7,#fff)",
  },

  relatedTitle: {
    margin: 0,
    fontSize: 16,
    fontWeight: 950,
  },

  links: {
    display: "flex",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 10,
  },

  link: {
    textDecoration: "none",
    padding: "7px 9px",
    borderRadius: 999,
    background: "#fff",
    border:
      "1px solid #efdfe7",
    color: "#c63d70",
    fontSize: 8.5,
    fontWeight: 850,
  },
};
