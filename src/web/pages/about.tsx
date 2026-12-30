import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { experience } from "../data/experience";

function OrgLogo({ src, bg, name }: { src: string | null; bg: string; name: string }) {
  if (!src) {
    return (
      <div style={{ width: "48px", height: "48px", borderRadius: "8px", background: "#E8E7E3", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: "1px solid #E2E1DC" }}>
        <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1rem", color: "#A0A0A8" }}>{name[0]}</span>
      </div>
    );
  }
  return (
    <div style={{ width: "48px", height: "48px", borderRadius: "8px", background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: "1px solid #E2E1DC", overflow: "hidden", padding: "4px" }}>
      <img src={src} alt={name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
    </div>
  );
}

const skills = [
  { category: "Programming", items: ["C", "C++", "Verilog", "Python", "HTML / CSS", "JavaScript"] },
  { category: "Embedded Systems", items: ["PIC18F47Q84", "Arduino GIGA R1", "MPLAB X IDE", "SPI / UART / RS232", "ADC / DAC", "Timer Interrupts"] },
  { category: "Hardware & Design", items: ["PCB Design (KiCAD)", "Schematic Capture", "Analog Front-End", "Sensor Integration", "Soldering & Debug", "Circuit Analysis"] },
  { category: "Tools & Software", items: ["LabVIEW", "NI Multisim", "PSPICE", "SolidWorks", "Git / GitHub", "Linux"] },
];

export default function About() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#F5F4F0" }}>
      <Nav />

      {/* Header */}
      <section style={{ background: "#0D0D0F", padding: "4rem 0 3.5rem" }}>
        <div className="max-w-6xl mx-auto px-6" style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "2.5rem", alignItems: "center" }}>
          <img src="/avatar.png" alt="Tioluwanimofe" style={{ width: "96px", height: "96px", borderRadius: "50%", objectFit: "cover", objectPosition: "top center", border: "3px solid #F97316" }} />
          <div>
            <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#F97316", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>About</p>
            <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem,4vw,3rem)", color: "#F5F4F0", letterSpacing: "-0.02em", marginBottom: "0.375rem" }}>Tioluwanimofe Adesanya</h1>
            <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.95rem", color: "#A0A0A8" }}>Electrical & Computer Engineer · Applied AI · Nashville, TN</p>
          </div>
        </div>
      </section>

      <section style={{ padding: "4rem 0 5rem" }}>
        <div className="max-w-6xl mx-auto px-6">

          {/* Bio */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "clamp(2rem,5vw,4rem)", marginBottom: "5rem", alignItems: "start" }}>
            <div>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1.0625rem", color: "#0D0D0F", lineHeight: 1.75, marginBottom: "1rem" }}>
                Hey, I'm <strong>Tio</strong>. I'm an electrical and computer engineer studying applied AI at Lipscomb University in Nashville. I want to use what I've been given to serve what matters. For me, that means people.
              </p>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1.0625rem", color: "#0D0D0F", lineHeight: 1.75, marginBottom: "1rem" }}>
                I work part-time as a <strong>student programmer in Lipscomb's Cybersecurity Department</strong>. Before that I interned at Hayward Pool Products, Climb Works Design and Pro Charging Systems.
              </p>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1.0625rem", color: "#0D0D0F", lineHeight: 1.75, marginBottom: "1rem" }}>
                I've built circuit boards, test systems and small robots, and these days I also build apps for problems my friends and I actually have. I co-founded <strong>Intellect Africa</strong> and served as an IEEE member and Residential Assistant at Trevecca.
              </p>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1rem", color: "#6B6B6B", lineHeight: 1.75 }}>
                He/Him · <a href="mailto:atioluwanimofe@gmail.com" style={{ color: "#F97316", textDecoration: "none" }}>atioluwanimofe@gmail.com</a>
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
              {[
                { label: "Education", value: "M.S. Applied AI · Lipscomb University · GPA 4.0 · Expected May 2028\nB.S. Electrical Engineering, B.S. Computer Engineering · Minor: Mathematics\nTrevecca Nazarene University · Cum Laude · GPA 3.63 · May 2026" },
                { label: "Current Role", value: "Student Programmer & Outreach Assistant\nCybersecurity Department, Lipscomb University" },
                { label: "Awards", value: "TNU Endowed Scholarship (2022–2026)\nDean's List · IEEE Member" },
                { label: "Connect", value: "GitHub · LinkedIn · Twitter @Mofe_Sanya\nInstagram @just_t.i.o" },
              ].map(({ label, value }) => (
                <div key={label} style={{ borderLeft: "2px solid #F97316", paddingLeft: "1.25rem" }}>
                  <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.68rem", color: "#6B6B6B", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.25rem" }}>{label}</p>
                  <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#0D0D0F", lineHeight: 1.6, whiteSpace: "pre-line" }}>{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div style={{ marginBottom: "5rem" }}>
            <div style={{ borderTop: "1px solid #E2E1DC", paddingTop: "3rem", marginBottom: "2rem" }}>
              <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#F97316", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Skills</p>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2rem", color: "#0D0D0F", letterSpacing: "-0.02em" }}>Technical Stack</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: "1.25rem" }}>
              {skills.map(({ category, items }) => (
                <div key={category} style={{ background: "#fff", border: "1px solid #E2E1DC", borderRadius: "4px", padding: "1.5rem" }}>
                  <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#F97316", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>{category}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {items.map(item => (
                      <span key={item} style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.8rem", color: "#0D0D0F", background: "#F5F4F0", border: "1px solid #E2E1DC", padding: "3px 10px", borderRadius: "3px" }}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience with logos */}
          <div>
            <div style={{ borderTop: "1px solid #E2E1DC", paddingTop: "3rem", marginBottom: "2rem" }}>
              <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#F97316", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Experience</p>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2rem", color: "#0D0D0F", letterSpacing: "-0.02em" }}>Work History</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {experience.map((exp, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "1.5rem", padding: "2rem 0", borderBottom: i < experience.length - 1 ? "1px solid #E2E1DC" : "none", alignItems: "start" }}>
                  <OrgLogo src={exp.logo} bg={exp.logoBg} name={exp.org} />
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "0.125rem", flexWrap: "wrap" }}>
                      <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#A0A0A8" }}>{exp.period}</p>
                      {exp.current && <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.6rem", background: "#F97316", color: "#fff", padding: "1px 7px", borderRadius: "2px" }}>CURRENT</span>}
                      <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.68rem", color: "#6B6B6B" }}>{exp.location}</span>
                    </div>
                    <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#0D0D0F", marginBottom: "0.1rem" }}>{exp.org}</p>
                    <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#F97316", fontWeight: 500, marginBottom: "0.4rem" }}>{exp.role}</p>
                    <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#6B6B6B", lineHeight: 1.65 }}>{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
      <Footer />
    </div>
  );
}
