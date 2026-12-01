"use client";

import {
  useMemo,
  useState,
  type CSSProperties,
} from "react";

type Mode = "loan" | "emi";
type TenureUnit = "years" | "months";

type Currency = {
  code: string;
  symbol: string;
  name: string;
};

const CURRENCIES: Currency[] = [
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
];

type LoanResult = {
  principal: number;
  emi: number;
  totalInterest: number;
  totalPayment: number;
  months: number;
  rate: number;
};

type EmiResult = {
  maxLoan: number;
  emi: number;
  totalInterest: number;
  totalPayment: number;
  months: number;
  rate: number;
};

type AmortizationRow = {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
};

function numberValue(value: string): number {
  if (!value.trim()) return 0;

  const parsed = Number(value);

  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

function formatMoney(
  value: number,
  currency: Currency,
  decimals = 0
): string {
  if (!Number.isFinite(value)) {
    return `${currency.symbol}0`;
  }

  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currency.code,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);
  } catch {
    return (
      currency.symbol +
      value.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    );
  }
}

/* -------------------------------------------------------
   STANDARD REDUCING-BALANCE EMI CALCULATION
------------------------------------------------------- */

function calculateLoan(
  principal: number,
  annualRate: number,
  months: number
): LoanResult | null {
  if (
    principal <= 0 ||
    annualRate < 0 ||
    months <= 0 ||
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(months)
  ) {
    return null;
  }

  const monthlyRate = annualRate / 100 / 12;

  let emi: number;

  if (monthlyRate === 0) {
    emi = principal / months;
  } else {
    const factor = Math.pow(1 + monthlyRate, months);

    emi =
      (principal * monthlyRate * factor) /
      (factor - 1);
  }

  const totalPayment = emi * months;
  const totalInterest = Math.max(
    0,
    totalPayment - principal
  );

  return {
    principal,
    emi,
    totalInterest,
    totalPayment,
    months,
    rate: annualRate,
  };
}

/* -------------------------------------------------------
   REVERSE EMI CALCULATOR
   EMI + RATE + TENURE -> MAXIMUM LOAN
------------------------------------------------------- */

function calculateMaxLoan(
  emi: number,
  annualRate: number,
  months: number
): EmiResult | null {
  if (
    emi <= 0 ||
    annualRate < 0 ||
    months <= 0 ||
    !Number.isFinite(emi) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(months)
  ) {
    return null;
  }

  const monthlyRate = annualRate / 100 / 12;

  let maxLoan: number;

  if (monthlyRate === 0) {
    maxLoan = emi * months;
  } else {
    const factor = Math.pow(1 + monthlyRate, months);

    maxLoan =
      (emi * (factor - 1)) /
      (monthlyRate * factor);
  }

  const totalPayment = emi * months;

  const totalInterest = Math.max(
    0,
    totalPayment - maxLoan
  );

  return {
    maxLoan,
    emi,
    totalInterest,
    totalPayment,
    months,
    rate: annualRate,
  };
}

/* -------------------------------------------------------
   AMORTIZATION SCHEDULE
------------------------------------------------------- */

function buildAmortization(
  principal: number,
  emi: number,
  rate: number,
  months: number
): AmortizationRow[] {
  const rows: AmortizationRow[] = [];

  let balance = principal;

  const monthlyRate = rate / 100 / 12;

  for (let month = 1; month <= months; month++) {
    const interest =
      monthlyRate > 0
        ? balance * monthlyRate
        : 0;

    let principalPart =
      monthlyRate === 0
        ? emi
        : emi - interest;

    if (month === months) {
      principalPart = balance;
    }

    const payment =
      principalPart + interest;

    balance = Math.max(
      0,
      balance - principalPart
    );

    rows.push({
      month,
      payment,
      principal: principalPart,
      interest,
      balance,
    });
  }

  return rows;
}

