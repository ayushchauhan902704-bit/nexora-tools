"use client";
import { useState } from "react";

const TOOLS = [
  { t:"Background Remover", d:"Remove background from any photo in 5 seconds. Transparent PNG, White / Blue / Red. No watermark, 100% free. Upload your photo, AI will remove background automatically in HD quality. Download transparent PNG and use it for passport, shop, YouTube thumbnail or any design. Works on mobile and desktop, no sign-up needed. Your photo never leaves your device, 100% private.", h:"/background-remover", c:"IMAGE", img:"/backgroundremover.jpg", tags:["AI","HD"] },
  { t:"Compress Image to Any KB", d:"JPG / PNG / WEBP to 20KB, 50KB, 100KB, 200KB - Exact size for UPSC, SSC, Bank forms. Upload your image, select exact KB size, and download in one click. No quality loss, no watermark. Perfect for exam forms, college admission, job application and government websites. Works 100% in your browser, so your photo stays private and safe.", h:"/compress-image", c:"IMAGE", img:"/compressimage.png", tags:["Exact KB","Private"] },
  { t:"Passport Photo Maker", d:"Make passport photo in 10 sizes - 20KB, 50KB, Visa, Stamp, 35x45mm. White background. Upload any photo, crop your face, and get passport size photo in seconds. All sizes for India - Passport, PAN, Aadhaar, Voter ID, Driving Licence. Background automatically white. Download HD photo and print at home. No studio, no money, no waiting.", h:"/passport-size-photo-maker", c:"IMAGE", img:"/passportphotomaker.png", tags:["10 Sizes","Exact KB"] },
  { t:"Video Compressor to Any MB", d:"Compress video to exact 5MB, 10MB, 20MB, 100MB - HD quality, no watermark. Upload any video, select exact MB size, and download compressed video in HD. Perfect for WhatsApp, Telegram, email and exam forms. Video never uploads to server, 100% private. Works on mobile, tablet and desktop. Free forever, no limit.", h:"/video-compressor", c:"VIDEO", img:"/videocompressor.jpg", tags:["Exact Size","HD"] },
  { t:"Internet Speed Test - Pro", d:"Check download, upload, ping in 3 seconds - Private and accurate, no sign-up. One click and you will know your real internet speed. Check Jio, Airtel, Vi, BSNL, WiFi speed instantly. No ads, no tracking, no sign-up. Works on mobile and desktop. Share your result with friends in one click.", h:"/internet-speed-test", c:"TEXT", img:"/internetspeedtest.jpg", tags:["PRO Meter","Private"] },
  { t:"Image DPI Changer - 72 to 300 DPI", d:"Change JPG, PNG, HEIC DPI to 72, 150, 300, 600 - For printing, passport, exam. Upload image, select DPI, download in seconds. Perfect for printing, UPSC form, passport photo and college admission. No watermark, HD quality. Your image never leaves your device. Free, fast and private.", h:"/image-dpi-changer", c:"IMAGE", img:"/imagedpichanger.jpg", tags:["300 DPI","No Watermark"] },
  { t:"Image to Text - OCR Free", d:"Extract text from JPG, PNG in 3 seconds - Fast and private, no upload to server. Upload photo of book, notes, bill or handwritten page, and get editable text instantly. Supports Hindi and English. Copy text or download it. Perfect for students, teachers and office work. 100% free, no sign-up.", h:"/image-to-text", c:"IMAGE", img:"/imagetotext.jpg", tags:["OCR","Private"] },
  { t:"Text to Speech - 40+ Languages", d:"Convert text to real human voice - 40+ languages, free download. Type or paste any text, select Hindi, English or 40+ languages, and listen in real human voice. Download MP3 audio for free. Perfect for YouTube videos, reels, study notes and presentations. No sign-up, no watermark, no limit.", h:"/text-to-speech", c:"TEXT", img:"/texttospeech.jpg", tags:["40+ Lang","Real Voice"] },
  { t:"Love Calculator - By Name", d:"Check love compatibility % by names - Fun test, share with friends. Enter your name and your crush name, and see your love percentage instantly. Fun, viral test for friends, couples and classmates. Share your result on WhatsApp and Instagram. 100% free, no sign-up, just for fun.", h:"/love-calculator", c:"CALCULATOR", img:"/lovecalculator.jpg", tags:["Viral","Fun"] },
  { t:"JPG to PDF - Best", d:"50 images to single PDF - No watermark, HD quality. Upload 50 JPG / PNG photos, arrange them, and download one clean PDF in HD. Perfect for notes, documents, bills and exam forms. No sign-up, no watermark. Your files never upload to server, 100% private.", h:"/jpg-to-pdf", c:"PDF", img:"/jpgtopdf.jpg", tags:["50 Photos","HD"] },
  { t:"PDF to JPG - HD", d:"Convert PDF pages to HD JPG images - No watermark, private. Upload PDF, and convert every page to HD JPG image in seconds. Perfect for notes, documents and exam forms. Download all images in one click. No watermark, no sign-up. Files stay in your browser, 100% safe.", h:"/pdf-to-jpg", c:"PDF", img:"/pdftojpg.png", tags:["HD","Private"] },
  { t:"QR Code Generator - No.1", d:"Create QR for link, text, WiFi - Instant HD download. Type link, text, UPI or WiFi password, and get HD QR code instantly. Download PNG and print it anywhere - shop, menu, visiting card, poster. No watermark, no sign-up. Free forever.", h:"/qr-code-generator", c:"IMAGE", img:"/qrcodegenerator.png", tags:["Instant","HD"] },
  { t:"PDF to Word - HD", d:"Convert PDF to editable Word DOC - Keep formatting, no watermark. Upload PDF, and get editable Word file in seconds. Text, tables and layout stay same. Perfect for notes, resume, office work. No sign-up, no watermark. Your file never leaves your device.", h:"/pdf-to-word", c:"PDF", img:"/pdftoword.png", tags:["Editable","HD"] },
  { t:"Word to PDF - HD", d:"DOCX, DOC to PDF - A4, HD, no watermark. Upload Word file, and download clean A4 PDF in HD in seconds. Perfect for resume, assignment, office documents. No watermark, no sign-up. File stays private in your browser.", h:"/word-to-pdf", c:"PDF", img:"/wordtopdf.PNG", tags:["A4 HD","HD"] },
  { t:"PDF Merge & Split", d:"Merge multiple PDFs + Split PDF into pages - Unlimited, free. Merge 10 PDFs into one, or split one PDF into many pages. No limit, no watermark, HD quality. Perfect for notes, documents, exam forms. Works 100% in browser, files never upload.", h:"/pdf-merge-split", c:"PDF", img:"/pdfmergesplit.PNG", tags:["Unlimited","Free"] },
  { t:"BMI Calculator", d:"Check Body Mass Index - Healthy weight range, instant result. Enter height and weight, and get BMI, healthy range and health tips instantly. Perfect for fitness, gym and health check. No sign-up, free forever.", h:"/bmi-calculator", c:"CALCULATOR", img:"/bmicalculator.jpg", tags:["Health","Instant"] },
  { t:"Age Calculator", d:"Calculate exact age in years, months, days from DOB. Enter date of birth, and get exact age in years, months, days, hours and minutes. Perfect for exam forms, Aadhaar, PAN and school admission. Instant result, no sign-up.", h:"/age-calculator", c:"CALCULATOR", img:"/agecalculator.jpg", tags:["DOB","Exact"] },
  { t:"Loan EMI Calculator", d:"EMI, Interest, Total Payment - Home, Car, Personal loan. Enter loan amount, interest and time, and get monthly EMI, total interest and total payment instantly. Perfect for home loan, car loan, personal loan planning. Free, instant, no sign-up.", h:"/loan-emi-calculator", c:"CALCULATOR", img:"/loanemicalculator.jpg", tags:["EMI","Finance"] },
  { t:"Percentage Calculator", d:"Find X% of Y - Quick percent, instant as you type. Calculate discount, marks, profit, tax - anything in percentage in seconds. Type numbers and get instant answer. No sign-up, free forever.", h:"/percentage-calculator", c:"CALCULATOR", img:"/percentagecalculator.jpg", tags:["Instant","Fast"] },
  { t:"Discount Calculator", d:"Original price, discount %, final price + savings. Enter MRP and discount, and get final price and total savings instantly. Perfect for shopping, Flipkart, Amazon, Myntra sale. Know real discount before buying. Free, instant.", h:"/discount-calculator", c:"CALCULATOR", img:"/discountcalculator.jpg", tags:["Savings"] },
  { t:"Date Difference Calculator", d:"Days between two dates - Age, duration, countdown. Select two dates and get days, weeks, months and years between them instantly. Perfect for age, job duration, countdown and planning. Free, instant, no sign-up.", h:"/date-difference-calculator", c:"CALCULATOR", img:"/datedifferencecalculator.jpg", tags:["Duration"] },
  { t:"Word Counter - Private", d:"Count words, characters, sentences instant - Private, no upload. Type or paste text, and get words, characters, sentences and reading time instantly. Perfect for essay, assignment, Instagram caption, YouTube description. Your text never leaves your device.", h:"/word-counter", c:"TEXT", img:"/wordcounter.jpg", tags:["Instant","Private"] },
  { t:"Character Counter", d:"Char count with & without spaces - For social media, exam. Count characters for Twitter, Instagram bio, SMS, exam form instantly. See count with spaces and without spaces. Free, instant, no sign-up.", h:"/character-counter", c:"TEXT", img:"/charactercounter.jpg", tags:["Social"] },
  { t:"AI Text Humanizer", d:"Make AI text sound human - Bypass detectors, natural writing. Paste ChatGPT / AI text, and convert it to natural human writing in seconds. Perfect for assignment, blog, content writing. No sign-up, free, private.", h:"/ai-text-humanizer", c:"TEXT", img:"/aitexthumanizer.jpg", tags:["AI","Humanize"] },
  { t:"Unit Converter - Instant", d:"km to miles, kg to lbs, C to F - Instant as you type. Convert length, weight, temperature, speed, area - all units instantly. Type one value and get all conversions. Perfect for study, cooking, travel. Free, instant.", h:"/unit-converter", c:"TEXT", img:"/unitconverter.jpg", tags:["Instant","All Units"] },
  { t:"Password Generator", d:"Generate strong, secure random passwords - Private. One click and get strong password with letters, numbers and symbols. Copy and use anywhere. Password never saved, 100% private. Perfect for Gmail, Instagram, bank apps. Free forever.", h:"/password-generator", c:"TEXT", img:"/passwordgenerator.jpg", tags:["Secure"] },
  { t:"Resume Builder - ATS", d:"Make ATS resume in 2 mins - PDF download, no watermark. Fill your details, select template, and download ATS friendly resume PDF in HD. Perfect for fresher, job, internship. No sign-up, no watermark. Free forever.", h:"/resume-builder", c:"TEXT", img:"/resumebuilder.jpg", tags:["ATS HD","PDF"] },
  { t:"CPS Test", d:"Clicks Per Second Test - How fast can you click? Test your clicking speed in 1 sec, 5 sec, 10 sec. Click as fast as you can, and get your CPS score instantly. Challenge your friends, compare score, and improve your gaming speed. Perfect for gamers, Minecraft, BGMI players. Free, no sign-up, instant result.", h:"/cps-test", c:"TEXT", img:"/cpstest.jpg", tags:["Game","Speed"] },
  { t:"Reaction Time Test", d:"Test your reaction time in milliseconds - How fast is your brain? Click when screen turns green, and get your reaction time in ms. Average human is 250ms, gamers are under 200ms. Play again and improve your speed. Perfect for gamers, drivers, athletes. Free, fun, no sign-up.", h:"/reaction-time-test", c:"TEXT", img:"/reactiontimetest.jpg", tags:["Game","Brain"] },
  { t:"Spin Wheel", d:"Spin the wheel and pick a random winner - For giveaway, class, games. Add names, spin wheel, and get random winner instantly. Perfect for giveaway, classroom, party games, team selection. No sign-up, free, fun. Spin again and again, unlimited.", h:"/spin-wheel", c:"TEXT", img:"/spinwheel.jpg", tags:["Fun","Random"] },
  { t:"Coin Flip + Dice Roller", d:"Flip a coin or roll a dice online - Instant, fair, random. Can't decide? Flip coin - Heads or Tails in one click. Roll dice for Ludo, games, decisions. 100% fair and random. Perfect for games, party, decisions. Free, instant, no sign-up.", h:"/coin-flip-dice-roller", c:"TEXT", img:"/coinflipdice.jpg", tags:["Fun","Random"] },
  { t:"Countdown", d:"Countdown timer for exam, birthday, New Year - Set date and time, and see live countdown in days, hours, minutes, seconds. Perfect for UPSC exam, birthday, wedding, New Year, sale. Share countdown with friends. Free, no sign-up, live timer.", h:"/countdown", c:"TEXT", img:"/countdown.jpg", tags:["Timer","Live"] },
  { t:"Random Team Generator", d:"Split names into random teams in seconds - For class, office, games. Add names, select how many teams, and get fair random teams instantly. Perfect for cricket, football, classroom, office games. No bias, 100% random. Free, no sign-up.", h:"/random-team-generator", c:"TEXT", img:"/randomteamgenerator.jpg", tags:["Random","Teams"] },
  { t:"Invoice Generator", d:"Make professional invoice in 2 mins - GST, PDF download, free. Add your shop name, items, price, GST, and download professional invoice PDF instantly. Perfect for small business, shop, freelancer. No watermark, no sign-up. Free forever.", h:"/invoice-generator", c:"TEXT", img:"/invoicegenerator.jpg", tags:["GST","PDF"] },
  { t:"Salary to Hourly", d:"Convert monthly salary to hourly rate - Know your real value. Enter monthly salary and working hours, and get hourly, daily, weekly rate instantly. Perfect for job offer comparison, freelancer rate, part-time work. Free, instant, no sign-up.", h:"/salary-to-hourly", c:"CALCULATOR", img:"/salarytohourly.jpg", tags:["Salary","Instant"] },
  { t:"Tip Calculator", d:"Calculate tip and split bill with friends - No confusion. Enter bill amount, tip %, and number of people, and get tip amount and per person share instantly. Perfect for restaurant, cafe, party. Free, instant, no sign-up.", h:"/tip-calculator", c:"CALCULATOR", img:"/tipcalculator.jpg", tags:["Bill Split","Instant"] },
];

