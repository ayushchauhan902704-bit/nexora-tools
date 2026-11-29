"use client";
import { useState } from "react";

const TOOLS = [
  { t:"Background Remover", d:"Remove background in 5 seconds. Get transparent PNG in HD.", h:"/background-remover", c:"IMAGE", img:"/backgroundremover.jpg", tags:["AI","HD"] },
  { t:"Compress Image to Any KB", d:"Compress to 20KB, 50KB, 100KB, 200KB. Exact size for forms.", h:"/compress-image", c:"IMAGE", img:"/compressimage.png", tags:["Exact KB","Private"] },
  { t:"Passport Photo Maker", d:"Passport photo in 10 sizes. White background, HD download.", h:"/passport-size-photo-maker", c:"IMAGE", img:"/passportphotomaker.png", tags:["10 Sizes","Exact KB"] },
  { t:"Video Compressor to Any MB", d:"Compress video to 5MB, 20MB, 100MB. HD, no watermark.", h:"/video-compressor", c:"VIDEO", img:"/videocompressor.jpg", tags:["Exact Size","HD"] },
  { t:"Internet Speed Test - Pro", d:"Check download, upload and ping in 3 seconds.", h:"/internet-speed-test", c:"TEXT", img:"/internetspeedtest.jpg", tags:["PRO Meter","Private"] },
  { t:"Image DPI Changer", d:"Change DPI to 72, 150, 300, 600. For print and exam forms.", h:"/image-dpi-changer", c:"IMAGE", img:"/imagedpichanger.jpg", tags:["300 DPI","No Watermark"] },
  { t:"Image to Text - OCR", d:"Extract text from any image in 3 seconds. Hindi + English.", h:"/image-to-text", c:"IMAGE", img:"/imagetotext.jpg", tags:["OCR","Private"] },
  { t:"Handwriting to Text", d:"Convert handwritten notes to editable text instantly.", h:"/handwriting-to-text", c:"IMAGE", img:"/handwritingtotext.jpg", tags:["OCR","Notes"] },
  { t:"Text to Speech", d:"Convert text to real human voice in 40+ languages.", h:"/text-to-speech", c:"TEXT", img:"/texttospeech.jpg", tags:["40+ Lang","Real Voice"] },
  { t:"Love Calculator", d:"Check love compatibility by names. Fun test, share with friends.", h:"/love-calculator", c:"CALCULATOR", img:"/lovecalculator.jpg", tags:["Viral","Fun"] },
  { t:"JPG to PDF", d:"Convert 50 images to one PDF. HD, no watermark.", h:"/jpg-to-pdf", c:"PDF", img:"/jpgtopdf.jpg", tags:["50 Photos","HD"] },
  { t:"PDF to JPG", d:"Convert PDF pages to HD JPG images.", h:"/pdf-to-jpg", c:"PDF", img:"/pdftojpg.png", tags:["HD","Private"] },
  { t:"QR Code Generator", d:"Create QR for link, text, WiFi. Instant HD download.", h:"/qr-code-generator", c:"IMAGE", img:"/qrcodegenerator.png", tags:["Instant","HD"] },
  { t:"PDF to Word", d:"Convert PDF to editable Word. Keep formatting.", h:"/pdf-to-word", c:"PDF", img:"/pdftoword.png", tags:["Editable","HD"] },
  { t:"Word to PDF", d:"Convert Word to clean A4 PDF in HD.", h:"/word-to-pdf", c:"PDF", img:"/wordtopdf.PNG", tags:["A4 HD","HD"] },
  { t:"PDF Merge & Split", d:"Merge PDFs or split PDF into pages. Unlimited, free.", h:"/pdf-merge-split", c:"PDF", img:"/pdfmergesplit.PNG", tags:["Unlimited","Free"] },
  { t:"BMI Calculator", d:"Check BMI and healthy weight range instantly.", h:"/bmi-calculator", c:"CALCULATOR", img:"/bmicalculator.jpg", tags:["Health","Instant"] },
  { t:"Age Calculator", d:"Exact age in years, months and days from DOB.", h:"/age-calculator", c:"CALCULATOR", img:"/agecalculator.jpg", tags:["DOB","Exact"] },
  { t:"Loan EMI Calculator", d:"EMI, interest and total payment for any loan.", h:"/loan-emi-calculator", c:"CALCULATOR", img:"/loanemicalculator.jpg", tags:["EMI","Finance"] },
  { t:"Percentage Calculator", d:"Find X% of Y. Instant result as you type.", h:"/percentage-calculator", c:"CALCULATOR", img:"/percentagecalculator.jpg", tags:["Instant","Fast"] },
  { t:"Discount Calculator", d:"Final price and total savings from any discount.", h:"/discount-calculator", c:"CALCULATOR", img:"/discountcalculator.jpg", tags:["Savings"] },
  { t:"Date Difference Calculator", d:"Days between two dates. Age, duration, countdown.", h:"/date-difference-calculator", c:"CALCULATOR", img:"/datedifferencecalculator.jpg", tags:["Duration"] },
  { t:"Word Counter", d:"Count words, characters and reading time instantly.", h:"/word-counter", c:"TEXT", img:"/wordcounter.jpg", tags:["Instant","Private"] },
  { t:"Character Counter", d:"Char count with and without spaces.", h:"/character-counter", c:"TEXT", img:"/charactercounter.jpg", tags:["Social"] },
  { t:"AI Text Humanizer", d:"Make AI text sound natural and human.", h:"/ai-text-humanizer", c:"TEXT", img:"/aitexthumanizer.jpg", tags:["AI","Humanize"] },
  { t:"Unit Converter", d:"Length, weight, temperature and more. Instant.", h:"/unit-converter", c:"TEXT", img:"/unitconverter.jpg", tags:["Instant","All Units"] },
  { t:"Password Generator", d:"Generate strong, secure passwords. 100% private.", h:"/password-generator", c:"TEXT", img:"/passwordgenerator.jpg", tags:["Secure"] },
  { t:"Resume Builder", d:"Make ATS resume in 2 mins. PDF download.", h:"/resume-builder", c:"TEXT", img:"/resumebuilder.jpg", tags:["ATS HD","PDF"] },
  { t:"CPS Test", d:"Clicks Per Second Test. How fast can you click?", h:"/cps-test", c:"TEXT", img:"/cpstest.jpg", tags:["Game","Speed"] },
  { t:"Reaction Time Test", d:"Test your reaction time in milliseconds.", h:"/reaction-time-test", c:"TEXT", img:"/reactiontimetest.jpg", tags:["Game","Brain"] },
  { t:"Spin Wheel", d:"Spin and pick a random winner. For giveaways and games.", h:"/spin-wheel", c:"TEXT", img:"/spinwheel.jpg", tags:["Fun","Random"] },
  { t:"Coin Flip & Dice", d:"Flip a coin or roll a dice. Instant and fair.", h:"/coin-flip-dice", c:"TEXT", img:"/coinflipdice.jpg", tags:["Fun","Random"] },
  { t:"Countdown Timer", d:"Live countdown for exam, birthday and New Year.", h:"/countdown-timer", c:"TEXT", img:"/countdown.jpg", tags:["Timer","Live"] },
  { t:"Random Team Generator", d:"Split names into fair random teams in seconds.", h:"/random-team-generator", c:"TEXT", img:"/randomteamgenerator.jpg", tags:["Random","Teams"] },
  { t:"Invoice Generator", d:"Professional invoice with GST. PDF download, free.", h:"/invoice-generator", c:"TEXT", img:"/invoicegenerator.jpg", tags:["GST","PDF"] },
  { t:"Salary Counter", d:"Monthly salary to hourly, daily and weekly rate.", h:"/salary-counter", c:"CALCULATOR", img:"/salarytohourly.jpg", tags:["Salary","Instant"] },
  { t:"Tip Calculator", d:"Calculate tip and split bill with friends.", h:"/tip-calculator", c:"CALCULATOR", img:"/tipcalculator.jpg", tags:["Bill Split","Instant"] },
];