export default function LoanEMIHinglishClient() {
  const [mode, setMode] =
    useState<Mode>("loan");

  const [currency, setCurrency] =
    useState("INR");

  /* -------------------------------
     LOAN CALCULATOR
  -------------------------------- */

  const [amount, setAmount] =
    useState("500000");

  const [rate, setRate] =
    useState("9.5");

  const [tenure, setTenure] =
    useState("5");

  const [tenureUnit, setTenureUnit] =
    useState<TenureUnit>("years");

  const [extraPayment, setExtraPayment] =
    useState("0");

  /* -------------------------------
     EMI CALCULATOR
  -------------------------------- */

  const [emiAmount, setEmiAmount] =
    useState("10000");

  const [emiRate, setEmiRate] =
    useState("9.5");

  const [emiTenure, setEmiTenure] =
    useState("5");

  const [emiTenureUnit, setEmiTenureUnit] =
    useState<TenureUnit>("years");

  /* -------------------------------
     UI STATE
  -------------------------------- */

  const [showSchedule, setShowSchedule] =
    useState(false);

  const [copied, setCopied] =
    useState(false);

  const [notice, setNotice] =
    useState("");

  const selectedCurrency =
    CURRENCIES.find(
      (item) => item.code === currency
    ) ?? CURRENCIES[0];

  /* -------------------------------
     MONTH CALCULATIONS
  -------------------------------- */

  const loanMonths = Math.max(
    1,
    Math.round(
      tenureUnit === "years"
        ? numberValue(tenure) * 12
        : numberValue(tenure)
    )
  );

  const emiMonths = Math.max(
    1,
    Math.round(
      emiTenureUnit === "years"
        ? numberValue(emiTenure) * 12
        : numberValue(emiTenure)
    )
  );

  /* -------------------------------
     LIVE RESULTS
  -------------------------------- */

  const loanResult = useMemo(
    () =>
      calculateLoan(
        numberValue(amount),
        numberValue(rate),
        loanMonths
      ),
    [amount, rate, loanMonths]
  );

  const emiResult = useMemo(
    () =>
      calculateMaxLoan(
        numberValue(emiAmount),
        numberValue(emiRate),
        emiMonths
      ),
    [emiAmount, emiRate, emiMonths]
  );

  const activeResult =
    mode === "loan"
      ? loanResult
      : emiResult;

  /* -------------------------------
     VALIDATION
  -------------------------------- */

  const validationError =
    mode === "loan"
      ? numberValue(amount) <= 0
        ? "Loan amount zero se zyada enter karein."
        : numberValue(amount) > 1000000000000
        ? "Loan amount 1 trillion se kam enter karein."
        : numberValue(rate) < 0 ||
          numberValue(rate) > 100
        ? "Interest rate 0% se 100% ke beech enter karein."
        : numberValue(tenure) <= 0
        ? "Loan tenure zero se zyada enter karein."
        : loanMonths > 600
        ? "Loan tenure 50 years se zyada nahi ho sakta."
        : ""
      : numberValue(emiAmount) <= 0
      ? "Monthly EMI zero se zyada enter karein."
      : numberValue(emiAmount) >
        100000000000
      ? "Monthly EMI 100 billion se kam enter karein."
      : numberValue(emiRate) < 0 ||
        numberValue(emiRate) > 100
      ? "Interest rate 0% se 100% ke beech enter karein."
      : numberValue(emiTenure) <= 0
      ? "Tenure zero se zyada enter karein."
      : emiMonths > 600
      ? "Tenure 50 years se zyada nahi ho sakta."
      : "";

  /* -------------------------------
     AMORTIZATION
  -------------------------------- */

  const schedule = useMemo(() => {
    if (mode === "loan" && loanResult) {
      return buildAmortization(
        loanResult.principal,
        loanResult.emi,
        loanResult.rate,
        loanResult.months
      );
    }

    if (mode === "emi" && emiResult) {
      return buildAmortization(
        emiResult.maxLoan,
        emiResult.emi,
        emiResult.rate,
        emiResult.months
      );
    }

    return [];
  }, [
    mode,
    loanResult,
    emiResult,
  ]);

  /* -------------------------------
     PREPAYMENT SAVINGS
  -------------------------------- */

  const extra =
    numberValue(extraPayment);

  const prepayment = useMemo(() => {
    if (
      mode !== "loan" ||
      !loanResult ||
      extra <= 0
    ) {
      return null;
    }

    let balance =
      loanResult.principal;

    const monthlyRate =
      loanResult.rate / 100 / 12;

    let month = 0;
    let totalPaid = 0;

    while (
      balance > 0.01 &&
      month < 1200
    ) {
      month++;

      const interest =
        monthlyRate > 0
          ? balance * monthlyRate
          : 0;

      const normalPrincipal =
        monthlyRate === 0
          ? loanResult.emi
          : loanResult.emi -
            interest;

      let principalPaid =
        normalPrincipal + extra;

      let payment =
        loanResult.emi + extra;

      if (principalPaid >= balance) {
        principalPaid = balance;
        payment =
          balance + interest;
      }

      balance = Math.max(
        0,
        balance - principalPaid
      );

      totalPaid += payment;
    }

    const interestWithExtra =
      Math.max(
        0,
        totalPaid -
          loanResult.principal
      );

    return {
      newMonths: month,
      monthsSaved: Math.max(
        0,
        loanResult.months -
          month
      ),
      savedInterest: Math.max(
        0,
        loanResult.totalInterest -
          interestWithExtra
      ),
      totalPaid,
    };
  }, [
    mode,
    loanResult,
    extra,
  ]);

  /* -------------------------------
     PRINCIPAL / INTEREST SPLIT
  -------------------------------- */

  const principalAmount =
    mode === "loan" && loanResult
      ? loanResult.principal
      : emiResult
      ? emiResult.maxLoan
      : 0;

  const principalPercent =
    activeResult &&
    activeResult.totalPayment > 0
      ? (principalAmount /
          activeResult.totalPayment) *
        100
      : 0;

  const interestPercent =
    activeResult
      ? Math.max(
          0,
          100 - principalPercent
        )
      : 0;

  /* -------------------------------
     RESET
  -------------------------------- */

  const reset = () => {
    setAmount("500000");
    setRate("9.5");
    setTenure("5");
    setTenureUnit("years");

    setExtraPayment("0");

    setEmiAmount("10000");
    setEmiRate("9.5");
    setEmiTenure("5");
    setEmiTenureUnit("years");

    setCurrency("INR");

    setShowSchedule(false);
    setCopied(false);
    setNotice("");
  };

  /* -------------------------------
     COPY
  -------------------------------- */

  const copyResults = async () => {
    if (!activeResult) return;

    let text = "";

    if (
      mode === "loan" &&
      loanResult
    ) {
      text = [
        "Loan Calculator",
        "",
        `Loan Amount: ${formatMoney(
          loanResult.principal,
          selectedCurrency
        )}`,
        `Interest Rate: ${loanResult.rate}%`,
        `Tenure: ${loanResult.months} months`,
        `Monthly EMI: ${formatMoney(
          loanResult.emi,
          selectedCurrency
        )}`,
        `Total Interest: ${formatMoney(
          loanResult.totalInterest,
          selectedCurrency
        )}`,
        `Total Payment: ${formatMoney(
          loanResult.totalPayment,
          selectedCurrency
        )}`,
        "",
        "Calculated with thenexoratools.com",
      ].join("\n");
    }

    if (
      mode === "emi" &&
      emiResult
    ) {
      text = [
        "EMI Calculator",
        "",
        `Monthly EMI: ${formatMoney(
          emiResult.emi,
          selectedCurrency
        )}`,
        `Interest Rate: ${emiResult.rate}%`,
        `Tenure: ${emiResult.months} months`,
        `Maximum Loan Amount: ${formatMoney(
          emiResult.maxLoan,
          selectedCurrency
        )}`,
        `Total Interest: ${formatMoney(
          emiResult.totalInterest,
          selectedCurrency
        )}`,
        `Total Payment: ${formatMoney(
          emiResult.totalPayment,
          selectedCurrency
        )}`,
        "",
        "Calculated with thenexoratools.com",
      ].join("\n");
    }

    try {
      await navigator.clipboard.writeText(
        text
      );

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setNotice(
        "Copy is not available in this browser."
      );
    }
  };

  /* -------------------------------
     SHARE
  -------------------------------- */

  const share = async () => {
    const title =
      mode === "loan"
        ? "Loan Calculator"
        : "EMI Calculator";

    const text =
      mode === "loan"
        ? "Monthly EMI, total interest aur total repayment calculate karein."
        : "Apni affordable EMI ke basis par maximum loan amount estimate karein.";

    try {
      if (
        typeof navigator !== "undefined" &&
        navigator.share
      ) {
        await navigator.share({
          title,
          text,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(
          window.location.href
        );

        setNotice(
          "Tool link clipboard mein copy ho gaya."
        );

        window.setTimeout(() => {
          setNotice("");
        }, 1800);
      }
    } catch {
      // User cancelled sharing.
    }
  };

  /* -------------------------------
     STYLES
  -------------------------------- */

  const styles: Record<
    string,
    CSSProperties
  > = {
    page: {
      minHeight: "100vh",
      background:
        "linear-gradient(180deg,#f7f8fc 0%,#ffffff 48%,#f6f7fb 100%)",
      color: "#151827",
      fontFamily:
        "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif",
      paddingBottom: 45,
    },

    container: {
      width:
        "min(900px,calc(100% - 22px))",
      margin: "0 auto",
    },

    top: {
      padding: "15px 0 10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8,
    },

    brand: {
      fontSize: 17,
      fontWeight: 950,
      letterSpacing: "-.5px",
      textDecoration: "none",
      color: "#151827",
    },

    brandAccent: {
      color: "#6c5ce7",
    },

    topLink: {
      fontSize: 9,
      fontWeight: 850,
      color: "#667085",
      textDecoration: "none",
    },

    intro: {
      textAlign: "center",
      padding: "10px 4px 14px",
    },

    badge: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      padding: "5px 9px",
      borderRadius: 999,
      background: "#f1efff",
      color: "#604ff0",
      border: "1px solid #e4e0ff",
      fontSize: 8,
      fontWeight: 950,
      letterSpacing: ".5px",
    },

    h1: {
      margin: "8px 0 4px",
      fontSize:
        "clamp(25px,7vw,38px)",
      lineHeight: 1.05,
      letterSpacing: "-1.6px",
      fontWeight: 950,
    },

    subtitle: {
      maxWidth: 590,
      margin: "0 auto",
      color: "#667085",
      fontSize: 10,
      lineHeight: 1.55,
    },

    tabs: {
      display: "grid",
      gridTemplateColumns:
        "1fr 1fr",
      gap: 6,
      padding: 5,
      borderRadius: 15,
      background: "#eef0f5",
      marginBottom: 10,
    },

    tab: {
      border: 0,
      borderRadius: 11,
      padding: "11px 7px",
      background: "transparent",
      color: "#667085",
      fontSize: 10,
      fontWeight: 950,
      cursor: "pointer",
    },

    activeTab: {
      background: "#ffffff",
      color: "#5c4bdd",
      boxShadow:
        "0 3px 13px rgba(16,24,40,.08)",
    },

    card: {
      background: "#ffffff",
      border: "1px solid #e6e9ef",
      borderRadius: 18,
      padding: 15,
      marginBottom: 10,
      boxShadow:
        "0 6px 28px rgba(16,24,40,.035)",
    },

    cardTitle: {
      fontSize: 12,
      fontWeight: 950,
      marginBottom: 4,
    },

    mini: {
      color: "#98a2b3",
      fontSize: 8,
      fontWeight: 800,
      lineHeight: 1.5,
    },

    label: {
      display: "block",
      margin: "11px 0 4px",
      color: "#475467",
      fontSize: 8,
      fontWeight: 900,
      letterSpacing: ".4px",
      textTransform: "uppercase",
    },

    inputRow: {
      display: "grid",
      gridTemplateColumns:
        "minmax(0,1fr) 115px",
      gap: 6,
    },

    input: {
      width: "100%",
      height: 42,
      boxSizing: "border-box",
      border:
        "1px solid #dfe3e8",
      borderRadius: 10,
      background: "#fbfcfd",
      color: "#151827",
      padding: "0 11px",
      fontSize: 14,
      fontWeight: 800,
      outline: "none",
    },

    select: {
      width: "100%",
      height: 42,
      boxSizing: "border-box",
      border:
        "1px solid #dfe3e8",
      borderRadius: 10,
      background: "#fbfcfd",
      color: "#151827",
      padding: "0 8px",
      fontSize: 9,
      fontWeight: 850,
      outline: "none",
    },

    currencyRow: {
      display: "flex",
      gap: 5,
      overflowX: "auto",
      paddingBottom: 2,
    },

    currency: {
      flex: "0 0 auto",
      border:
        "1px solid #e4e7ec",
      background: "#f8fafc",
      color: "#475467",
      borderRadius: 9,
      minWidth: 55,
      height: 33,
      fontSize: 8,
      fontWeight: 900,
      cursor: "pointer",
    },

    error: {
      marginTop: 8,
      padding: "8px 10px",
      borderRadius: 9,
      background: "#fff4f2",
      border:
        "1px solid #ffd9d4",
      color: "#b42318",
      fontSize: 9,
      fontWeight: 750,
    },

    notice: {
      marginTop: 8,
      padding: "8px 10px",
      borderRadius: 9,
      background: "#effcf6",
      border:
        "1px solid #cceedd",
      color: "#087443",
      fontSize: 9,
      fontWeight: 750,
    },

    result: {
      marginBottom: 10,
      borderRadius: 18,
      padding: 15,
      background:
        "linear-gradient(135deg,#f1efff 0%,#f8f7ff 100%)",
      border:
        "1px solid #dfdcff",
    },

    resultLabel: {
      textAlign: "center",
      color: "#667085",
      fontSize: 8,
      fontWeight: 900,
      letterSpacing: ".7px",
    },

    emi: {
      textAlign: "center",
      marginTop: 2,
      color: "#5141d5",
      fontSize:
        "clamp(28px,8vw,43px)",
      lineHeight: 1.05,
      fontWeight: 950,
      letterSpacing: "-1.5px",
      fontVariantNumeric:
        "tabular-nums",
      overflowWrap: "anywhere",
    },

    perMonth: {
      textAlign: "center",
      color: "#667085",
      fontSize: 9,
      marginTop: 3,
    },

    stats: {
      display: "grid",
      gridTemplateColumns:
        "repeat(3,1fr)",
      gap: 6,
      marginTop: 10,
    },

    stat: {
      background: "#ffffff",
      border:
        "1px solid #e8e8f2",
      borderRadius: 10,
      padding: "8px 5px",
      textAlign: "center",
      minWidth: 0,
    },

    statLabel: {
      color: "#98a2b3",
      fontSize: 7,
      fontWeight: 900,
      textTransform: "uppercase",
    },

    statValue: {
      marginTop: 3,
      color: "#151827",
      fontSize: 10,
      fontWeight: 950,
      wordBreak: "break-word",
    },

    chart: {
      marginTop: 10,
    },

    bar: {
      display: "flex",
      height: 10,
      overflow: "hidden",
      borderRadius: 999,
      background: "#eaecf0",
    },

    principalBar: {
      background: "#6c5ce7",
    },

    interestBar: {
      background: "#c9c4ff",
    },

    legend: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 5,
      color: "#667085",
      fontSize: 7,
      fontWeight: 800,
    },

    resultActions: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap",
      marginTop: 10,
    },

    smallButton: {
      flex: 1,
      minWidth: 90,
      border:
        "1px solid #dfe3e8",
      background: "#ffffff",
      color: "#475467",
      borderRadius: 9,
      height: 34,
      fontSize: 8,
      fontWeight: 900,
      cursor: "pointer",
    },

    prepay: {
      marginTop: 10,
      padding: 12,
      borderRadius: 13,
      background: "#f0fdfa",
      border:
        "1px solid #c9f3ec",
    },

    prepayTitle: {
      fontSize: 10,
      fontWeight: 950,
      color: "#101828",
    },

    prepayText: {
      marginTop: 3,
      fontSize: 8,
      lineHeight: 1.55,
      color: "#667085",
    },

    saveValue: {
      marginTop: 7,
      fontSize: 18,
      fontWeight: 950,
      color: "#087f6b",
    },

    scheduleButton: {
      width: "100%",
      marginTop: 9,
      height: 36,
      border:
        "1px solid #dfe3e8",
      borderRadius: 9,
      background: "#ffffff",
      color: "#475467",
      fontSize: 8,
      fontWeight: 900,
      cursor: "pointer",
    },

    tableWrap: {
      marginTop: 9,
      overflowX: "auto",
      border:
        "1px solid #e7eaf0",
      borderRadius: 10,
    },

    table: {
      width: "100%",
      minWidth: 560,
      borderCollapse: "collapse",
      fontSize: 8,
    },

    th: {
      padding: 7,
      background: "#f8fafc",
      color: "#667085",
      textAlign: "right",
      borderBottom:
        "1px solid #e7eaf0",
      fontWeight: 900,
    },

    thFirst: {
      textAlign: "left",
    },

    td: {
      padding: 7,
      color: "#475467",
      textAlign: "right",
      borderBottom:
        "1px solid #f0f1f4",
      fontVariantNumeric:
        "tabular-nums",
    },

    tdFirst: {
      textAlign: "left",
      fontWeight: 800,
      color: "#151827",
    },

    infoTitle: {
      fontSize: 11,
      fontWeight: 950,
      marginBottom: 5,
    },

    paragraph: {
      fontSize: 9,
      lineHeight: 1.7,
      color: "#667085",
      margin: 0,
    },

    list: {
      margin: "7px 0 0",
      paddingLeft: 17,
      color: "#667085",
      fontSize: 9,
      lineHeight: 1.8,
    },

    formula: {
      marginTop: 12,
      padding: 10,
      borderRadius: 10,
      background: "#f8fafc",
      border:
        "1px solid #eaecf0",
    },

    formulaLabel: {
      fontSize: 8,
      fontWeight: 900,
      color: "#475467",
      marginBottom: 3,
    },

    formulaText: {
      fontSize: 10,
      fontWeight: 800,
      color: "#151827",
      wordBreak: "break-word",
    },

    formulaNote: {
      marginTop: 4,
      fontSize: 8,
      color: "#98a2b3",
    },

    faq: {
      border:
        "1px solid #e7eaf0",
      borderRadius: 11,
      padding: "9px 10px",
      background: "#fafbfc",
      marginTop: 6,
    },

    faqQuestion: {
      fontSize: 9,
      fontWeight: 900,
      color: "#151827",
      cursor: "pointer",
    },

    faqAnswer: {
      margin: "5px 0 0",
      fontSize: 8,
      lineHeight: 1.65,
      color: "#667085",
    },

    related: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6,
      marginTop: 8,
    },

    relatedLink: {
      display: "inline-flex",
      alignItems: "center",
      minHeight: 30,
      padding: "0 10px",
      borderRadius: 8,
      background: "#f5f3ff",
      border:
        "1px solid #e8e4ff",
      color: "#5c4bdd",
      textDecoration: "none",
      fontSize: 8,
      fontWeight: 850,
    },

    footer: {
      textAlign: "center",
      padding: "18px 0 0",
      color: "#98a2b3",
      fontSize: 8,
      lineHeight: 1.7,
    },
  };

  return (
    <main style={styles.page}>
      <div style={styles.container}>

        {/* HEADER */}

        <header style={styles.top}>
          <a
            href="/"
            style={styles.brand}
            aria-label="thenexoratools home"
          >
            thenexora
            <span style={styles.brandAccent}>
              tools
            </span>
          </a>

          <a
            href="/loan-emi-calculator"
            style={styles.topLink}
          >
            English Version →
          </a>
        </header>

        {/* HERO */}

        <section style={styles.intro}>
          <div style={styles.badge}>
            FREE • LOAN & EMI CALCULATOR
          </div>

          <h1 style={styles.h1}>
            {mode === "loan"
              ? "Loan Calculator – Apni EMI Calculate Karein"
              : "EMI Calculator – Maximum Loan Amount Estimate Karein"}
          </h1>

          <p style={styles.subtitle}>
            {mode === "loan"
              ? "Apni monthly EMI, total interest aur total repayment kuch seconds mein calculate karein."
              : "Aap jitni monthly EMI afford kar sakte hain, uske basis par maximum loan amount estimate karein."}
          </p>
        </section>

        {/* MODE SWITCHER */}

        <div style={styles.tabs}>
          <button
            type="button"
            onClick={() => {
              setMode("loan");
              setShowSchedule(false);
              setNotice("");
            }}
            style={{
              ...styles.tab,
              ...(mode === "loan"
                ? styles.activeTab
                : {}),
            }}
            aria-pressed={
              mode === "loan"
            }
          >
            🏦 Loan Calculator
          </button>

          <button
            type="button"
            onClick={() => {
              setMode("emi");
              setShowSchedule(false);
              setNotice("");
            }}
            style={{
              ...styles.tab,
              ...(mode === "emi"
                ? styles.activeTab
                : {}),
            }}
            aria-pressed={
              mode === "emi"
            }
          >
            📊 EMI Calculator
          </button>
        </div>

        {/* INPUT CARD */}

        <section style={styles.card}>
          <div style={styles.cardTitle}>
            {mode === "loan"
              ? "Loan Details"
              : "EMI Details"}
          </div>

          <div style={styles.mini}>
            {mode === "loan"
              ? "Loan amount, annual interest rate aur repayment period enter karein."
              : "Aap kitni monthly EMI pay kar sakte hain, annual interest rate aur repayment period enter karein."}
          </div>

          {mode === "loan" ? (
            <>
              <label
                htmlFor="loan-amount"
                style={styles.label}
              >
                Loan Amount
              </label>

              <div style={styles.inputRow}>
                <input
                  id="loan-amount"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={amount}
                  onChange={(e) =>
                    setAmount(
                      e.target.value
                    )
                  }
                  placeholder="500000"
                  style={styles.input}
                />

                <select
                  value={currency}
                  onChange={(e) =>
                    setCurrency(
                      e.target.value
                    )
                  }
                  style={styles.select}
                  aria-label="Currency"
                >
                  {CURRENCIES.map(
                    (item) => (
                      <option
                        key={
                          item.code
                        }
                        value={
                          item.code
                        }
                      >
                        {item.symbol}{" "}
                        {item.code}
                      </option>
                    )
                  )}
                </select>
              </div>

              <label
                htmlFor="loan-rate"
                style={styles.label}
              >
                Interest Rate (% per year)
              </label>

              <input
                id="loan-rate"
                type="number"
                min="0"
                max="100"
                step="0.01"
                inputMode="decimal"
                value={rate}
                onChange={(e) =>
                  setRate(
                    e.target.value
                  )
                }
                placeholder="9.5"
                style={styles.input}
              />

              <label
                htmlFor="loan-tenure"
                style={styles.label}
              >
                Loan Tenure
              </label>

              <div style={styles.inputRow}>
                <input
                  id="loan-tenure"
                  type="number"
                  min="0"
                  step="1"
                  inputMode="numeric"
                  value={tenure}
                  onChange={(e) =>
                    setTenure(
                      e.target.value
                    )
                  }
                  placeholder={
                    tenureUnit ===
                    "years"
                      ? "5"
                      : "60"
                  }
                  style={styles.input}
                />

                <select
                  value={
                    tenureUnit
                  }
                  onChange={(e) =>
                    setTenureUnit(
                      e.target
                        .value as TenureUnit
                    )
                  }
                  style={styles.select}
                >
                  <option value="years">
                    Years
                  </option>
                  <option value="months">
                    Months
                  </option>
                </select>
              </div>
            </>
          ) : (
            <>
              <label
                htmlFor="emi-amount"
                style={styles.label}
              >
                Monthly EMI You Can Pay
              </label>

              <div style={styles.inputRow}>
                <input
                  id="emi-amount"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={
                    emiAmount
                  }
                  onChange={(e) =>
                    setEmiAmount(
                      e.target.value
                    )
                  }
                  placeholder="10000"
                  style={styles.input}
                />

                <select
                  value={currency}
                  onChange={(e) =>
                    setCurrency(
                      e.target.value
                    )
                  }
                  style={styles.select}
                  aria-label="Currency"
                >
                  {CURRENCIES.map(
                    (item) => (
                      <option
                        key={
                          item.code
                        }
                        value={
                          item.code
                        }
                      >
                        {item.symbol}{" "}
                        {item.code}
                      </option>
                    )
                  )}
                </select>
              </div>

              <label
                htmlFor="emi-rate"
                style={styles.label}
              >
                Interest Rate (% per year)
              </label>

              <input
                id="emi-rate"
                type="number"
                min="0"
                max="100"
                step="0.01"
                inputMode="decimal"
                value={emiRate}
                onChange={(e) =>
                  setEmiRate(
                    e.target.value
                  )
                }
                placeholder="9.5"
                style={styles.input}
              />

              <label
                htmlFor="emi-tenure"
                style={styles.label}
              >
                Repayment Tenure
              </label>

              <div style={styles.inputRow}>
                <input
                  id="emi-tenure"
                  type="number"
                  min="0"
                  step="1"
                  inputMode="numeric"
                  value={
                    emiTenure
                  }
                  onChange={(e) =>
                    setEmiTenure(
                      e.target.value
                    )
                  }
                  placeholder={
                    emiTenureUnit ===
                    "years"
                      ? "5"
                      : "60"
                  }
                  style={styles.input}
                />

                <select
                  value={
                    emiTenureUnit
                  }
                  onChange={(e) =>
                    setEmiTenureUnit(
                      e.target
                        .value as TenureUnit
                    )
                  }
                  style={styles.select}
                >
                  <option value="years">
                    Years
                  </option>
                  <option value="months">
                    Months
                  </option>
                </select>
              </div>
            </>
          )}

          {/* CURRENCY */}

          <div
            style={{
              marginTop: 10,
            }}
          >
            <div
              style={{
                ...styles.mini,
                marginBottom: 5,
              }}
            >
              Currency
            </div>

            <div
              style={
                styles.currencyRow
              }
            >
              {CURRENCIES.map(
                (item) => {
                  const active =
                    item.code ===
                    currency;

                  return (
                    <button
                      key={
                        item.code
                      }
                      type="button"
                      onClick={() =>
                        setCurrency(
                          item.code
                        )
                      }
                      style={{
                        ...styles.currency,
                        border: active
                          ? "1px solid #6c5ce7"
                          : "1px solid #e4e7ec",
                        background:
                          active
                            ? "#f1efff"
                            : "#f8fafc",
                        color:
                          active
                            ? "#604ff0"
                            : "#475467",
                      }}
                    >
                      {item.symbol}{" "}
                      {item.code}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {validationError && (
            <div
              role="alert"
              style={styles.error}
            >
              {validationError}
            </div>
          )}

          {notice && (
            <div
              role="status"
              style={styles.notice}
            >
              {notice}
            </div>
          )}
        </section>

        {/* RESULT */}

        {activeResult &&
          !validationError && (
            <section
              style={styles.result}
              aria-live="polite"
            >
              <div
                style={
                  styles.resultLabel
                }
              >
                {mode === "loan"
                  ? "ESTIMATED MONTHLY EMI"
                  : "ESTIMATED MAXIMUM LOAN"}
              </div>

              <div
                style={styles.emi}
              >
                {mode === "loan" &&
                loanResult
                  ? formatMoney(
                      loanResult.emi,
                      selectedCurrency
                    )
                  : emiResult
                  ? formatMoney(
                      emiResult.maxLoan,
                      selectedCurrency
                    )
                  : formatMoney(
                      0,
                      selectedCurrency
                    )}
              </div>

              <div
                style={
                  styles.perMonth
                }
              >
                {mode === "loan"
                  ? "per month"
                  : `Aapki ${formatMoney(
                      emiResult
                        ? emiResult.emi
                        : 0,
                      selectedCurrency
                    )} monthly EMI ke basis par`}
              </div>

              {/* STATS */}

              <div
                style={styles.stats}
              >
                <div
                  style={styles.stat}
                >
                  <div
                    style={
                      styles.statLabel
                    }
                  >
                    {mode ===
                    "loan"
                      ? "Principal"
                      : "Loan Amount"}
                  </div>

                  <div
                    style={
                      styles.statValue
                    }
                  >
                    {formatMoney(
                      principalAmount,
                      selectedCurrency
                    )}
                  </div>
                </div>

                <div
                  style={styles.stat}
                >
                  <div
                    style={
                      styles.statLabel
                    }
                  >
                    Interest
                  </div>

                  <div
                    style={
                      styles.statValue
                    }
                  >
                    {formatMoney(
                      activeResult.totalInterest,
                      selectedCurrency
                    )}
                  </div>
                </div>

                <div
                  style={styles.stat}
                >
                  <div
                    style={
                      styles.statLabel
                    }
                  >
                    Total Payment
                  </div>

                  <div
                    style={
                      styles.statValue
                    }
                  >
                    {formatMoney(
                      activeResult.totalPayment,
                      selectedCurrency
                    )}
                  </div>
                </div>
              </div>

              {/* PAYMENT BREAKDOWN */}

              <div
                style={styles.chart}
              >
                <div
                  style={styles.bar}
                >
                  <div
                    style={{
                      ...styles.principalBar,
                      width: `${Math.max(
                        0,
                        Math.min(
                          100,
                          principalPercent
                        )
                      )}%`,
                    }}
                  />

                  <div
                    style={{
                      ...styles.interestBar,
                      width: `${Math.max(
                        0,
                        Math.min(
                          100,
                          interestPercent
                        )
                      )}%`,
                    }}
                  />
                </div>

                <div
                  style={
                    styles.legend
                  }
                >
                  <span>
                    Principal{" "}
                    {principalPercent.toFixed(
                      1
                    )}
                    %
                  </span>

                  <span>
                    Interest{" "}
                    {interestPercent.toFixed(
                      1
                    )}
                    %
                  </span>
                </div>
              </div>

              {/* ACTIONS */}

              <div
                style={
                  styles.resultActions
                }
              >
                <button
                  type="button"
                  onClick={
                    copyResults
                  }
                  style={
                    styles.smallButton
                  }
                >
                  {copied
                    ? "✓ Copied"
                    : "Copy Results"}
                </button>

                <button
                  type="button"
                  onClick={
                    share
                  }
                  style={
                    styles.smallButton
                  }
                >
                  Share
                </button>

                <button
                  type="button"
                  onClick={
                    reset
                  }
                  style={
                    styles.smallButton
                  }
                >
                  Reset
                </button>
              </div>

              {/* PREPAYMENT */}

              {mode === "loan" && (
                <div
                  style={
                    styles.prepay
                  }
                >
                  <div
                    style={
                      styles.prepayTitle
                    }
                  >
                    Monthly Prepayment Savings
                  </div>

                  <div
                    style={
                      styles.prepayText
                    }
                  >
                    Har month extra amount
                    pay karke possible
                    interest aur tenure
                    savings estimate karein.
                  </div>

                  <input
                    type="number"
                    min="0"
                    step="any"
                    inputMode="decimal"
                    value={
                      extraPayment
                    }
                    onChange={(e) =>
                      setExtraPayment(
                        e.target
                          .value
                      )
                    }
                    placeholder="Example: 2000"
                    style={{
                      ...styles.input,
                      marginTop: 8,
                      background:
                        "#ffffff",
                    }}
                    aria-label="Extra monthly payment"
                  />

                  {prepayment &&
                    extra > 0 && (
                      <>
                        <div
                          style={
                            styles.saveValue
                          }
                        >
                          Save{" "}
                          {formatMoney(
                            prepayment.savedInterest,
                            selectedCurrency
                          )}
                        </div>

                        <div
                          style={
                            styles.prepayText
                          }
                        >
                          Estimated interest
                          savings. Aapka loan{" "}
                          <b>
                            {
                              prepayment.monthsSaved
                            }{" "}
                            month
                            {prepayment.monthsSaved !==
                            1
                              ? "s"
                              : ""}{" "}
                            pehle complete ho
                            sakta hai.
                          </b>
                        </div>
                      </>
                    )}
                </div>
              )}

              {/* EMI MODE TIP */}

              {mode === "emi" &&
                emiResult && (
                  <div
                    style={
                      styles.prepay
                    }
                  >
                    <div
                      style={
                        styles.prepayTitle
                      }
                    >
                      EMI Affordable Rakhein
                    </div>

                    <div
                      style={
                        styles.prepayText
                      }
                    >
                      Same rate aur tenure
                      par higher monthly EMI
                      generally larger loan
                      amount allow karti hai.
                      Longer tenure monthly
                      EMI ko kam kar sakta hai,
                      lekin total interest
                      badh sakta hai.
                    </div>
                  </div>
                )}

              {/* SCHEDULE */}

              <button
                type="button"
                onClick={() =>
                  setShowSchedule(
                    (value) =>
                      !value
                  )
                }
                style={
                  styles.scheduleButton
                }
              >
                {showSchedule
                  ? "Amortization Schedule Chhupayein"
                  : "Amortization Schedule Dekhein"}
              </button>

              {showSchedule && (
                <div
                  style={
                    styles.tableWrap
                  }
                >
                  <table
                    style={
                      styles.table
                    }
                  >
                    <thead>
                      <tr>
                        <th
                          style={{
                            ...styles.th,
                            ...styles.thFirst,
                          }}
                        >
                          Month
                        </th>

                        <th
                          style={
                            styles.th
                          }
                        >
                          Payment
                        </th>

                        <th
                          style={
                            styles.th
                          }
                        >
                          Principal
                        </th>

                        <th
                          style={
                            styles.th
                          }
                        >
                          Interest
                        </th>

                        <th
                          style={
                            styles.th
                          }
                        >
                          Balance
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {schedule
                        .slice(
                          0,
                          120
                        )
                        .map(
                          (
                            row
                          ) => (
                            <tr
                              key={
                                row.month
                              }
                            >
                              <td
                                style={{
                                  ...styles.td,
                                  ...styles.tdFirst,
                                }}
                              >
                                {
                                  row.month
                                }
                              </td>

                              <td
                                style={
                                  styles.td
                                }
                              >
                                {formatMoney(
                                  row.payment,
                                  selectedCurrency
                                )}
                              </td>

                              <td
                                style={
                                  styles.td
                                }
                              >
                                {formatMoney(
                                  row.principal,
                                  selectedCurrency
                                )}
                              </td>

                              <td
                                style={
                                  styles.td
                                }
                              >
                                {formatMoney(
                                  row.interest,
                                  selectedCurrency
                                )}
                              </td>

                              <td
                                style={
                                  styles.td
                                }
                              >
                                {formatMoney(
                                  row.balance,
                                  selectedCurrency
                                )}
                              </td>
                            </tr>
                          )
                        )}
                    </tbody>
                  </table>

                  {schedule.length >
                    120 && (
                    <div
                      style={{
                        padding:
                          "8px 10px",
                        color:
                          "#98a2b3",
                        fontSize: 8,
                      }}
                    >
                      Compact view ke liye
                      first 120 months
                      dikhaye ja rahe hain.
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

        {/* HOW IT WORKS */}

        <section
          style={styles.card}
        >
          <div
            style={
              styles.infoTitle
            }
          >
            {mode === "loan"
              ? "Loan Calculator: Kaise Kaam Karta Hai?"
              : "EMI Calculator: Kaise Kaam Karta Hai?"}
          </div>

          <p
            style={
              styles.paragraph
            }
          >
            {mode === "loan"
              ? "Loan amount, annual interest rate aur repayment period enter karein. Calculator standard reducing-balance EMI formula ka use karke monthly EMI, total interest aur total repayment estimate karta hai."
              : "Aap jitni monthly EMI afford kar sakte hain, annual interest rate aur repayment period enter karein. Calculator in values ke basis par maximum loan amount estimate karta hai."}
          </p>

          <div
            style={
              styles.formula
            }
          >
            <div
              style={
                styles.formulaLabel
              }
            >
              {mode === "loan"
                ? "STANDARD EMI FORMULA"
                : "REVERSE EMI FORMULA"}
            </div>

            <div
              style={
                styles.formulaText
              }
            >
              {mode === "loan"
                ? "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)"
                : "P = EMI × ((1 + r)ⁿ − 1) ÷ (r × (1 + r)ⁿ)"}
            </div>

            <div
              style={
                styles.formulaNote
              }
            >
              P = principal • r =
              monthly interest rate •
              n = monthly payments ki
              total number
            </div>
          </div>
        </section>

        {/* STEPS */}

        <section
          style={styles.card}
        >
          <div
            style={
              styles.infoTitle
            }
          >
            {mode === "loan"
              ? "Loan EMI Calculate Kaise Karein?"
              : "Maximum Loan Amount Estimate Kaise Karein?"}
          </div>

          <ol
            style={styles.list}
          >
            {mode === "loan" ? (
              <>
                <li>
                  Apna loan amount enter
                  karein.
                </li>

                <li>
                  Annual interest rate
                  enter karein.
                </li>

                <li>
                  Repayment tenure ko
                  years ya months mein
                  select karein.
                </li>

                <li>
                  Monthly EMI, total
                  interest aur total
                  repayment dekhein.
                </li>
              </>
            ) : (
              <>
                <li>
                  Jitni monthly EMI aap
                  comfortably pay kar sakte
                  hain, woh enter karein.
                </li>

                <li>
                  Annual interest rate
                  enter karein.
                </li>

                <li>
                  Repayment tenure select
                  karein.
                </li>

                <li>
                  Estimated maximum loan
                  amount dekhein.
                </li>
              </>
            )}
          </ol>
        </section>

        {/* FEATURES */}

        <section
          style={styles.card}
        >
          <div
            style={
              styles.infoTitle
            }
          >
            Is Loan EMI Calculator Ka Use Kyun Karein?
          </div>

          <ul
            style={styles.list}
          >
            <li>
              Browser mein fast
              calculations.
            </li>

            <li>
              Registration ki zarurat nahi.
            </li>

            <li>
              Loan aur reverse EMI dono
              calculation modes.
            </li>

            <li>
              INR, USD, EUR, GBP, CAD,
              AUD aur JPY support.
            </li>

            <li>
              Repayment period years ya
              months mein enter kar sakte
              hain.
            </li>

            <li>
              Monthly EMI, interest aur
              total repayment ek saath
              dekh sakte hain.
            </li>

            <li>
              Optional amortization
              schedule.
            </li>

            <li>
              Optional monthly prepayment
              savings estimate.
            </li>

            <li>
              Phone, tablet aur desktop
              par mobile-friendly design.
            </li>
          </ul>
        </section>

        {/* LOAN VS EMI */}

        <section
          style={styles.card}
        >
          <div
            style={
              styles.infoTitle
            }
          >
            Loan Calculator vs EMI Calculator
          </div>

          <div
            style={{
              display:
                "grid",
              gridTemplateColumns:
                "1fr 1fr",
              gap: 7,
              marginTop: 8,
            }}
          >
            <div
              style={{
                padding: 10,
                borderRadius: 11,
                background:
                  "#f8f7ff",
                border:
                  "1px solid #e8e4ff",
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  fontWeight: 950,
                  color:
                    "#5141d5",
                  marginBottom: 4,
                }}
              >
                LOAN CALCULATOR
              </div>

              <div
                style={{
                  fontSize: 8,
                  lineHeight: 1.6,
                  color:
                    "#667085",
                }}
              >
                Aapko loan amount pata
                hai aur aap monthly EMI
                calculate karna chahte
                hain.
              </div>
            </div>

            <div
              style={{
                padding: 10,
                borderRadius: 11,
                background:
                  "#f8f7ff",
                border:
                  "1px solid #e8e4ff",
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  fontWeight: 950,
                  color:
                    "#5141d5",
                  marginBottom: 4,
                }}
              >
                EMI CALCULATOR
              </div>

              <div
                style={{
                  fontSize: 8,
                  lineHeight: 1.6,
                  color:
                    "#667085",
                }}
              >
                Aapko affordable monthly
                EMI pata hai aur aap uske
                basis par maximum loan
                amount estimate karna
                chahte hain.
              </div>
            </div>
          </div>
        </section>

        {/* SEO CONTENT */}

        <section
          style={styles.card}
        >
          <div
            style={
              styles.infoTitle
            }
          >
            Loan EMI Calculator Online
          </div>

          <p style={styles.paragraph}>
            Is free Loan EMI Calculator se aap apni
            monthly EMI, total interest aur total loan
            payment calculate kar sakte hain. Loan amount,
            annual interest rate aur repayment tenure enter
            karke EMI estimate karein. Agar aapko apni
            affordable monthly EMI pata hai, to EMI
            Calculator mode se maximum loan amount bhi
            estimate kar sakte hain.
          </p>

          <h2
            style={{
              fontSize: 14,
              margin: "18px 0 5px",
              fontWeight: 950,
            }}
          >
            Loan EMI Calculator Kya Hai?
          </h2>

          <p style={styles.paragraph}>
            Loan EMI Calculator ek online tool hai jo loan
            ke monthly payment ko estimate karta hai. Isme
            loan amount, interest rate aur loan tenure ke
            basis par EMI calculate hoti hai. Saath mein
            total interest aur total repayment bhi dekha ja
            sakta hai. Ye home loan, car loan, personal loan
            aur similar reducing-balance loans ke liye useful
            ho sakta hai.
          </p>

          <h2
            style={{
              fontSize: 14,
              margin: "18px 0 5px",
              fontWeight: 950,
            }}
          >
            Home Loan EMI Calculator
          </h2>

          <p style={styles.paragraph}>
            Home loan lene se pehle expected loan amount,
            annual interest rate aur repayment tenure enter
            karke monthly home loan EMI ka estimate nikala ja
            sakta hai. Different tenure compare karke aap
            dekh sakte hain ki monthly EMI aur total interest
            kis tarah change ho sakte hain. Final EMI lender
            ke actual terms par depend karegi.
          </p>

          <h2
            style={{
              fontSize: 14,
              margin: "18px 0 5px",
              fontWeight: 950,
            }}
          >
            Car Loan EMI Calculator
          </h2>

          <p style={styles.paragraph}>
            Car ya vehicle loan ke liye loan amount, annual
            interest rate aur repayment period enter karein.
            Calculator estimated monthly car loan EMI, total
            interest aur total repayment show karta hai. Isse
            aap different loan amounts aur tenure ko compare
            kar sakte hain.
          </p>

          <h2
            style={{
              fontSize: 14,
              margin: "18px 0 5px",
              fontWeight: 950,
            }}
          >
            Personal Loan EMI Calculator
          </h2>

          <p style={styles.paragraph}>
            Personal loan ke liye bhi isi calculator ka use
            kiya ja sakta hai. Jitna amount borrow karna hai,
            uska interest rate aur expected tenure enter karke
            monthly personal loan EMI aur total interest ka
            estimate dekhein.
          </p>

          <h2
            style={{
              fontSize: 14,
              margin: "18px 0 5px",
              fontWeight: 950,
            }}
          >
            EMI Kaise Calculate Karein?
          </h2>

          <p style={styles.paragraph}>
            Standard reducing-balance EMI calculation mein
            principal loan amount, monthly interest rate aur
            total monthly payments ka use hota hai. Calculator
            in values ko use karke estimated EMI calculate
            karta hai.
          </p>

          <div style={styles.formula}>
            <div style={styles.formulaLabel}>
              STANDARD EMI FORMULA
            </div>

            <div style={styles.formulaText}>
              EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)
            </div>

            <div style={styles.formulaNote}>
              P = principal loan amount • r = monthly
              interest rate • n = total monthly payments
            </div>
          </div>

          <h2
            style={{
              fontSize: 14,
              margin: "18px 0 5px",
              fontWeight: 950,
            }}
          >
            EMI, Interest Aur Total Payment Mein Difference
          </h2>

          <p style={styles.paragraph}>
            EMI woh amount hai jo loan ke against har month
            pay kiya jata hai. Interest loan lene ki cost hoti
            hai jo outstanding balance par calculate hoti hai.
            Complete tenure ke dauran total payment generally
            principal aur total interest ka combination hota
            hai, calculator ke assumptions ke according.
          </p>

          <h2
            style={{
              fontSize: 14,
              margin: "18px 0 5px",
              fontWeight: 950,
            }}
          >
            Loan Tenure Ka EMI Par Kya Effect Hota Hai?
          </h2>

          <p style={styles.paragraph}>
            Loan tenure repayment ka total time hota hai.
            Generally longer tenure se monthly EMI kam ho
            sakti hai, lekin loan zyada time tak outstanding
            rehne ke karan total interest badh sakta hai.
            Shorter tenure mein EMI comparatively higher ho
            sakti hai, lekin total interest lower ho sakta hai,
            same rate aur principal ki assumptions par.
          </p>

          <h2
            style={{
              fontSize: 14,
              margin: "18px 0 5px",
              fontWeight: 950,
            }}
          >
            EMI Se Maximum Loan Amount Kaise Calculate Karein?
          </h2>

          <p style={styles.paragraph}>
            Agar aapko pata hai ki aap har month maximum kitni
            EMI pay kar sakte hain, to EMI Calculator mode use
            karein. Monthly EMI, annual interest rate aur
            repayment tenure enter karein. Calculator reverse
            EMI calculation ke through us EMI ke basis par
            estimated maximum loan amount calculate karta hai.
          </p>

          <h2
            style={{
              fontSize: 14,
              margin: "18px 0 5px",
              fontWeight: 950,
            }}
          >
            Loan Amortization Schedule Kya Hai?
          </h2>

          <p style={styles.paragraph}>
            Amortization schedule month-by-month loan payment
            ka breakdown dikhata hai. Isme payment, principal,
            interest aur remaining balance show kiya jata hai.
            Isse samajhne mein help mil sakti hai ki loan
            tenure ke different stages par payment ka kitna
            part principal aur interest ki taraf ja raha hai.
          </p>

          <h2
            style={{
              fontSize: 14,
              margin: "18px 0 5px",
              fontWeight: 950,
            }}
          >
            Loan Prepayment Se Interest Kaise Bach Sakta Hai?
          </h2>

          <p style={styles.paragraph}>
            Agar loan ke principal par extra payment ki jaye,
            to outstanding balance faster reduce ho sakta hai.
            Is calculator mein additional monthly payment enter
            karke possible interest savings aur repayment time
            mein possible reduction ka estimate dekha ja sakta
            hai. Actual prepayment charges aur lender rules
            alag ho sakte hain.
          </p>

          <h2
            style={{
              fontSize: 14,
              margin: "18px 0 5px",
              fontWeight: 950,
            }}
          >
            Kya Loan EMI Calculator Accurate Hai?
          </h2>

          <p style={styles.paragraph}>
            Calculator standard reducing-balance mathematical
            formula ke basis par result calculate karta hai.
            Lekin actual lender EMI different ho sakti hai,
            kyunki processing fees, taxes, insurance, rate
            changes, rounding, prepayment conditions aur
            lender-specific terms result ko affect kar sakte
            hain. Isliye result ko planning estimate samjhein,
            final lender quotation nahi.
          </p>
        </section>

        {/* FAQ */}

        <section
          style={styles.card}
        >
          <div
            style={
              styles.infoTitle
            }
          >
            Loan EMI Calculator FAQs
          </div>

          {(
            [
              [
                "EMI kya hoti hai?",
                "EMI ka full form Equated Monthly Instalment hai. Ye loan ko selected repayment period mein pay karne ke liye regular monthly payment hoti hai, jisme principal aur interest dono include ho sakte hain.",
              ],
              [
                "EMI kaise calculate hoti hai?",
                "EMI standard reducing-balance formula se calculate hoti hai. Isme principal loan amount, monthly interest rate aur total monthly payments ka use hota hai.",
              ],
              [
                "Kya ye home loan, car loan aur personal loan ke liye use kar sakte hain?",
                "Haan. Jab loan amount, interest rate aur repayment tenure available ho, tab calculator ko home loan, car loan, personal loan aur similar loans ke estimate ke liye use kiya ja sakta hai.",
              ],
              [
                "0% interest rate par kya hoga?",
                "0% interest par principal amount selected monthly payments mein equally divide hota hai, kyunki interest component zero hota hai.",
              ],
              [
                "Kya EMI se maximum loan amount calculate kar sakte hain?",
                "Haan. EMI Calculator mode mein affordable monthly EMI, interest rate aur tenure enter karke estimated maximum loan amount calculate kiya ja sakta hai.",
              ],
              [
                "Kya longer tenure se EMI kam hoti hai?",
                "Generally haan. Longer tenure monthly EMI ko reduce kar sakta hai, lekin total interest zyada ho sakta hai kyunki loan longer period tak outstanding rehta hai.",
              ],
              [
                "Kya loan prepayment savings estimate kar sakte hain?",
                "Haan. Loan Calculator mode mein extra monthly payment enter karke possible interest savings aur loan kitne months pehle complete ho sakta hai, iska estimate dekha ja sakta hai.",
              ],
              [
                "Kya calculator ka result lender ke final result ki guarantee hai?",
                "Nahi. Ye mathematical estimates hain. Actual lender calculation fees, taxes, insurance, interest-rate changes, rounding aur lender-specific terms ki wajah se different ho sakti hai.",
              ],
              [
                "Kya mobile par Loan EMI Calculator use kar sakte hain?",
                "Haan. Calculator modern mobile browsers, tablets aur desktop devices par use karne ke liye designed hai.",
              ],
              [
                "Kya calculator use karne ke liye account banana padega?",
                "Nahi. Displayed calculations perform karne ke liye account ya phone number ki requirement nahi hai.",
              ],
            ] as [
              string,
              string
            ][]
          ).map(
            ([
              question,
              answer,
            ]) => (
              <details
                key={question}
                style={
                  styles.faq
                }
              >
                <summary
                  style={
                    styles.faqQuestion
                  }
                >
                  {question}
                </summary>

                <p
                  style={
                    styles.faqAnswer
                  }
                >
                  {answer}
                </p>
              </details>
            )
          )}
        </section>

        {/* PRIVACY / DISCLAIMER */}

        <section
          style={styles.card}
        >
          <div
            style={
              styles.infoTitle
            }
          >
            Calculation & Privacy
          </div>

          <p
            style={
              styles.paragraph
            }
          >
            Calculator displayed mathematical
            calculations browser mein perform
            karta hai aur account ya phone
            number ki requirement nahi hai.
            Kisi bhi online calculator mein
            confidential banking credentials,
            account numbers ya sensitive
            financial information enter na
            karein.
          </p>

          <p
            style={{
              ...styles.paragraph,
              marginTop: 8,
            }}
          >
            Results planning aur informational
            purpose ke liye estimates hain.
            Actual loan terms, fees, interest
            calculation aur approval criteria
            lender aur applicable loan agreement
            par depend karte hain.
          </p>
        </section>

        {/* RELATED TOOLS */}

        <section
          style={styles.card}
        >
          <div
            style={
              styles.infoTitle
            }
          >
            Related Calculators
          </div>

          <div
            style={
              styles.related
            }
          >
            <a
              href="/percentage-calculator"
              style={
                styles.relatedLink
              }
            >
              Percentage Calculator
            </a>

            <a
              href="/discount-calculator"
              style={
                styles.relatedLink
              }
            >
              Discount Calculator
            </a>

            <a
              href="/tip-calculator"
              style={
                styles.relatedLink
              }
            >
              Tip Calculator
            </a>

            <a
              href="/age-calculator"
              style={
                styles.relatedLink
              }
            >
              Age Calculator
            </a>

            <a
              href="/bmi-calculator"
              style={
                styles.relatedLink
              }
            >
              BMI Calculator
            </a>

            <a
              href="/loan-emi-calculator"
              style={
                styles.relatedLink
              }
            >
              English Loan EMI Calculator →
            </a>

            <a
              href="/"
              style={
                styles.relatedLink
              }
            >
              All Tools →
            </a>
          </div>
        </section>

        <footer style={styles.footer}>
          Loan EMI Calculator • Hinglish Version •
          thenexoratools.com
        </footer>
      </div>
    </main>
  );
}
