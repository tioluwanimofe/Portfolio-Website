export default function Footer() {
  return (
    <footer style={{ background: "#0D0D0F", borderTop: "1px solid #2A2A2E", marginTop: "auto" }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "2rem" }} >
          {/* Identity */}
          <div>
            <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.25rem", color: "#F5F4F0", letterSpacing: "-0.02em", marginBottom: "0.5rem" }}>
              Tio<span style={{ color: "#F97316" }}>.</span>
            </p>
            <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#6B6B6B", lineHeight: 1.6 }}>
              Electrical & Computer Engineer<br />
              M.S. Applied AI, Lipscomb University
            </p>
          </div>

          {/* Links */}
          <div>
            <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.75rem", color: "#A0A0A8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.875rem" }}>Navigate</p>
            {[["Home", "/"], ["Projects", "/projects"], ["Blog", "/blog"], ["About", "/about"], ["Contact", "/contact"]].map(([label, href]) => (
              <a key={href} href={href} style={{ display: "block", fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#6B6B6B", textDecoration: "none", marginBottom: "0.4rem" }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = "#F97316"}
                onMouseLeave={e => (e.target as HTMLElement).style.color = "#6B6B6B"}>{label}</a>
            ))}
          </div>

          {/* Connect */}
          <div>
            <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.75rem", color: "#A0A0A8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.875rem" }}>Connect</p>
            {[
              ["GitHub", "https://github.com/tioluwanimofe"],
              ["LinkedIn", "https://www.linkedin.com/in/tioluwanimofe-adesanya/"],
              ["Twitter / X", "https://twitter.com/Mofe_Sanya"],
              ["Email", "mailto:atioluwanimofe@gmail.com"],
            ].map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" style={{ display: "block", fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#6B6B6B", textDecoration: "none", marginBottom: "0.4rem" }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = "#F97316"}
                onMouseLeave={e => (e.target as HTMLElement).style.color = "#6B6B6B"}>{label}</a>
            ))}
          </div>
        </div>

        {/* L.O.W. brand mark, the same one as in Tio's other projects */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginTop: "2rem" }}>
          <img src="/low-128.png" alt="" width={36} height={36} />
          <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#A0A0A8" }}>
            A <b style={{ color: "#F5F4F0" }}>L.O.W.</b> project · Light of the World
          </span>
        </div>

        <div style={{ borderTop: "1px solid #2A2A2E", marginTop: "2rem", paddingTop: "1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#8A8A92" }}>
            © {new Date().getFullYear()} Tio Adesanya
          </p>
          <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#8A8A92" }}>
            Nashville, TN
          </p>
        </div>
      </div>
    </footer>
  );
}