const CATS = ["ALL","IMAGE","PDF","CALCULATOR","TEXT","VIDEO"];

const FAQS = [
  { q:"Is NEXORA Tools really 100% free?", a:"Yes. All tools are completely free forever. No sign-up, no hidden charges, no watermark and no daily limit." },
  { q:"Are my files safe and private?", a:"Yes. All tools run inside your browser. Your photos, PDFs and videos never upload to our server." },
  { q:"How to compress image to exact 20KB or 50KB?", a:"Open Compress Image, upload your JPG / PNG, select 20KB or 50KB, and download. Perfect for exam and college forms." },
  { q:"Do I need to create an account?", a:"No. You can use every tool without sign-up or login. Just open the tool, use it and download." },
];

export default function Home(){
  const [q,setQ]=useState("");
  const [cat,setCat]=useState("ALL");
  const filtered = TOOLS.filter(x=>{
    const mCat = cat==="ALL" || x.c===cat;
    const mQ = (x.t+" "+x.d).toLowerCase().includes(q.toLowerCase());
    return mCat && mQ;
  });
  return (
    <div style={{background:"#ffffff", color:"#111827", fontFamily:"Inter, system-ui, sans-serif", fontSize:13}}>
      {/* HEADER */}
      <header style={{display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 16px", borderBottom:"1px solid #f3f4f6", position:"sticky", top:0, background:"#fff", zIndex:10, maxWidth:1100, margin:"0 auto", width:"100%", boxSizing:"border-box"}}>
        <a href="/" style={{fontWeight:800, fontSize:19, color:"#111827", textDecoration:"none"}}>NEXORA<span style={{color:"#ec4899"}}>.</span></a>
        <nav style={{display:"flex", gap:16, fontSize:13}}><a href="/" style={{color:"#111827", textDecoration:"none", fontWeight:600}}>Home</a><a href="/tools" style={{color:"#6b7280", textDecoration:"none"}}>All Tools</a><a href="/about" style={{color:"#6b7280", textDecoration:"none"}}>About</a><a href="/contact" style={{color:"#6b7280", textDecoration:"none"}}>Contact</a></nav>
        <a href="#tools" style={{background:"#111827", color:"#fff", padding:"8px 14px", borderRadius:99, textDecoration:"none", fontWeight:600, fontSize:12}}>Explore Tools →</a>
      </header>

      {/* HERO */}
      <section style={{padding:"38px 16px 22px", textAlign:"center", maxWidth:760, margin:"0 auto"}}>
        <span style={{background:"#fdf2f8", color:"#ec4899", padding:"6px 12px", borderRadius:99, fontSize:11, fontWeight:700, letterSpacing:0.5}}>FREE • NO WATERMARK • 100% PRIVATE</span>
        <h1 style={{fontSize:34, lineHeight:1.15, margin:"14px 0 10px", fontWeight:800}}>Every Tool You Need.<br/><span style={{color:"#ec4899"}}>In One Place.</span></h1>
        <p style={{fontSize:14, color:"#6b7280", lineHeight:1.65, maxWidth:600, margin:"0 auto"}}>Compress Image to Any KB • Video Compressor • Image to Text • Text to Speech • PDF Tools in HD — Free forever.</p>
        <div style={{display:"flex", gap:10, justifyContent:"center", marginTop:18, flexWrap:"wrap"}}>
          <a href="#tools" style={{background:"#ec4899", color:"#fff", padding:"11px 20px", borderRadius:99, textDecoration:"none", fontWeight:700, fontSize:13}}>Explore All Tools →</a>
          <a href="/compress-image" style={{background:"#f0fdf4", border:"1px solid #bbf7d0", color:"#15803d", padding:"11px 20px", borderRadius:99, textDecoration:"none", fontWeight:700, fontSize:13}}>Compress Image to 20KB</a>
        </div>
        <p style={{fontSize:12, color:"#9ca3af", marginTop:14}}>Trusted by students, creators & small businesses • No sign-up needed</p>
      </section>

      {/* SEARCH */}
      <section id="tools" style={{maxWidth:1100, margin:"0 auto", padding:"0 16px"}}>
        <h2 style={{fontSize:22, margin:0}}>Find Your Tool <span style={{color:"#9ca3af", fontWeight:400}}>in seconds.</span></h2>
        <div style={{display:"flex", gap:10, margin:"14px 0", flexWrap:"wrap"}}>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search tools... e.g. compress image, jpg to pdf..." style={{flex:1, minWidth:220, padding:"11px 14px", borderRadius:99, border:"1px solid #e5e7eb", fontSize:13, outline:"none"}} />
        </div>
        <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>{CATS.map(c=><button key={c} onClick={()=>setCat(c)} style={{padding:"7px 14px", borderRadius:99, border: cat===c ? "1px solid #111827" : "1px solid #e5e7eb", background:cat===c?"#111827":"#fff", color:cat===c?"#fff":"#374151", cursor:"pointer", fontSize:12, fontWeight:600}}>{c}</button>)}</div>
        <p style={{fontSize:12, color:"#9ca3af", margin:"12px 0 0"}}>{filtered.length} TOOLS FOUND</p>
      </section>

      {/* TOOLS GRID - CLEAN CARDS */}
      <section style={{maxWidth:1100, margin:"14px auto 0", padding:"0 16px", display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(250px, 1fr))", gap:14}}>
        {filtered.map((t)=>(
          <a key={t.t} href={t.h} style={{border:"1px solid #f3f4f6", borderRadius:16, overflow:"hidden", textDecoration:"none", color:"#111827", background:"#fff", display:"block"}}>
            <img src={t.img} alt={t.t} style={{width:"100%", height:150, objectFit:"cover", display:"block"}} />
            <div style={{padding:14}}>
              <span style={{fontSize:10, fontWeight:800, color:"#ec4899", letterSpacing:1}}>{t.c}</span>
              <h3 style={{fontSize:15, margin:"6px 0 6px", lineHeight:1.3}}>{t.t}</h3>
              <p style={{fontSize:12.5, color:"#6b7280", lineHeight:1.6, margin:0}}>{t.d}</p>
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:12}}>
                <span style={{fontSize:11, color:"#22c55e", fontWeight:700}}>{t.tags.join(" • ")}</span>
                <span style={{fontWeight:700, color:"#111827", fontSize:12}}>Open →</span>
              </div>
            </div>
          </a>
        ))}
      </section>

      {/* WHY */}
      <section style={{maxWidth:1100, margin:"28px auto 0", padding:"0 16px"}}>
        <h2 style={{fontSize:21, margin:"0 0 6px"}}>Why NEXORA Tools?</h2>
        <p style={{color:"#6b7280", lineHeight:1.65, fontSize:13, margin:0}}>Simple, private and exact.</p>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:12, marginTop:14}}>
          <div style={{background:"#fdf2f8", borderRadius:14, padding:14}}><b style={{fontSize:13, color:"#be185d"}}>100% Private</b><p style={{color:"#4b5563", lineHeight:1.6, fontSize:12.5, margin:"6px 0 0"}}>Files never upload to server. Everything runs in your browser.</p></div>
          <div style={{background:"#f0fdf4", borderRadius:14, padding:14}}><b style={{fontSize:13, color:"#15803d"}}>Exact KB / MB</b><p style={{color:"#4b5563", lineHeight:1.6, fontSize:12.5, margin:"6px 0 0"}}>20KB, 50KB, 10MB — exact size, not random %. Perfect for forms.</p></div>
          <div style={{background:"#fdf2f8", borderRadius:14, padding:14}}><b style={{fontSize:13, color:"#be185d"}}>No Watermark, HD</b><p style={{color:"#4b5563", lineHeight:1.6, fontSize:12.5, margin:"6px 0 0"}}>HD quality, zero watermark, forever free.</p></div>
          <div style={{background:"#f0fdf4", borderRadius:14, padding:14}}><b style={{fontSize:13, color:"#15803d"}}>No Sign-Up</b><p style={{color:"#4b5563", lineHeight:1.6, fontSize:12.5, margin:"6px 0 0"}}>Open any tool and start instantly. No login, no waiting.</p></div>
        </div>
      </section>

      {/* HOW TO USE */}
      <section style={{maxWidth:1100, margin:"24px auto 0", padding:"0 16px"}}>
        <h2 style={{fontSize:21, margin:"0 0 12px"}}>How To Use?</h2>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:12}}>
          <div style={{border:"1px solid #f3f4f6", borderRadius:14, padding:14}}><b style={{fontSize:13}}>1. Search</b><p style={{color:"#6b7280", fontSize:12.5, lineHeight:1.6, margin:"6px 0 0"}}>Type your tool name in the search box.</p></div>
          <div style={{border:"1px solid #f3f4f6", borderRadius:14, padding:14}}><b style={{fontSize:13}}>2. Open Tool</b><p style={{color:"#6b7280", fontSize:12.5, lineHeight:1.6, margin:"6px 0 0"}}>Click Open. Upload file or type text.</p></div>
          <div style={{border:"1px solid #f3f4f6", borderRadius:14, padding:14}}><b style={{fontSize:13}}>3. Download</b><p style={{color:"#6b7280", fontSize:12.5, lineHeight:1.6, margin:"6px 0 0"}}>Get HD result without watermark. Free.</p></div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{maxWidth:1100, margin:"24px auto 0", padding:"0 16px"}}>
        <h2 style={{fontSize:21, margin:"0 0 12px"}}>Frequently Asked Questions</h2>
        {FAQS.map(f=>(
          <div key={f.q} style={{border:"1px solid #f3f4f6", borderRadius:14, padding:14, marginBottom:10}}>
            <b style={{fontSize:13}}>{f.q}</b>
            <p style={{color:"#6b7280", fontSize:12.5, lineHeight:1.65, margin:"6px 0 0"}}>{f.a}</p>
          </div>
        ))}
      </section>

      {/* FOUNDER */}
      <section style={{maxWidth:760, margin:"28px auto 0", padding:"0 16px 20px", textAlign:"center"}}>
        <span style={{background:"#fdf2f8", color:"#ec4899", padding:"5px 12px", borderRadius:99, fontSize:11, fontWeight:800, letterSpacing:1}}>FOUNDER</span>
        <h2 style={{fontSize:21, margin:"10px 0 8px"}}>Meet the Founder — Ayush Chauhan</h2>
        <img src="/ayushchauhan.jpg" alt="Ayush Chauhan - Founder of NEXORA Tools" style={{width:180, height:180, objectFit:"cover", borderRadius:"50%", border:"3px solid #fce7f3", marginTop:8}} />
        <p style={{color:"#6b7280", fontSize:13, lineHeight:1.7, margin:"14px auto 0", maxWidth:600}}>Ayush Chauhan is the founder of NEXORA Tools. He built this platform to give students, creators and small businesses free, fast and private tools — without watermark, sign-up or hidden charges.</p>
      </section>
    </div>
  );
}
