
"use client";
import { useMemo, useState } from "react";

type Item = { id: number; name: string; qty: number; price: number };
type Business = { name: string; email: string; phone: string; address: string; gst: string };
type Customer = { name: string; email: string; address: string };

const CURRENCIES = [
  { code: "INR", symbol: "₹" },
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "GBP", symbol: "£" },
  { code: "CAD", symbol: "C$" },
  { code: "AUD", symbol: "A$" },
];

function formatDate(date: string) {
  if (!date) return "";
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function makeInvoiceNumber() {
  return `INV-${String(Date.now()).slice(-6)}`;
}

export default function InvoiceClient({
  heading = "Free Invoice Generator Online",
  subHeading = "Create professional invoices online in seconds",
}: {
  heading?: string;
  subHeading?: string;
}) {
  const today = new Date().toISOString().split("T")[0];
  const [step, setStep] = useState(1);

  const [business, setBusiness] = useState<Business>({
    name: "",
    email: "",
    phone: "",
    address: "",
    gst: "",
  });

  const [customer, setCustomer] = useState<Customer>({
    name: "",
    email: "",
    address: "",
  });

  const [invoiceNumber] = useState(makeInvoiceNumber);
  const [date] = useState(today);
  const [currency, setCurrency] = useState("INR");

  const [items, setItems] = useState<Item[]>([
    { id: 1, name: "", qty: 1, price: 0 },
  ]);

  const [tax, setTax] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [note, setNote] = useState("");

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showAdjustments, setShowAdjustments] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const currencyInfo =
    CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  const subtotal = useMemo(
    () => items.reduce((s, i) => s + i.qty * i.price, 0),
    [items]
  );

  const discountAmount = (subtotal * discount) / 100;
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = (taxableAmount * tax) / 100;
  const total = taxableAmount + taxAmount;

  const hasRequiredData =
    business.name.trim() &&
    customer.name.trim() &&
    items.some((i) => i.name.trim() && i.price > 0);

  const money = (v: number) =>
    `${currencyInfo.symbol}${v.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  function updateBusiness(k: keyof Business, v: string) {
    setBusiness((p) => ({ ...p, [k]: v }));
  }

  function updateCustomer(k: keyof Customer, v: string) {
    setCustomer((p) => ({ ...p, [k]: v }));
  }

  function updateItem(id: number, k: keyof Item, v: string | number) {
    setItems((p) =>
      p.map((i) =>
        i.id === id
          ? {
              ...i,
              [k]: k === "qty" || k === "price" ? Number(v) || 0 : v,
            }
          : i
      )
    );
  }

  function addItem() {
    setItems((p) => [
      ...p,
      { id: Date.now(), name: "", qty: 1, price: 0 },
    ]);
  }

  function removeItem(id: number) {
    if (items.length > 1) {
      setItems((p) => p.filter((i) => i.id !== id));
    }
  }

  function resetInvoice() {
    setBusiness({ name: "", email: "", phone: "", address: "", gst: "" });
    setCustomer({ name: "", email: "", address: "" });
    setItems([{ id: 1, name: "", qty: 1, price: 0 }]);
    setTax(0);
    setDiscount(0);
    setNote("");
    setCurrency("INR");
    setStep(1);
    setShowAdvanced(false);
    setShowAdjustments(false);
    setShowPreview(false);
  }

  function goNext() {
    if (step === 1 && !business.name.trim()) return;
    if (step === 2 && !customer.name.trim()) return;
    setStep((p) => Math.min(3, p + 1));
  }

  function goBack() {
    setStep((p) => Math.max(1, p - 1));
  }

  async function copyInvoiceTotal() {
    try {
      await navigator.clipboard.writeText(
        `Invoice ${invoiceNumber}\nTotal: ${money(total)}`
      );
    } catch {}
  }

  return (
    <>
      <div className="invoice-page">
        <header className="topbar">
          <div className="brand">
            <div className="brand-mark">N</div>
            <div>
              <h1 className="brand-name">
                NEXORA <span>• {heading}</span>
              </h1>
              <div className="brand-sub">{subHeading}</div>
            </div>
          </div>

          <button className="reset-btn" onClick={resetInvoice} type="button">
            ↻ Reset
          </button>
        </header>

        <div className="progress-wrap">
          <div className={`progress-step ${step >= 1 ? "active" : ""}`}>
            <span>1</span>
            <div>
              <b>Your details</b>
              <small>Business information</small>
            </div>
          </div>

          <div className="progress-line">
            <div style={{ width: step >= 2 ? "100%" : "0%" }} />
          </div>

          <div className={`progress-step ${step >= 2 ? "active" : ""}`}>
            <span>2</span>
            <div>
              <b>Customer</b>
              <small>Billing information</small>
            </div>
          </div>

          <div className="progress-line">
            <div style={{ width: step >= 3 ? "100%" : "0%" }} />
          </div>

          <div className={`progress-step ${step >= 3 ? "active" : ""}`}>
            <span>3</span>
            <div>
              <b>Items</b>
              <small>Products & services</small>
            </div>
          </div>
        </div>

        <main className="main-grid">
          <section className="form-area">
            {step === 1 && (
              <div className="card step-card">
                <div className="step-heading">
                  <div className="heading-icon purple">01</div>
                  <div>
                    <h2>Your business details</h2>
                    <p>
                      Enter the information you want to show on the invoice.
                    </p>
                  </div>
                </div>

                <div className="quick-field">
                  <label>
                    Business / Your Name <span>*</span>
                  </label>
                  <input
                    autoFocus
                    value={business.name}
                    onChange={(e) => updateBusiness("name", e.target.value)}
                    placeholder="e.g. Acme Studio"
                  />
                </div>

                <div className="two-col">
                  <div className="quick-field">
                    <label>
                      Email <em>Optional</em>
                    </label>
                    <input
                      type="email"
                      value={business.email}
                      onChange={(e) => updateBusiness("email", e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="quick-field">
                    <label>
                      Phone <em>Optional</em>
                    </label>
                    <input
                      type="tel"
                      value={business.phone}
                      onChange={(e) => updateBusiness("phone", e.target.value)}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <button
                  className="advanced-toggle"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  type="button"
                >
                  <span>
                    {showAdvanced ? "−" : "+"} Add business details
                  </span>
                  <small>Address, Tax ID & more</small>
                </button>

                {showAdvanced && (
                  <div className="advanced-box">
                    <div className="quick-field">
                      <label>Business Address</label>
                      <textarea
                        value={business.address}
                        onChange={(e) =>
                          updateBusiness("address", e.target.value)
                        }
                        rows={3}
                      />
                    </div>

                    <div className="quick-field">
                      <label>GST / Tax ID</label>
                      <input
                        value={business.gst}
                        onChange={(e) => updateBusiness("gst", e.target.value)}
                      />
                    </div>
                  </div>
                )}

                <button
                  className="primary-btn"
                  disabled={!business.name.trim()}
                  onClick={goNext}
                  type="button"
                >
                  Continue to Customer <span>→</span>
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="card step-card">
                <div className="step-heading">
                  <div className="heading-icon teal">02</div>
                  <div>
                    <h2>Customer details</h2>
                    <p>
                      Add the person or business receiving this invoice.
                    </p>
                  </div>
                </div>

                <div className="quick-field">
                  <label>
                    Customer Name <span>*</span>
                  </label>
                  <input
                    autoFocus
                    value={customer.name}
                    onChange={(e) => updateCustomer("name", e.target.value)}
                    placeholder="e.g. John Smith"
                  />
                </div>

                <div className="quick-field">
                  <label>
                    Email <em>Optional</em>
                  </label>
                  <input
                    type="email"
                    value={customer.email}
                    onChange={(e) => updateCustomer("email", e.target.value)}
                    placeholder="customer@example.com"
                  />
                </div>

                <button
                  className="advanced-toggle"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  type="button"
                >
                  <span>
                    {showAdvanced ? "−" : "+"} Add customer address
                  </span>
                  <small>Optional</small>
                </button>

                {showAdvanced && (
                  <div className="advanced-box">
                    <div className="quick-field">
                      <label>Customer Address</label>
                      <textarea
                        value={customer.address}
                        onChange={(e) =>
                          updateCustomer("address", e.target.value)
                        }
                        rows={3}
                      />
                    </div>
                  </div>
                )}

                <div className="button-row">
                  <button className="back-btn" onClick={goBack} type="button">
                    ← Back
                  </button>
                  <button
                    className="primary-btn"
                    disabled={!customer.name.trim()}
                    onClick={goNext}
                    type="button"
                  >
                    Continue to Items <span>→</span>
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="card step-card">
                <div className="step-heading">
                  <div className="heading-icon orange">03</div>
                  <div>
                    <h2>Add products or services</h2>
                    <p>Add each item, quantity and price.</p>
                  </div>
                </div>

                <div className="currency-row">
                  <div>
                    <label>Currency</label>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                    >
                      {CURRENCIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.symbol} {c.code}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="invoice-meta">
                    <div>
                      <span>Invoice</span>
                      <b>{invoiceNumber}</b>
                    </div>
                    <div>
                      <span>Date</span>
                      <b>{formatDate(date)}</b>
                    </div>
                  </div>
                </div>

                <div className="items-box">
                  <div className="items-header">
                    <span>ITEM</span>
                    <span>QTY</span>
                    <span>PRICE</span>
                    <span />
                  </div>

                  {items.map((item) => (
                    <div className="item-row" key={item.id}>
                      <input
                        value={item.name}
                        onChange={(e) =>
                          updateItem(item.id, "name", e.target.value)
                        }
                        placeholder="Product or service"
                      />

                      <input
                        type="number"
                        min="1"
                        value={item.qty}
                        onChange={(e) =>
                          updateItem(item.id, "qty", e.target.value)
                        }
                      />

                      <div className="price-input">
                        <span>{currencyInfo.symbol}</span>
                        <input
                          type="number"
                          min="0"
                          value={item.price || ""}
                          onChange={(e) =>
                            updateItem(item.id, "price", e.target.value)
                          }
                          placeholder="0.00"
                        />
                      </div>

                      <button
                        className="remove-item"
                        onClick={() => removeItem(item.id)}
                        disabled={items.length === 1}
                        type="button"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  className="add-item-btn"
                  onClick={addItem}
                  type="button"
                >
                  + Add another item
                </button>

                <button
                  className="advanced-toggle"
                  onClick={() => setShowAdjustments(!showAdjustments)}
                  type="button"
                >
                  <span>
                    {showAdjustments ? "−" : "+"} Add tax or discount
                  </span>
                  <small>Optional</small>
                </button>

                {showAdjustments && (
                  <div className="adjustments">
                    <div>
                      <label>Tax %</label>
                      <input
                        type="number"
                        value={tax}
                        onChange={(e) =>
                          setTax(
                            Math.max(
                              0,
                              Math.min(100, Number(e.target.value) || 0)
                            )
                          )
                        }
                      />
                    </div>

                    <div>
                      <label>Discount %</label>
                      <input
                        type="number"
                        value={discount}
                        onChange={(e) =>
                          setDiscount(
                            Math.max(
                              0,
                              Math.min(100, Number(e.target.value) || 0)
                            )
                          )
                        }
                      />
                    </div>
                  </div>
                )}

                <button
                  className="advanced-toggle"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  type="button"
                >
                  <span>{showAdvanced ? "−" : "+"} Add note</span>
                  <small>Optional</small>
                </button>

                {showAdvanced && (
                  <div className="advanced-box">
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Payment due within 15 days."
                      rows={3}
                    />
                  </div>
                )}

                <div className="button-row">
                  <button className="back-btn" onClick={goBack} type="button">
                    ← Back
                  </button>

                  <button
                    className="preview-btn"
                    disabled={!hasRequiredData}
                    onClick={() => setShowPreview(true)}
                    type="button"
                  >
                    Preview Invoice <span>→</span>
                  </button>
                </div>
              </div>
            )}

            <div className="privacy-note">
              🔒 Your invoice is created in your browser. No sign-up required.
            </div>
          </section>

          <aside className="summary-area">
            <div className="summary-card">
              <div className="summary-top">
                <div>
                  <span className="summary-label">TOTAL</span>
                  <div className="total">{money(total)}</div>
                </div>
                <div className="currency-badge">{currency}</div>
              </div>

              <div className="summary-lines">
                <div>
                  <span>Subtotal</span>
                  <b>{money(subtotal)}</b>
                </div>

                {discountAmount > 0 && (
                  <div>
                    <span>Discount</span>
                    <b className="discount">−{money(discountAmount)}</b>
                  </div>
                )}

                {taxAmount > 0 && (
                  <div>
                    <span>Tax</span>
                    <b>{money(taxAmount)}</b>
                  </div>
                )}

                <div className="summary-total">
                  <span>Total</span>
                  <b>{money(total)}</b>
                </div>
              </div>

              <button
                className="summary-preview"
                disabled={!hasRequiredData}
                onClick={() => setShowPreview(true)}
                type="button"
              >
                Preview Invoice →
              </button>

              <button
                className="copy-total-btn"
                disabled={!hasRequiredData}
                onClick={copyInvoiceTotal}
                type="button"
              >
                Copy Invoice Total
              </button>
            </div>

            <div className="quick-tip">
              <div className="tip-icon">⚡</div>
              <div>
                <b>Fast invoice workflow</b>
                <p>
                  Add essentials first, then tax, discount or payment terms.
                </p>
              </div>
            </div>
          </aside>
        </main>

        <section className="seo-content">
          <div className="seo-intro">
            <span className="eyebrow">FREE ONLINE TOOL</span>
            <h2>{heading}</h2>
            <p>
              {subHeading}. Add business details, customer information,
              products or services, tax, discounts and payment notes, then
              preview and print or save as PDF.
            </p>
          </div>

          <div className="seo-grid">
            <article className="info-card">
              <h3>How to create an invoice</h3>
              <ol>
                <li>Enter your business details.</li>
                <li>Add customer information.</li>
                <li>Add products or services.</li>
                <li>Add tax or discount.</li>
                <li>Preview and save PDF.</li>
              </ol>
            </article>

            <article className="info-card">
              <h3>What you can include</h3>
              <ul>
                <li>Business name and GST</li>
                <li>Customer details</li>
                <li>Multiple items</li>
                <li>Multiple currencies</li>
                <li>Tax and discount</li>
              </ul>
            </article>

            <article className="info-card">
              <h3>Built for everyday invoicing</h3>
              <p>
                For freelancers, consultants, creators, small businesses and
                shops.
              </p>
            </article>
          </div>

          <div className="faq-section">
            <span className="eyebrow">FAQ</span>
            <h2>Invoice Generator FAQ</h2>

            <div className="faq-grid">
              <details>
                <summary>Is it free?</summary>
                <p>Yes, no account required.</p>
              </details>

              <details>
                <summary>Can I save PDF?</summary>
                <p>Yes, use Print / Save PDF.</p>
              </details>

              <details>
                <summary>Can I add tax?</summary>
                <p>Yes, tax and discount supported.</p>
              </details>

              <details>
                <summary>Is data uploaded?</summary>
                <p>No, created in your browser.</p>
              </details>
            </div>
          </div>

          <div className="related-tools">
            <h2>Related NEXORA Tools</h2>
            <div className="related-links">
              <a href="/percentage-calculator">Percentage Calculator</a>
              <a href="/discount-calculator">Discount Calculator</a>
              <a href="/loan-emi-calculator">Loan EMI Calculator</a>
              <a href="/age-calculator">Age Calculator</a>
            </div>
          </div>
        </section>
      </div>

      {showPreview && (
        <div
          className="modal-overlay"
          onClick={() => setShowPreview(false)}
        >
          <div
            className="preview-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="preview-toolbar">
              <div>
                <b>Invoice Preview</b>
                <span>Ready to print or save as PDF</span>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowPreview(false)}
                type="button"
              >
                ×
              </button>
            </div>

            <div className="invoice-paper">
              <div className="paper-header">
                <div>
                  <h2>{business.name || "Your Business"}</h2>
                  {business.address && <p>{business.address}</p>}
                  {business.email && <p>{business.email}</p>}
                  {business.phone && <p>{business.phone}</p>}
                  {business.gst && <p>GST / Tax ID: {business.gst}</p>}
                </div>

                <div className="invoice-title">
                  <h1>INVOICE</h1>
                  <div>
                    <span>Invoice #</span>
                    <b>{invoiceNumber}</b>
                  </div>
                  <div>
                    <span>Date</span>
                    <b>{formatDate(date)}</b>
                  </div>
                </div>
              </div>

              <div className="bill-section">
                <span>BILL TO</span>
                <h3>{customer.name || "Customer"}</h3>
                {customer.email && <p>{customer.email}</p>}
                {customer.address && <p>{customer.address}</p>}
              </div>

              <table className="invoice-table">
                <thead>
                  <tr>
                    <th>DESCRIPTION</th>
                    <th>QTY</th>
                    <th>PRICE</th>
                    <th>AMOUNT</th>
                  </tr>
                </thead>

                <tbody>
                  {items
                    .filter((i) => i.name.trim() || i.price > 0)
                    .map((i) => (
                      <tr key={i.id}>
                        <td>{i.name || "Item"}</td>
                        <td>{i.qty}</td>
                        <td>{money(i.price)}</td>
                        <td>{money(i.qty * i.price)}</td>
                      </tr>
                    ))}
                </tbody>
              </table>

              {note.trim() && (
                <div className="invoice-note">
                  <span>NOTE / PAYMENT TERMS</span>
                  <p>{note}</p>
                </div>
              )}

              <div className="paper-bottom">
                <div>
                  <b>Thank you for your business.</b>
                  <p>Created with NEXORA Invoice Generator.</p>
                </div>

                <div className="paper-totals">
                  <div>
                    <span>Subtotal</span>
                    <b>{money(subtotal)}</b>
                  </div>

                  {discountAmount > 0 && (
                    <div>
                      <span>Discount</span>
                      <b>−{money(discountAmount)}</b>
                    </div>
                  )}

                  {taxAmount > 0 && (
                    <div>
                      <span>Tax</span>
                      <b>{money(taxAmount)}</b>
                    </div>
                  )}

                  <div className="grand-total">
                    <span>Total</span>
                    <b>{money(total)}</b>
                  </div>
                </div>
              </div>
            </div>

            <div className="preview-actions">
              <button
                className="secondary-action"
                onClick={() => setShowPreview(false)}
                type="button"
              >
                ← Edit Invoice
              </button>

              <button
                className="print-action"
                onClick={() => window.print()}
                type="button"
              >
                🖨 Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        * {
          box-sizing: border-box;
        }
        .invoice-page {
          min-height: 100vh;
          background: #f6f7fb;
          color: #171925;
          padding: 22px 18px 48px;
          font-family: Inter, system-ui, sans-serif;
        }
        button,
        input,
        textarea,
        select {
          font-family: inherit;
        }
        .topbar,
        .progress-wrap,
        .main-grid,
        .seo-content {
          width: min(1080px, 100%);
          margin-left: auto;
          margin-right: auto;
        }
        .topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 11px;
        }
        .brand-mark {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          font-weight: 900;
          color: #fff;
          background: linear-gradient(135deg, #6c5ce7, #0ea5a4);
        }
        .brand-name {
          margin: 0;
          font-size: 15px;
          font-weight: 900;
        }
        .brand-name span {
          font-size: 11px;
          color: #777b8c;
        }
        .brand-sub {
          color: #858997;
          font-size: 10px;
          margin-top: 2px;
        }
        .reset-btn {
          border: 1px solid #e3e5ec;
          background: #fff;
          padding: 8px 12px;
          border-radius: 9px;
          font-weight: 750;
          font-size: 10px;
          cursor: pointer;
        }
        .progress-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #fff;
          border: 1px solid #e7e9ef;
          border-radius: 999px;
          padding: 8px 11px;
          margin-bottom: 18px;
        }
        .progress-step {
          display: flex;
          align-items: center;
          gap: 7px;
          min-width: 140px;
          opacity: 0.42;
        }
        .progress-step.active {
          opacity: 1;
        }
        .progress-step > span {
          width: 25px;
          height: 25px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #f0f1f5;
          font-size: 9px;
          font-weight: 850;
        }
        .progress-step.active > span {
          background: #6c5ce7;
          color: #fff;
        }
        .progress-step b {
          display: block;
          font-size: 10px;
        }
        .progress-step small {
          display: block;
          color: #858997;
          font-size: 8px;
        }
        .progress-line {
          height: 2px;
          background: #eceef3;
          flex: 1;
        }
        .progress-line > div {
          height: 100%;
          background: linear-gradient(90deg, #6c5ce7, #0ea5a4);
        }
        .main-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 310px;
          gap: 18px;
          align-items: start;
        }
        .card {
          background: #fff;
          border: 1px solid #e6e8ef;
          border-radius: 17px;
          box-shadow: 0 15px 50px rgba(31, 35, 55, 0.055);
        }
        .step-card {
          padding: 23px;
        }
        .step-heading {
          display: flex;
          gap: 11px;
          margin-bottom: 22px;
        }
        .heading-icon {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          font-size: 9px;
          font-weight: 900;
        }
        .purple {
          background: #f0edff;
          color: #6c5ce7;
        }
        .teal {
          background: #e6fbf8;
          color: #0ea5a4;
        }
        .orange {
          background: #fff4e5;
          color: #f59e0b;
        }
        .step-heading h2 {
          font-size: 17px;
          margin: 1px 0 4px;
        }
        .step-heading p {
          margin: 0;
          color: #858997;
          font-size: 10px;
        }
        .quick-field {
          margin-bottom: 14px;
        }
        label {
          display: block;
          font-size: 9px;
          font-weight: 850;
          color: #454857;
          margin-bottom: 6px;
        }
        label span {
          color: #ef4444;
        }
        label em {
          color: #a0a3ae;
          font-style: normal;
        }
        input,
        textarea,
        select {
          width: 100%;
          border: 1px solid #e4e6ed;
          background: #fafbfc;
          border-radius: 9px;
          outline: none;
        }
        input,
        select {
          height: 40px;
          padding: 0 11px;
          font-size: 11px;
        }
        textarea {
          padding: 10px 11px;
          font-size: 10px;
        }
        .two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 11px;
        }
        .advanced-toggle {
          width: 100%;
          border: 1px dashed #d5d0f5;
          background: #f7f6ff;
          border-radius: 9px;
          padding: 9px 11px;
          color: #6c5ce7;
          display: flex;
          justify-content: space-between;
          cursor: pointer;
          margin-top: 8px;
          font-size: 9px;
          font-weight: 850;
        }
        .advanced-toggle small {
          color: #858997;
        }
        .advanced-box {
          margin-top: 9px;
          padding: 12px;
          border: 1px solid #e6e8ef;
          background: #fafbfc;
          border-radius: 10px;
        }
        .primary-btn,
        .preview-btn {
          border: 0;
          width: 100%;
          height: 43px;
          border-radius: 9px;
          margin-top: 18px;
          background: #171925;
          color: #fff;
          font-weight: 850;
          font-size: 10px;
          cursor: pointer;
        }
        button:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .button-row {
          display: grid;
          grid-template-columns: 90px 1fr;
          gap: 8px;
          margin-top: 18px;
        }
        .button-row .primary-btn,
        .button-row .preview-btn {
          margin-top: 0;
        }
        .back-btn {
          border: 1px solid #e3e5ec;
          background: #fff;
          border-radius: 9px;
          font-weight: 800;
          font-size: 9px;
          cursor: pointer;
        }
        .currency-row {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 16px;
        }
        .currency-row > div:first-child {
          width: 135px;
        }
        .invoice-meta {
          display: flex;
          gap: 19px;
        }
        .invoice-meta span {
          display: block;
          color: #999ca8;
          font-size: 7px;
          font-weight: 750;
        }
        .invoice-meta b {
          font-size: 8px;
        }
        .items-box {
          border: 1px solid #e6e8ef;
          border-radius: 10px;
          overflow: hidden;
        }
        .items-header,
        .item-row {
          display: grid;
          grid-template-columns: 1fr 58px 110px 30px;
          gap: 7px;
          padding: 8px 9px;
          align-items: center;
        }
        .items-header {
          background: #f7f7fa;
          color: #999ca8;
          font-size: 7px;
          font-weight: 900;
        }
        .item-row {
          border-top: 1px solid #eef0f4;
        }
        .item-row input {
          height: 36px;
        }
        .price-input {
          height: 36px;
          display: flex;
          align-items: center;
          border: 1px solid #e4e6ed;
          border-radius: 8px;
        }
        .price-input span {
          padding-left: 8px;
          color: #999ca8;
          font-size: 9px;
        }
        .price-input input {
          border: 0;
          height: 34px;
        }
        .remove-item {
          border: 0;
          background: transparent;
          color: #a0a3ae;
          font-size: 18px;
          cursor: pointer;
        }
        .add-item-btn {
          border: 0;
          background: transparent;
          color: #6c5ce7;
          font-weight: 800;
          font-size: 9px;
          padding: 11px 1px;
          cursor: pointer;
        }
        .adjustments {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          padding: 11px;
          margin-top: 8px;
          border: 1px solid #e6e8ef;
          border-radius: 9px;
        }
        .privacy-note {
          text-align: center;
          color: #a0a3ae;
          font-size: 8px;
          margin-top: 12px;
        }
        .summary-area {
          position: sticky;
          top: 16px;
        }
        .summary-card {
          background: #171925;
          border-radius: 17px;
          padding: 17px;
          color: #fff;
        }
        .summary-top {
          display: flex;
          justify-content: space-between;
          padding-bottom: 15px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .summary-label {
          font-size: 8px;
          font-weight: 900;
          color: #999baa;
        }
        .total {
          margin-top: 6px;
          font-size: 25px;
          font-weight: 900;
        }
        .currency-badge {
          padding: 6px 8px;
          border-radius: 7px;
          background: rgba(255, 255, 255, 0.09);
          color: #c8c5ff;
          font-size: 8px;
          font-weight: 900;
          height: fit-content;
        }
        .summary-lines {
          padding: 14px 0 4px;
        }
        .summary-lines > div {
          display: flex;
          justify-content: space-between;
          margin-bottom: 9px;
          font-size: 9px;
        }
        .summary-lines span {
          color: #a1a3b0;
        }
        .discount {
          color: #74e0b2;
        }
        .summary-total {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 11px;
        }
        .summary-preview {
          width: 100%;
          height: 40px;
          border: 0;
          border-radius: 8px;
          background: #fff;
          font-weight: 850;
          font-size: 9px;
          cursor: pointer;
          margin-top: 10px;
        }
        .copy-total-btn {
          width: 100%;
          height: 32px;
          margin-top: 7px;
          border: 1px solid rgba(255, 255, 255, 0.13);
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.06);
          color: #c9cbd5;
          font-size: 8px;
          font-weight: 800;
          cursor: pointer;
        }
        .quick-tip {
          margin-top: 10px;
          border: 1px solid #e8e9ef;
          border-radius: 12px;
          background: #fff;
          padding: 11px;
          display: flex;
          gap: 8px;
        }
        .quick-tip b {
          font-size: 9px;
        }
        .quick-tip p {
          margin: 3px 0 0;
          color: #9295a1;
          font-size: 8px;
        }
        .seo-content {
          margin-top: 38px;
        }
        .eyebrow {
          color: #6c5ce7;
          font-size: 8px;
          font-weight: 900;
          letter-spacing: 1.2px;
        }
        .seo-intro h2,
        .faq-section h2 {
          font-size: 20px;
          margin: 6px 0 7px;
        }
        .seo-intro p {
          color: #777b88;
          font-size: 10px;
          line-height: 1.7;
        }
        .seo-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-top: 16px;
        }
        .info-card {
          background: #fff;
          border: 1px solid #e6e8ef;
          border-radius: 13px;
          padding: 16px;
        }
        .info-card h3 {
          font-size: 11px;
          margin: 0 0 9px;
        }
        .info-card p,
        .info-card li {
          color: #777b88;
          font-size: 9px;
          line-height: 1.65;
        }
        .faq-section {
          margin-top: 32px;
        }
        .faq-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }
        .faq-grid details {
          background: #fff;
          border: 1px solid #e6e8ef;
          border-radius: 10px;
          padding: 11px 13px;
        }
        .faq-grid summary {
          cursor: pointer;
          font-size: 9px;
          font-weight: 800;
        }
        .faq-grid p {
          color: #858997;
          font-size: 8.5px;
        }
        .related-tools {
          margin-top: 32px;
          padding: 17px;
          background: #fff;
          border: 1px solid #e6e8ef;
          border-radius: 14px;
          display: flex;
          justify-content: space-between;
          gap: 20px;
        }
        .related-tools h2 {
          font-size: 15px;
          margin: 0;
        }
        .related-links {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .related-links a {
          color: #5c50ca;
          text-decoration: none;
          background: #f5f3ff;
          border-radius: 7px;
          padding: 7px 9px;
          font-size: 8px;
          font-weight: 800;
        }
        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(14, 15, 23, 0.58);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }
        .preview-modal {
          width: min(880px, 100%);
          max-height: 94vh;
          background: #f4f5f8;
          border-radius: 16px;
          overflow: auto;
        }
        .preview-toolbar {
          padding: 11px 15px;
          display: flex;
          justify-content: space-between;
          background: #fff;
        }
        .preview-toolbar b {
          font-size: 11px;
          display: block;
        }
        .preview-toolbar span {
          color: #979aa6;
          font-size: 8px;
        }
        .close-btn {
          width: 31px;
          height: 31px;
          border: 1px solid #e4e6ec;
          border-radius: 8px;
          background: #fff;
          cursor: pointer;
        }
        .invoice-paper {
          width: min(740px, calc(100% - 34px));
          margin: 16px auto;
          background: #fff;
          padding: 35px;
        }
        .paper-header {
          display: flex;
          justify-content: space-between;
          gap: 25px;
          padding-bottom: 22px;
          border-bottom: 1px solid #e6e8ed;
        }
        .paper-header h2 {
          margin: 0 0 7px;
          font-size: 19px;
        }
        .paper-header p,
        .bill-section p {
          margin: 3px 0;
          color: #6c7483;
          font-size: 8px;
        }
        .invoice-title {
          text-align: right;
        }
        .invoice-title h1 {
          margin: 0 0 11px;
          font-size: 24px;
          color: #6c5ce7;
        }
        .invoice-title div {
          display: flex;
          justify-content: space-between;
          gap: 13px;
          font-size: 8px;
        }
        .bill-section {
          padding: 21px 0;
        }
        .bill-section span {
          font-size: 7px;
          font-weight: 900;
          color: #9298a5;
        }
        .invoice-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 8px;
        }
        .invoice-table th {
          text-align: left;
          padding: 8px 7px;
          background: #f4f5f7;
        }
        .invoice-table td {
          padding: 10px 7px;
          border-bottom: 1px solid #eceef1;
        }
        .invoice-note {
          margin-top: 18px;
          padding: 10px;
          background: #f7f8fa;
        }
        .paper-bottom {
          display: flex;
          justify-content: space-between;
          gap: 35px;
          padding-top: 23px;
          font-size: 8px;
        }
        .paper-totals {
          width: 205px;
        }
        .paper-totals div {
          display: flex;
          justify-content: space-between;
          padding: 5px 0;
        }
        .grand-total {
          border-top: 1px solid #dfe2e6;
          font-weight: 900;
        }
        .preview-actions {
          padding: 11px 15px;
          display: flex;
          justify-content: space-between;
          background: #fff;
        }
        .secondary-action,
        .print-action {
          height: 38px;
          padding: 0 15px;
          border-radius: 8px;
          font-size: 9px;
          font-weight: 850;
          cursor: pointer;
        }
        .secondary-action {
          border: 1px solid #e3e5ec;
          background: #fff;
        }
        .print-action {
          border: 0;
          background: #171925;
          color: #fff;
        }

        @media (max-width: 850px) {
          .main-grid {
            grid-template-columns: 1fr;
          }
          .summary-area {
            position: static;
            order: -1;
          }
          .quick-tip,
          .summary-preview {
            display: none;
          }
          .seo-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 650px) {
          .invoice-page {
            padding: 14px 10px 34px;
          }
          .brand-name span {
            display: block;
            font-size: 13px;
            color: #6c5ce7;
            margin-top: 2px;
          }
          .brand-sub {
            display: block;
          }
          .progress-wrap {
            border-radius: 12px;
            padding: 7px;
            gap: 5px;
          }
          .progress-step {
            min-width: 0;
          }
          .progress-step small {
            display: none;
          }
          .two-col,
          .faq-grid,
          .seo-grid {
            grid-template-columns: 1fr;
          }
          .step-card {
            padding: 16px;
          }
          .invoice-paper {
            padding: 22px;
          }
        }

        @media print {
          body * {
            visibility: hidden;
          }
          .invoice-paper,
          .invoice-paper * {
            visibility: visible;
          }
          .invoice-paper {
            position: absolute;
            inset: 0;
            margin: 0;
            width: 100%;
          }
          .preview-actions,
          .preview-toolbar {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
