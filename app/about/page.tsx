export const metadata = {
  title: "About NEXORA - Free Online Tools",
  description: "NEXORA is a privacy-first toolbox from Dehradun. No ads, no signups, no tracking.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function Page() {
  const card = { background: "#fff", border: "1px solid #ececf3", borderRadius: 20, padding: 24, marginBottom: 16 };
  return (
    <div style={{ fontFamily: "-apple-system,BlinkMacSystemFont,Inter,Segoe UI,Roboto,sans-serif", background: "#fcfcff", color: "#111118", lineHeight: 1.7, minHeight: "100vh" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(255,255,255,.9)", backdropFilter: "blur(16px)", borderBottom: "1px solid #ececf3" }}>
        <div style={{ width: "min(1100px,calc(100% - 32px))", margin: "auto", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="/" style={{ fontSize: 22, fontWeight: 900, letterSpacing: -1.2, textDecoration: "none", color: "#111118" }}>NEX<span style={{ color: "#6c5ce7" }}>ORA</span></a>
          <nav style={{ display: "flex", gap: 22, fontSize: 13.5, fontWeight: 600, color: "#5a5a72" }}><a href="/" style={{ textDecoration: "none", color: "inherit" }}>Home</a><a href="/#tools" style={{ textDecoration: "none", color: "inherit" }}>Tools</a><a href="/contact" style={{ textDecoration: "none", color: "inherit" }}>Contact</a></nav>
        </div>
      </header>

      <main>
        <div style={{ width: "min(1100px,calc(100% - 32px))", margin: "auto", padding: "60px 0 40px", textAlign: "center" }}>
          <div style={{ display: "inline-block", background: "#f1efff", color: "#6c5ce7", padding: "5px 12px", borderRadius: 100, fontSize: 11, fontWeight: 700, letterSpacing: 0.5, marginBottom: 14 }}>BUILT IN DEHRADUN, FOR INDIA AND THE WORLD</div>
          <h1 style={{ fontSize: 40, lineHeight: 1.1, letterSpacing: -2, fontWeight: 900 }}>We build simple tools<br />for <span style={{ background: "linear-gradient(90deg,#6c5ce7,#a55eea)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>complex tasks</span></h1>
          <p style={{ maxWidth: 600, margin: "14px auto 0", color: "#66667e", fontSize: 16 }}>NEXORA is a privacy-first toolbox designed to help you get things done faster. No ads. No signups. No tracking. Just tools that work.</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, margin: "30px 0" }}>
            <div style={{ background: "#fff", border: "1px solid #ececf3", borderRadius: 14, padding: 16, textAlign: "center" }}><b style={{ fontSize: 24, display: "block" }}>50+</b><span style={{ fontSize: 12, color: "#77778e", fontWeight: 600 }}>LIVE TOOLS</span></div>
            <div style={{ background: "#fff", border: "1px solid #ececf3", borderRadius: 14, padding: 16, textAlign: "center" }}><b style={{ fontSize: 24, display: "block" }}>100%</b><span style={{ fontSize: 12, color: "#77778e", fontWeight: 600 }}>PRIVATE</span></div>
            <div style={{ background: "#fff", border: "1px solid #ececf3", borderRadius: 14, padding: 16, textAlign: "center" }}><b style={{ fontSize: 24, display: "block" }}>&lt;1s</b><span style={{ fontSize: 12, color: "#77778e", fontWeight: 600 }}>LOAD TIME</span></div>
            <div style={{ background: "#fff", border: "1px solid #ececf3", borderRadius: 14, padding: 16, textAlign: "center" }}><b style={{ fontSize: 24, display: "block" }}>0</b><span style={{ fontSize: 12, color: "#77778e", fontWeight: 600 }}>DATA STORED</span></div>
          </div>
        </div>

        <div style={{ width: "min(1100px,calc(100% - 32px))", margin: "auto", padding: "16px 0" }}>
          <div style={card}>
            <h2 style={{ fontSize: 22, letterSpacing: -0.8, marginBottom: 10 }}>Why we built NEXORA</h2>
            <p style={{ color: "#44445e", fontSize: 15, marginBottom: 10 }}>Every day we need a small tool for work - to edit a document, calculate something, or convert a file. Most websites are cluttered with popups, forced logins, and they track your data.</p>
            <p style={{ color: "#44445e", fontSize: 15 }}>We were tired of that experience. So we decided to build a better alternative - a single, clean, fast place where tools just work, without asking for anything in return.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 16 }}>
            <div style={{ borderRadius: 16, padding: 18, background: "linear-gradient(180deg,#fff,#f9f9ff)", border: "1px solid #ececf3" }}><div style={{ width: 36, height: 36, borderRadius: 10, display: "grid", placeItems: "center", background: "#f1efff", marginBottom: 10 }}>⚡</div><b style={{ display: "block", marginBottom: 5, fontSize: 14 }}>Built for Speed</b><span style={{ fontSize: 13, color: "#66667e" }}>Every tool is optimized to load in under a second, even on slow 4G networks. No heavy scripts.</span></div>
            <div style={{ borderRadius: 16, padding: 18, background: "linear-gradient(180deg,#fff,#f9f9ff)", border: "1px solid #ececf3" }}><div style={{ width: 36, height: 36, borderRadius: 10, display: "grid", placeItems: "center", background: "#f1efff", marginBottom: 10 }}>🔒</div><b style={{ display: "block", marginBottom: 5, fontSize: 14 }}>Privacy by Design</b><span style={{ fontSize: 13, color: "#66667e" }}>All processing happens in your browser. Your files never touch our servers. We don&apos;t store anything.</span></div>
            <div style={{ borderRadius: 16, padding: 18, background: "linear-gradient(180deg,#fff,#f9f9ff)", border: "1px solid #ececf3" }}><div style={{ width: 36, height: 36, borderRadius: 10, display: "grid", placeItems: "center", background: "#f1efff", marginBottom: 10 }}>🎯</div><b style={{ display: "block", marginBottom: 5, fontSize: 14 }}>Simple by Default</b><span style={{ fontSize: 13, color: "#66667e" }}>No learning curve. Open the tool, do your work, and leave. No manual needed.</span></div>
            <div style={{ borderRadius: 16, padding: 18, background: "linear-gradient(180deg,#fff,#f9f9ff)", border: "1px solid #ececf3" }}><div style={{ width: 36, height: 36, borderRadius: 10, display: "grid", placeItems: "center", background: "#f1efff", marginBottom: 10 }}>🌱</div><b style={{ display: "block", marginBottom: 5, fontSize: 14 }}>Growing Every Week</b><span style={{ fontSize: 13, color: "#66667e" }}>We are a living platform. We add new tools every week based on what our users actually need.</span></div>
          </div>

          <div style={{ ...card, marginTop: 16 }}>
            <h2 style={{ fontSize: 22, letterSpacing: -0.8, marginBottom: 10 }}>Our Mission</h2>
            <p style={{ color: "#44445e", fontSize: 15, marginBottom: 10 }}>To build the most trusted and simple toolbox on the internet - where anyone, from a student to a business owner, can find a reliable solution in 10 seconds.</p>
            <p style={{ color: "#44445e", fontSize: 15 }}>We are not trying to be everything. We are trying to be the most useful.</p>

            <div style={{ display: "flex", gap: 16, alignItems: "center", background: "#111118", color: "#fff", borderRadius: 20, padding: 20, marginTop: 20 }}>
              <div style={{ width: 60, height: 60, borderRadius: 14, overflow: "hidden", background: "#222", flexShrink: 0 }}><img src="/ayush.jpg" alt="Ayush Chauhan founder of NEXORA Tools" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
              <div>
                <b style={{ fontSize: 15 }}>Ayush Chauhan</b><br />
                <span style={{ color: "#d0d0e6", fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>FOUNDER, NEXORA TOOLS - DEHRADUN</span>
                <p style={{ marginTop: 6, color: "#a8a8be", fontSize: 13.5 }}>I&apos;m Ayush from Dehradun. I started NEXORA in 2025 because I was tired of ad-filled tools. I personally reply to every email. If you have an idea for a tool, I read it.</p>
                <p style={{ marginTop: 8, fontSize: 11, color: "#888" }}>Last updated: 1 Nov 2026 | 50+ tools live</p>
                <a href="/contact" style={{ display: "inline-block", marginTop: 10, background: "#fff", color: "#111118", padding: "7px 12px", borderRadius: 100, fontSize: 12.5, fontWeight: 700, textDecoration: "none" }}>Contact Me →</a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer style={{ borderTop: "1px solid #ececf3", padding: "28px 0", marginTop: 40, background: "#fff", color: "#7a7a90", fontSize: 12.5 }}>
        <div style={{ width: "min(1100px,calc(100% - 32px))", margin: "auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div><div style={{ fontWeight: 900, color: "#111118", fontSize: 15 }}>NEXORA</div><div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 8 }}><a href="/" style={{ textDecoration: "none", color: "inherit" }}>Home</a><a href="/about" style={{ textDecoration: "none", color: "inherit" }}>About</a><a href="/contact" style={{ textDecoration: "none", color: "inherit" }}>Contact</a><a href="/privacy" style={{ textDecoration: "none", color: "inherit" }}>Privacy</a><a href="/terms" style={{ textDecoration: "none", color: "inherit" }}>Terms</a><a href="/disclaimer" style={{ textDecoration: "none", color: "inherit" }}>Disclaimer</a></div></div>
          <div>© 2026 NEXORA – Built with precision in India</div>
        </div>
      </footer>
    </div>
  );
}
