import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const subject = encodeURIComponent(data.get("subject") as string || `Let's Chat, Tioluwanimofe!`);
    const body = encodeURIComponent(
      `Hello Tioluwanimofe,\n\nI enjoyed visiting your website. My name is ${name}.\n\n${data.get("message")}`
    );
    window.open(`mailto:adesanyatioluwanimofe@gmail.com?cc=atioluwanimofe@gmail.com&subject=${subject}&body=${body}`);
    setSent(true);
  };

  const socials = [
    { label: "Email", value: "adesanyatioluwanimofe@gmail.com", href: "mailto:adesanyatioluwanimofe@gmail.com" },
    { label: "GitHub", value: "github.com/tioluwanimofe", href: "https://github.com/tioluwanimofe" },
    { label: "LinkedIn", value: "tioluwanimofe-adesanya", href: "https://www.linkedin.com/in/tioluwanimofe-adesanya/" },
    { label: "Twitter / X", value: "@Mofe_Sanya", href: "https://twitter.com/Mofe_Sanya" },
    { label: "Instagram", value: "@just_t.i.o", href: "https://www.instagram.com/just_t.i.o/" },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#F5F4F0" }}>
      <Nav />

      {/* Header */}
      <section style={{ background: "#0D0D0F", padding: "4rem 0 3.5rem" }}>
        <div className="max-w-6xl mx-auto px-6">
          <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#F97316", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Contact</p>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(2rem,5vw,3.5rem)", color: "#F5F4F0", letterSpacing: "-0.02em", marginBottom: "0.5rem" }}>Get in Touch</h1>
          <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.95rem", color: "#A0A0A8" }}>
            Open to brainstorming, collaborations, internships, and conversations about engineering or working abroad.
          </p>
        </div>
      </section>

      <section style={{ padding: "5rem 0", flex: 1 }}>
        <div className="max-w-6xl mx-auto px-6" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "clamp(2rem,6vw,5rem)", alignItems: "start" }}>

          {/* Left */}
          <div>
            <div style={{ background: "#0D0D0F", border: "1px solid #2A2A2E", borderRadius: "6px", padding: "2rem", marginBottom: "2rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
                <img src="/avatar.png" alt="Tio" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", objectPosition: "top center", border: "2px solid #F97316" }} />
                <div>
                  <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#F5F4F0" }}>Tioluwanimofe Adesanya</p>
                  <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#A0A0A8" }}>ECE · Nashville, TN</p>
                </div>
              </div>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.9rem", color: "#A0A0A8", lineHeight: 1.65 }}>
                Don't be a stranger. Ask me about engineering abroad, Python projects, robotics, or anything else.
              </p>
            </div>

            {socials.map(({ label, value, href }) => (
              <div key={label} style={{ display: "flex", gap: "1.25rem", marginBottom: "1.25rem", alignItems: "flex-start" }}>
                <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", color: "#F97316", letterSpacing: "0.08em", textTransform: "uppercase", minWidth: "80px", paddingTop: "2px" }}>{label}</span>
                <a href={href} target="_blank" rel="noreferrer"
                  style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.9375rem", color: "#0D0D0F", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={e => (e.target as HTMLElement).style.color = "#F97316"}
                  onMouseLeave={e => (e.target as HTMLElement).style.color = "#0D0D0F"}>{value}</a>
              </div>
            ))}
          </div>

          {/* Right: form */}
          <div style={{ background: "#fff", border: "1px solid #E2E1DC", borderRadius: "4px", padding: "2.5rem" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "2.5rem 0" }}>
                <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#F97316", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
                  <span style={{ fontSize: "1.25rem" }}>✓</span>
                </div>
                <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.2rem", color: "#0D0D0F", marginBottom: "0.5rem" }}>Email client opened!</p>
                <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#6B6B6B", marginBottom: "1.5rem" }}>Your message is pre-filled. Just hit send.</p>
                <button onClick={() => setSent(false)} style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#F97316", background: "none", border: "1px solid #F97316", padding: "0.5rem 1.25rem", borderRadius: "4px", cursor: "pointer" }}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#0D0D0F", marginBottom: "0.25rem" }}>Send a Message</h3>
                {[
                  { name: "name", label: "Your Name", type: "text", placeholder: "What should I call you?", required: true },
                  { name: "subject", label: "Subject", type: "text", placeholder: "What's this about?", required: false },
                ].map(f => (
                  <div key={f.name}>
                    <label style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", color: "#6B6B6B", letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "0.35rem" }}>{f.label}</label>
                    <input name={f.name} type={f.type} required={f.required} placeholder={f.placeholder}
                      style={{ width: "100%", fontFamily: "DM Sans, sans-serif", fontSize: "0.9375rem", color: "#0D0D0F", background: "#F5F4F0", border: "1px solid #E2E1DC", borderRadius: "4px", padding: "0.625rem 0.875rem", outline: "none", transition: "border-color 0.15s" }}
                      onFocus={e => (e.target as HTMLElement).style.borderColor = "#F97316"}
                      onBlur={e => (e.target as HTMLElement).style.borderColor = "#E2E1DC"} />
                  </div>
                ))}
                <div>
                  <label style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", color: "#6B6B6B", letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "0.35rem" }}>Message</label>
                  <textarea name="message" required rows={5} placeholder="Say whatever."
                    style={{ width: "100%", fontFamily: "DM Sans, sans-serif", fontSize: "0.9375rem", color: "#0D0D0F", background: "#F5F4F0", border: "1px solid #E2E1DC", borderRadius: "4px", padding: "0.625rem 0.875rem", outline: "none", resize: "vertical", transition: "border-color 0.15s" }}
                    onFocus={e => (e.target as HTMLElement).style.borderColor = "#F97316"}
                    onBlur={e => (e.target as HTMLElement).style.borderColor = "#E2E1DC"} />
                </div>
                <button type="submit"
                  style={{ background: "#0D0D0F", color: "#F5F4F0", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.9rem", padding: "0.75rem", border: "none", borderRadius: "4px", cursor: "pointer", transition: "background 0.2s" }}
                  onMouseEnter={e => (e.target as HTMLElement).style.background = "#F97316"}
                  onMouseLeave={e => (e.target as HTMLElement).style.background = "#0D0D0F"}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
