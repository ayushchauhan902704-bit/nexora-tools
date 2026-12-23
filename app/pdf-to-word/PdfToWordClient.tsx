"use client";
import { useRef, useState } from "react";

declare global { interface Window { pdfjsLib: any } }

export default function PdfToWordClient() {
  const [text, setText] = useState("");
  const [pages, setPages] = useState(0);
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const loadPdfJs = async () => {
    if (window.pdfjsLib) return window.pdfjsLib;
    await new Promise<void>((resolve) => {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.min.js";
      s.onload = () => resolve();
      document.head.appendChild(s);
    });
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js";
    return window.pdfjsLib;
  };

  const handleFile = async (f: File | undefined) => {
    if (!f) return;
    if (!f.name.toLowerCase().endsWith(".pdf")) { alert("Sirf PDF daalo bhai!"); return; }
    setFileName(f.name); setLoading(true); setStatus("Reading PDF..."); setText(""); setImages([]); setPages(0);
    try {
      const lib = await loadPdfJs();
      const url = URL.createObjectURL(f);
      const pdf = await lib.getDocument(url).promise;
      let full = ""; const imgs: string[] = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const p = await pdf.getPage(i);
        const c = await p.getTextContent();
        full += c.items.map((s: any) => s.str).join(" ") + "\n\n";
        const viewport = p.getViewport({ scale: 1.2 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width; canvas.height = viewport.height;
        await p.render({ canvasContext: canvas.getContext("2d")!, viewport }).promise;
        imgs.push(canvas.toDataURL("image/jpeg", 0.8));
        setStatus(`Reading... Page ${i} / ${pdf.numPages}`);
      }
      setText(full.trim()); setImages(imgs); setPages(pdf.numPages);
      setStatus(full.trim().length < 20 ? "Ye Photo wali (Scanned) PDF hai! Text nahi hai, isliye neeche Photos dikh rahe hai." : `Ready! ${pdf.numPages} pages loaded - Neeche preview dekh lo, phir Download / Copy dabao`);
      setLoading(false);
    } catch { setLoading(false); setStatus("Error: PDF khul nahi rahi. Dusri PDF try karo."); }
  };

  const copyText = async () => {
    if (!text.trim()) { alert("Is PDF me copy karne layak text nahi hai, ye Photo wali PDF hai. Neeche se Photo Download karo."); return; }
    try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  const downloadDoc = () => {
    if (!text.trim()) { alert("Is PDF me text nahi hai, ye Photo wali PDF hai. Neeche Photo Download karo."); return; }
    const blob = new Blob([text], { type: "application/msword" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `NEXORA-${fileName.replace(".pdf", "")}.doc`; a.click();
    setStatus("Downloaded! DOC file ready - Word me kholo");
  };

  const downloadTxt = () => {
    if (!text.trim()) { alert("Is PDF me text nahi hai."); return; }
    const blob = new Blob([text], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `NEXORA-${fileName.replace(".pdf", "")}.txt`; a.click();
  };

  const downloadImage = (img: string, idx: number) => {
    const a = document.createElement("a"); a.href = img; a.download = `NEXORA-Page-${idx + 1}.jpg`; a.click();
  };

  const downloadAllImages = () => { images.forEach((img, i) => setTimeout(() => downloadImage(img, i), i * 300)); };

  return (
    <main className="pdf-page">
      <style jsx>{`
        .pdf-page{min-height:100vh;background:linear-gradient(180deg,#f0fdf4 0%,#ffffff 48%,#f0fdf4 100%);color:#111827;font-family:Inter,ui-sans-serif,system-ui,sans-serif;overflow-x:hidden}
        .nav{position:sticky;top:0;z-index:50;height:62px;display:flex;align-items:center;justify-content:space-between;padding:0 18px;background:rgba(255,255,255,.84);backdrop-filter:blur(18px);border-bottom:1px solid rgba(16,185,129,.15)}
        .brand{text-decoration:none;color:#111827;font-size:19px;font-weight:950;letter-spacing:-.7px}.brand span{color:#10b981}
        .back{text-decoration:none;color:#065f46;font-size:11px;font-weight:850}
        .container{width:min(760px,calc(100% - 28px));margin:0 auto;padding:25px 0 20px}
        .hero{text-align:center;padding:7px 5px 21px}
        .badge{display:inline-flex;gap:6px;padding:6px 11px;border-radius:999px;background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;font-size:9.5px;font-weight:900}
        .hero h1{margin:11px 0 7px;font-size:clamp(28px,7vw,43px);line-height:1.03;letter-spacing:-1.5px;font-weight:950}
        .hero p{max-width:580px;margin:0 auto;color:#6b7280;font-size:11.5px;line-height:1.55}
        .card{background:#fff;border:1px solid #d1fae5;border-radius:25px;padding:20px;box-shadow:0 25px 80px rgba(16,185,129,.1)}
        .drop{margin-top:12px;border:3px dashed #10b981;border-radius:20px;padding:36px 16px;text-align:center;background:linear-gradient(135deg,#f0fdf4,#f0fdfa);cursor:pointer}
        .btn{width:100%;border:0;border-radius:14px;padding:14px 16px;color:#fff;background:linear-gradient(135deg,#10b981,#14b8a6);font-size:12px;font-weight:950;cursor:pointer}
        .btn2{flex:1;padding:12px;border-radius:12px;background:#fff;color:#059669;border:1.5px solid #10b981;font-weight:800;font-size:13px;cursor:pointer}
        .btn3{flex:1;padding:12px;border-radius:12px;background:#111827;color:#fff;border:none;font-weight:800;font-size:13px;cursor:pointer}
        .info-card{margin-top:12px;background:#fff;border:1px solid #d1fae5;border-radius:18px;padding:16px}
        .info-card h2{margin:0 0 6px;font-size:13px;font-weight:950}.info-card p{margin:0;color:#6b7280;font-size:10.5px;line-height:1.65}
        .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:11px}
        .step{padding:10px 8px;background:#f0fdf4;border:1px solid #d1fae5;border-radius:12px;text-align:center}
        @media(max-width:520px){.card{padding:15px}.steps{grid-template-columns:1fr}}
      `}</style>

      <header className="nav"><a href="/" className="brand">thenexora<span>tools</span></a><a href="/" className="back">← All Tools</a></header>

      <div className="container">
        <section className="hero">
          <div className="badge">🔒 Private • No Upload • 100% Free • No Watermark</div>
          <h1>PDF to Word Converter FREE</h1>
          <p>Text wali PDF ho to Text niklega, Photo wali PDF ho to Photo niklega - Dono kaam karega. Bina Login, Bina Watermark.</p>
        </section>

        <section className="card">
          <input ref={fileRef} type="file" accept=".pdf" hidden onChange={e => handleFile(e.target.files?.[0])} />
          <div className="drop" onClick={() => fileRef.current?.click()} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files?.[0]); }}>
            <div style={{ fontSize: 32 }}>📄</div>
            <div style={{ fontWeight: 900, marginTop: 6 }}>Click or Drop PDF Here</div>
            <div style={{ fontSize: 11, color: "#059669", fontWeight: 700, marginTop: 4 }}>Any PDF up to 50MB • Instant • Private</div>
            {fileName && <div style={{ fontSize: 12, marginTop: 8, background: "#fff", padding: "6px 10px", borderRadius: 999, display: "inline-block", border: "1px solid #d1fae5" }}>📄 {fileName} • {pages} pages</div>}
          </div>

          {status && <p style={{ marginTop: 12, textAlign: "center", fontWeight: 700, color: "#059669", fontSize: 13 }}>{loading ? "⏳ " : "✅ "}{status}</p>}

          {fileName && !loading && (
            <div style={{ marginTop: 14 }}>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={downloadDoc} style={{ flex: 1, padding: 15, borderRadius: 12, border: "none", background: "linear-gradient(135deg,#10b981,#14b8a6)", color: "#fff", fontWeight: 900, fontSize: 14, cursor: "pointer" }}>⬇️ Word Download →</button>
                <button onClick={copyText} style={{ padding: "15px 18px", borderRadius: 12, background: "#111827", color: "#fff", border: "none", fontWeight: 800, fontSize: 13, cursor: "pointer" }}>{copied ? "✅ Copied!" : "📋 Copy Text"}</button>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                <button onClick={downloadTxt} className="btn2">📄 TXT Download</button>
                <button onClick={downloadAllImages} style={{ flex: 1, padding: 12, borderRadius: 12, background: "#fff", color: "#6c5ce7", border: "1.5px solid #6c5ce7", fontWeight: 800, fontSize: 13, cursor: "pointer" }}>🖼️ Sab Photos Download</button>
              </div>
            </div>
          )}

          {text && <div style={{ marginTop: 16 }}><div style={{ display: "flex", justifyContent: "space-between" }}><b style={{ fontSize: 13 }}>👀 Preview - Text sahi nikla?</b><span style={{ fontSize: 11, color: "#888" }}>{text.length} chars • {text.split(" ").length} words</span></div><div style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 12, padding: 14, marginTop: 8, fontSize: 12, lineHeight: 1.7, maxHeight: 220, overflow: "auto", whiteSpace: "pre-wrap" }}>{text.slice(0, 3000)}{text.length > 3000 ? "\n\n... (Preview me 3000 chars, Download me pura)" : ""}</div></div>}

          {images.length > 0 && <div style={{ marginTop: 16 }}><b style={{ fontSize: 13 }}>🖼️ PDF Pages - Photo ({images.length})</b><p style={{ fontSize: 11, color: "#666", marginTop: 4 }}>Ye Photo wali PDF hai, isliye text nahi nikla. Neeche har page ki photo hai.</p><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>{images.map((img, i) => (<div key={i} style={{ border: "1px solid #e5e7eb", borderRadius: 12, overflow: "hidden" }}><img src={img} style={{ width: "100%", display: "block" }} alt={`Page ${i + 1}`} /><button onClick={() => downloadImage(img, i)} style={{ width: "100%", padding: 10, border: "none", background: "#f0fdf4", color: "#059669", fontWeight: 800, fontSize: 12, cursor: "pointer" }}>⬇️ Page {i + 1} Download</button></div>))}</div></div>}

          <div style={{ marginTop: 14, background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 10, padding: 10, fontSize: 11, lineHeight: 1.6 }}><b>⚠️ Note:</b> Text wali PDF me text niklega, Photo wali (scanned) PDF me photo niklega. Dono ke liye yehi tool hai.</div>
        </section>

        <section className="info-card">
          <h2>How to Convert PDF to Word?</h2>
          <p>PDF Upload karo, 2 second wait karo, Word Download dabao. Bas! File aapke browser me hi convert hoti hai.</p>
          <div className="steps"><div className="step"><div>📄</div><b>1. Upload PDF</b><p>Click karke PDF dalo</p></div><div className="step"><div>⚡</div><b>2. Convert</b><p>2 sec me ready</p></div><div className="step"><div>⬇️</div><b>3. Download Word</b><p>.doc file le lo</p></div></div>
        </section>
      </div>
    </main>
  );
}
