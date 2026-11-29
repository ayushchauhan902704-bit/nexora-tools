export const metadata = {
  title: "Contact NEXORA - Free Online Tools",
  description: "Contact NEXORA for feedback, bug report or new tool idea. We reply within 24 hours.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function Page() {
  const input: any = { width: "100%", padding: 13, border: "1px solid #dedee8", borderRadius: 12, fontSize: 15, outline: "none", boxSizing: "border-box", background: "#fff", color: "#171725" };
  const label: any = { fontWeight: 600, fontSize: 14, display: "block", margin: "14px 0 6px" };

  return (
    <div style={{ fontFamily: "-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Arial,sans-serif", background: "#f7f8fc", color: "#171725", lineHeight: 1.6, minHeight: "100vh" }}>
      <header style={{ position: "sticky", top: 0, background: "rgba(255,255,255,.92)", backdropFilter: "blur(14px)", borderBottom: "1px solid #e8e8ef", zIndex: 10 }}>
        <div style={{ width: "min(900px,calc(100% - 32px))", margin: "auto", height: 70, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="/" style={{ fontSize: 25, fontWeight: 900, letterSpacing: -1, textDecoration: "none", color: "#171725" }}>NEX<span style={{ color: "#6c5ce7" }}>ORA</span></a>
          <nav style={{ display: "flex", gap: 22, fontSize: 14, fontWeight: 600, color: "#555566" }}><a href="/" style={{ textDecoration: "none", color: "inherit" }}>Home</a><a href="/about" style={{ textDecoration: "none", color: "inherit" }}>About</a><a href="/contact" style={{ textDecoration: "none", color: "inherit" }}>Contact</a></nav>
        </div>
      </header>

      <main>
        <div style={{ textAlign: "center", padding: "50px 0 20px", width: "min(900px,calc(100% - 32px))", margin: "auto" }}>
          <h1 style={{ fontSize: 38 }}>Contact <span style={{ color: "#6c5ce7" }}>NEXORA</span></h1>
          <p style={{ color: "#676778", marginTop: 6 }}>We reply within 24 hours – feedback, bug, new tool idea?</p>
        </div>

        <div style={{ width: "min(900px,calc(100% - 32px))", margin: "auto" }}>
          <div style={{ background: "#fff", border: "1px solid #e8e8ef", borderRadius: 18, padding: 28, margin: "18px 0" }}>
            <h2 style={{ marginBottom: 8 }}>Send Message</h2>
            <form action="mailto:ayushchauhan902704@gmail.com" method="post" encType="text/plain">
              <label style={label}>Name</label><input style={input} name="Name" required placeholder="Your Name" />
              <label style={label}>Email</label><input style={input} name="Email" type="email" required placeholder="you@gmail.com" />
              <label style={label}>Message</label><textarea style={{ ...input, minHeight: 110 }} name="Message" rows={5} required placeholder="Hi, please add SIP Calculator..." />
              <button type="submit" style={{ background: "#6c5ce7", color: "#fff", border: 0, padding: 14, borderRadius: 12, fontWeight: 700, width: "100%", marginTop: 14, cursor: "pointer" }}>Send Email →</button>
            </form>
            <p style={{ fontSize: 12, color: "#888", textAlign: "center", marginTop: 8 }}>Clicking send will open your Email app</p>
          </div>

          <div style={{ background: "#fff", border: "1px solid #e8e8ef", borderRadius: 18, padding: 28, margin: "18px 0" }}>
            <b>Before contacting:</b>
            <p style={{ fontSize: 14, color: "#44445a", marginTop: 6 }}>Please mention the tool name – for example “There is a bug in Loan EMI” – so it can be fixed quickly.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
