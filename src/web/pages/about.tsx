import Nav from "../components/Nav";
import Footer from "../components/Footer";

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
  { category: "Tools & Software", items: ["LabVIEW (97%)", "NI Multisim", "PSPICE", "SolidWorks", "Git / GitHub", "Linux"] },
];

const experience = [
  { role: "Junior Electrical Engineer", org: "Climb Works Design", period: "Aug 2025 – Present", location: "Hendersonville, TN", logo: "/logo-climbworks.png", logoBg: "#fff", current: true, desc: "Integrated LiDAR, RFID, and motor controllers into unified embedded control system. Developed real-time monitoring dashboard for sensor DAQ. Designed and debugged power management circuits; assembled and soldered PCBs. Validated 5 hardware prototypes." },
  { role: "Embedded Systems Engineer (Part-Time)", org: "Hayward Pool Products", period: "Aug 2025 – Present", location: "Remote", logo: "/logo-hayward.png", logoBg: "#fff", current: true, desc: "Designing lab-grade embedded DAQ system with deterministic sampling and simultaneous multi-channel acquisition. Developing low-level firmware in C for precision ADCs, pressure sensors, and tachometer inputs. Implementing phase-accurate RMS and power calculations for real-time efficiency characterization." },
  { role: "Project Engineering Intern", org: "Pro Charging Systems", period: "May 2024 – Aug 2024", location: "LaVergne, TN", logo: "/logo-pcs.jpg", logoBg: "#fff", current: false, desc: "Built 10 hardware validation and charger test systems. Designed cables, enclosures, and 3D-printed mechanical components. Supported shaker table testing and electrical validation systems." },
  { role: "Electrical Engineering Intern", org: "Troy Salerno Electric Inc.", period: "May 2023 – Aug 2023", location: "Clarksville, TN", logo: "/logo-tselectric.png", logoBg: "#1a1a1a", current: false, desc: "Helped Tennesseans save money through green energy and solar electrical solutions." },
  { role: "Student Teaching Assistant", org: "TNU School of Engineering", period: "Aug 2023 – Jan 2024", location: "Nashville, TN", logo: "/logo-tnu.png", logoBg: "#fff", current: false, desc: "Taught Intro to Engineering Design, Physics I & II. Lab facilitation and student mentoring." },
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
            <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.95rem", color: "#A0A0A8" }}>Junior Electrical Engineer @ Climb Works Design · ECE Graduate · Nashville, TN</p>
          </div>
        </div>
      </section>

      <section style={{ padding: "4rem 0 5rem" }}>
        <div className="max-w-6xl mx-auto px-6">

          {/* Bio */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", marginBottom: "5rem", alignItems: "start" }}>
            <div>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1.0625rem", color: "#0D0D0F", lineHeight: 1.75, marginBottom: "1rem" }}>
                Hey, I'm <strong>Mofe</strong> — a freshly minted ECE graduate holding dual B.S. degrees in Electrical Engineering and Computer Engineering (GPA: 3.61) from Trevecca Nazarene University, Nashville, TN.
              </p>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1.0625rem", color: "#0D0D0F", lineHeight: 1.75, marginBottom: "1rem" }}>
                I'm currently working as a <strong>Junior Electrical Engineer at Climb Works Design</strong>, building embedded systems for high-performance zip line equipment, while also doing part-time firmware work at <strong>Hayward Pool Products</strong> on a lab-grade DAQ system.
              </p>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1.0625rem", color: "#0D0D0F", lineHeight: 1.75, marginBottom: "1rem" }}>
                My expertise spans embedded firmware in C, PCB design (KiCAD), signal processing, microcontroller architecture (PIC18F, Arduino), and digital logic design in Verilog. I co-founded <strong>Intellect Africa</strong> and served as an IEEE member and Residential Assistant at TNU.
              </p>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1rem", color: "#6B6B6B", lineHeight: 1.75 }}>
                He/Him · <a href="mailto:atioluwanimofe@gmail.com" style={{ color: "#F97316", textDecoration: "none" }}>atioluwanimofe@gmail.com</a>
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
              {[
                { label: "Education", value: "B.S. Electrical Engineering\nB.S. Computer Engineering · Minor: Mathematics\nTrevecca Nazarene University · GPA 3.61 · May 2026" },
                { label: "Current Role", value: "Junior Electrical Engineer — Climb Works Design\nEmbedded Systems Engineer (PT) — Hayward Pool Products" },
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