const CATS = ["ALL","IMAGE","PDF","CALCULATOR","TEXT","VIDEO"];

const FAQS = [
  { q:"Is THE NEXORA TOOLS really 100% free?", a:"Yes. All tools are completely free forever. No sign-up, no hidden charges, no watermark and no daily limit." },
  { q:"Are my files safe and private?", a:"Yes. All tools run inside your browser. Your photos, PDFs and videos never upload to our server. Your files never leave your device." },
  { q:"How to compress image to exact 20KB or 50KB?", a:"Open Compress Image to Any KB, upload your JPG / PNG, select 20KB or 50KB, and download. It is perfect for UPSC, SSC, Bank and college forms." },
  { q:"Who is the founder of THE NEXORA TOOLS?", a:"THE NEXORA TOOLS was founded by Ayush Chauhan from India. He built this platform to give students, creators and small businesses free, fast and private tools." },
  { q:"Do I need to create an account?", a:"No. You can use every tool without sign-up or login. Just open the tool, use it and download your result." },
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
      <header style={{display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 14px", borderBottom:"1px solid #e5e7eb", position:"sticky", top:0, background:"#fff", zIndex:10, maxWidth:1100, margin:"0 auto", width:"100%", boxSizing:"border-box"}}>
        <a href="/" style={{fontWeight:800, fontSize:17, color:"#111827", textDecoration:"none"}}>NEXORA<span style={{color:"#2563eb"}}>.</span></a>
        <nav style={{display:"flex", gap:12, fontSize:12.5}}><a href="/" style={{color:"#111827", textDecoration:"none"}}>Home</a><a href="/about" style={{color:"#111827", textDecoration:"none"}}>About</a><a href="/contact" style={{color:"#111827", textDecoration:"none"}}>Contact</a></nav>
        <a href="#tools" style={{background:"#2563eb", color:"#fff", padding:"7px 11px", borderRadius:8, textDecoration:"none", fontWeight:600, fontSize:12}}>Explore Tools →</a>
      </header>

      {/* HERO */}
      <section style={{padding:"26px 14px 18px", textAlign:"center", maxWidth:760, margin:"0 auto"}}>
        <span style={{background:"#eff6ff", color:"#2563eb", padding:"4px 10px", borderRadius:20, fontSize:10.5, fontWeight:700, letterSpacing:0.3}}>FREE TOOLS • NO WATERMARK • 100% PRIVATE</span>
        <h1 style={{fontSize:30, lineHeight:1.15, margin:"12px 0 8px", fontWeight:800}}>Every Tool You Need.<br/><span style={{color:"#2563eb"}}>In One Place.</span></h1>
        <p style={{fontSize:13.5, color:"#4b5563", lineHeight:1.65, maxWidth:640, margin:"0 auto"}}>Compress Image to Any KB • Video Compressor to Exact MB • Image to Text OCR • Text to Speech in 40+ Languages • PDF Tools in HD — No Watermark, Trusted Worldwide.</p>
        <div style={{display:"flex", gap:9, justifyContent:"center", marginTop:16, flexWrap:"wrap"}}>
          <a href="#tools" style={{background:"#2563eb", color:"#fff", padding:"9px 15px", borderRadius:9, textDecoration:"none", fontWeight:600, fontSize:13}}>Explore All Tools →</a>
          <a href="/compress-image" style={{border:"1px solid #d1d5db", color:"#111827", padding:"9px 15px", borderRadius:9, textDecoration:"none", fontWeight:600, fontSize:13}}>Compress Image to 20KB</a>
        </div>
        <p style={{fontSize:11.5, color:"#6b7280", marginTop:12}}>Trusted by students, creators & small businesses in India and worldwide • No sign-up needed</p>
      </section>

      {/* 400-500 WORD CONTENT - THENEXORATOOLS */}
      <section style={{maxWidth:760, margin:"0 auto", padding:"0 14px 22px"}}>
        <h2 style={{fontSize:19, textAlign:"center", margin:"0 0 10px"}}>Welcome to THE NEXORA TOOLS - Free Online Tools for Everyone</h2>
        <p style={{fontSize:12.5, color:"#4b5563", lineHeight:1.75, margin:0}}>THE NEXORA TOOLS is India&apos;s fastest growing free online tools platform, founded by Ayush Chauhan. Our mission is very simple - every useful tool should be free, fast, private and easy for everyone. Whether you are a student, creator, teacher, small business owner or job seeker, you will find the right tool here in seconds, without sign-up, without watermark and without any hidden charges. Today, lakhs of students use THE NEXORA TOOLS every month for exam forms, documents, study and content creation. From compressing an image to exact 20KB for UPSC, SSC and Bank forms, to making a passport size photo at home, to converting JPG to PDF in HD, everything is available here in one clean website. All tools work 100% inside your browser. That means your photos, PDFs, videos and text never upload to any server. Your files never leave your device. This is why THE NEXORA TOOLS is 100% private and safe. No data leak, no tracking, no waiting. You open the tool, use it, and download your result instantly.</p>
        <p style={{fontSize:12.5, color:"#4b5563", lineHeight:1.75, margin:"10px 0 0"}}>We have tools for every need - Image Tools like Background Remover, Compress Image, Passport Photo Maker, Image DPI Changer and Image to Text OCR. PDF Tools like JPG to PDF, PDF to JPG, PDF to Word, Word to PDF and PDF Merge &amp; Split. Calculator Tools like BMI, Age, Loan EMI, Percentage, Discount and Date Difference. Text Tools like Word Counter, AI Text Humanizer, Unit Converter, Password Generator and Resume Builder. Video Tools like Video Compressor to Exact MB. And Fun &amp; Utility Tools like CPS Test, Reaction Time Test, Spin Wheel, Coin Flip, Countdown, Invoice Generator, Salary to Hourly and Tip Calculator. Every tool is HD quality, mobile friendly, and works on Android, iPhone, tablet and desktop. No app download needed. Just open thenexoratools.com in your browser and start using any tool for free. We update our tools regularly and add new tools based on your requests. If you need any tool, just contact us. THE NEXORA TOOLS is made in India, for the world - free forever, for everyone.</p>
      </section>

      {/* SEARCH */}
      <section id="tools" style={{maxWidth:1100, margin:"0 auto", padding:"0 14px"}}>
        <h2 style={{fontSize:21, margin:0}}>Find Your Tool <span style={{color:"#6b7280", fontWeight:400}}>in seconds.</span></h2>
        <p style={{color:"#4b5563", fontSize:13, lineHeight:1.6, margin:"6px 0 0"}}>Search from all powerful tools. Everything runs in your browser — fast, private & free forever.</p>
        <div style={{display:"flex", gap:8, margin:"14px 0", flexWrap:"wrap"}}>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search tools... e.g. compress image to 50kb, jpg to pdf..." style={{flex:1, minWidth:210, padding:"9px 11px", borderRadius:9, border:"1px solid #d1d5db", fontSize:13}} />
          <div style={{display:"flex", gap:6, flexWrap:"wrap"}}>{CATS.map(c=><button key={c} onClick={()=>setCat(c)} style={{padding:"7px 11px", borderRadius:20, border:"1px solid #d1d5db", background:cat===c?"#111827":"#fff", color:cat===c?"#fff":"#111827", cursor:"pointer", fontSize:12}}>{c}</button>)}</div>
        </div>
        <p style={{fontSize:11.5, color:"#6b7280", margin:0}}>{filtered.length} TOOLS FOUND</p>
      </section>

      {/* TOOLS - ALTERNATE LEFT / RIGHT */}
      <section style={{maxWidth:1000, margin:"14px auto 0", padding:"0 14px", display:"flex", flexDirection:"column", gap:14}}>
        {filtered.map((t,i)=>{
          const left = i % 2 === 0;
          return (
            <a key={t.t} href={t.h} style={{display:"flex", flexDirection: left ? "row" : "row-reverse", gap:14, alignItems:"center", border:"1px solid #e5e7eb", borderRadius:14, padding:12, textDecoration:"none", color:"#111827", background:"#fff", flexWrap:"wrap"}}>
              <img src={t.img} alt={`${t.t} - Free Online Tool by THE NEXORA TOOLS`} style={{width:150, height:150, objectFit:"cover", borderRadius:12, flexShrink:0, display:"block"}} />
              <div style={{flex:1, minWidth:220, textAlign:"left"}}>
                <span style={{fontSize:10, fontWeight:700, color:"#2563eb", letterSpacing:0.4}}>{t.c}</span>
                <h3 style={{fontSize:16, margin:"5px 0 6px", lineHeight:1.3}}>{t.t}</h3>
                <p style={{fontSize:12.5, color:"#4b5563", lineHeight:1.65, margin:0, textAlign:"justify"}}>{t.d}</p>
                <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:10}}>
                  <span style={{fontSize:11, color:"#6b7280"}}>{t.tags.join(" • ")}</span>
                  <span style={{fontWeight:700, color:"#2563eb", fontSize:12}}>OPEN →</span>
                </div>
              </div>
            </a>
          );
        })}
      </section>

      {/* WHY */}
      <section style={{maxWidth:1100, margin:"20px auto 0", padding:"0 14px"}}>
        <h2 style={{fontSize:20, margin:"0 0 6px"}}>Why THE NEXORA TOOLS is No.1?</h2>
        <p style={{color:"#4b5563", lineHeight:1.65, fontSize:13, margin:0}}>Simple, private and exact. That is why lakhs of users trust THE NEXORA TOOLS.</p>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:11, marginTop:12}}>
          <div style={{border:"1px solid #e5e7eb", borderRadius:11, padding:12}}><b style={{fontSize:13}}>01 - 100% Private</b><p style={{color:"#4b5563", lineHeight:1.6, fontSize:12.5, margin:"5px 0 0"}}>Files never upload to server. 100% browser processing. Your data stays with you.</p></div>
          <div style={{border:"1px solid #e5e7eb", borderRadius:11, padding:12}}><b style={{fontSize:13}}>02 - Exact KB / MB Size</b><p style={{color:"#4b5563", lineHeight:1.6, fontSize:12.5, margin:"5px 0 0"}}>20KB, 50KB, 10MB — exact size, not random %. Perfect for exam forms.</p></div>
          <div style={{border:"1px solid #e5e7eb", borderRadius:11, padding:12}}><b style={{fontSize:13}}>03 - No Watermark, HD</b><p style={{color:"#4b5563", lineHeight:1.6, fontSize:12.5, margin:"5px 0 0"}}>HD quality, zero watermark, forever free. Download and use anywhere.</p></div>
          <div style={{border:"1px solid #e5e7eb", borderRadius:11, padding:12}}><b style={{fontSize:13}}>04 - No Sign-Up</b><p style={{color:"#4b5563", lineHeight:1.6, fontSize:12.5, margin:"5px 0 0"}}>Open any tool and start using it instantly. No login, no email, no waiting.</p></div>
        </div>
      </section>

      {/* HOW TO USE */}
      <section style={{maxWidth:1100, margin:"20px auto 0", padding:"0 14px"}}>
        <h2 style={{fontSize:20, margin:"0 0 6px"}}>How to Use THE NEXORA TOOLS?</h2>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:11, marginTop:10}}>
          <div style={{background:"#f9fafb", borderRadius:11, padding:12}}><b style={{fontSize:13}}>Step 1 - Search</b><p style={{color:"#4b5563", fontSize:12.5, lineHeight:1.6, margin:"5px 0 0"}}>Type your tool name in the search box, like “compress image” or “jpg to pdf”.</p></div>
          <div style={{background:"#f9fafb", borderRadius:11, padding:12}}><b style={{fontSize:13}}>Step 2 - Open Tool</b><p style={{color:"#4b5563", fontSize:12.5, lineHeight:1.6, margin:"5px 0 0"}}>Click OPEN. Upload your file or type your text. No sign-up needed.</p></div>
          <div style={{background:"#f9fafb", borderRadius:11, padding:12}}><b style={{fontSize:13}}>Step 3 - Download</b><p style={{color:"#4b5563", fontSize:12.5, lineHeight:1.6, margin:"5px 0 0"}}>Get your result in HD, without watermark, and download it for free.</p></div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{maxWidth:1100, margin:"20px auto 0", padding:"0 14px"}}>
        <h2 style={{fontSize:20, margin:"0 0 10px"}}>Frequently Asked Questions</h2>
        {FAQS.map(f=>(
          <div key={f.q} style={{border:"1px solid #e5e7eb", borderRadius:11, padding:"12px", marginBottom:9}}>
            <b style={{fontSize:13}}>{f.q}</b>
            <p style={{color:"#4b5563", fontSize:12.5, lineHeight:1.65, margin:"5px 0 0"}}>{f.a}</p>
          </div>
        ))}
      </section>

      {/* FOUNDER - BADA PHOTO, UPAR FOUNDER */}
      <section style={{maxWidth:760, margin:"26px auto 0", padding:"0 14px 10px", textAlign:"center"}}>
        <span style={{background:"#eff6ff", color:"#2563eb", padding:"4px 12px", borderRadius:20, fontSize:11, fontWeight:800, letterSpacing:1}}>FOUNDER</span>
        <h2 style={{fontSize:21, margin:"10px 0 8px"}}>Meet the Founder — Ayush Chauhan</h2>
        <img src="/ayushchauhan.jpg" alt="Ayush Chauhan - Founder of THE NEXORA TOOLS" style={{width:210, height:210, objectFit:"cover", borderRadius:"50%", border:"3px solid #e5e7eb", marginTop:6}} />
        <p style={{color:"#4b5563", fontSize:13, lineHeight:1.7, margin:"12px auto 0", maxWidth:640}}>Ayush Chauhan is an Indian creator and developer and the founder of THE NEXORA TOOLS (thenexoratools.com). He started this platform because students in India were struggling with paid tools, watermarks and complicated websites for simple tasks like compressing an image to 20KB or making a passport photo. His vision is simple — every useful tool should be free, private and easy for everyone.</p>
        <p style={{fontSize:12.5, color:"#4b5563", marginTop:8}}>Hello, I am <b style={{color:"#111827"}}>Ayush Chauhan</b>, the founder of <b style={{color:"#111827"}}>THE NEXORA TOOLS</b>. I created this platform with one simple mission — to give everyone free, fast and private tools without watermark, sign-up or hidden charges.</p>
      </section>

      <footer style={{borderTop:"1px solid #e5e7eb", padding:"22px 14px", marginTop:24}}>
        <div style={{maxWidth:1100, margin:"0 auto", display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:18}}>
          <div><b style={{fontSize:17}}>NEXORA.</b><p style={{color:"#4b5563", maxWidth:300, fontSize:12.5, lineHeight:1.6}}>Free tools trusted worldwide. Fast, Private, Browser-Based, No Watermark, HD. Founded by Ayush Chauhan.</p><a href="mailto:ayushchauhan902704@gmail.com" style={{color:"#2563eb", fontSize:12.5}}>ayushchauhan902704@gmail.com</a></div>
          <div><h4 style={{fontSize:13, margin:"0 0 8px"}}>Popular Tools</h4><p style={{fontSize:12.5, margin:"4px 0"}}><a href="/image-to-text" style={{color:"#4b5563", textDecoration:"none"}}>Image to Text OCR</a></p><p style={{fontSize:12.5, margin:"4px 0"}}><a href="/video-compressor" style={{color:"#4b5563", textDecoration:"none"}}>Video Compressor</a></p><p style={{fontSize:12.5, margin:"4px 0"}}><a href="/passport-size-photo-maker" style={{color:"#4b5563", textDecoration:"none"}}>Passport Photo</a></p></div>
          <div><h4 style={{fontSize:13, margin:"0 0 8px"}}>Legal</h4><p style={{fontSize:12.5, margin:"4px 0"}}><a href="/about" style={{color:"#4b5563", textDecoration:"none"}}>About Us</a></p><p style={{fontSize:12.5, margin:"4px 0"}}><a href="/contact" style={{color:"#4b5563", textDecoration:"none"}}>Contact</a></p><p style={{fontSize:12.5, margin:"4px 0"}}><a href="/privacy" style={{color:"#4b5563", textDecoration:"none"}}>Privacy Policy</a></p><p style={{fontSize:12.5, margin:"4px 0"}}><a href="/terms" style={{color:"#4b5563", textDecoration:"none"}}>Terms</a></p></div>
        </div>
        <p style={{textAlign:"center", color:"#6b7280", marginTop:18, fontSize:12}}>© 2026 THE NEXORA TOOLS • thenexoratools.com • Free Forever • Founded by Ayush Chauhan</p>
      </footer>
    </div>
  );
}
