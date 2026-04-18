import { useState } from "react";
import { Link } from "wouter";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import CircuitHero from "../components/CircuitHero";

/* ─── Data ──────────────────────────────────────────────────── */
const experience = [
  {
    org: "Climb Works Design",
    role: "Junior Electrical Engineer",
    period: "Aug 2025 – Present",
    location: "Hendersonville, TN",
    desc: "Integrated LiDAR, RFID, and motor controllers into a unified embedded control system. Developed real-time monitoring dashboard for sensor data acquisition. Designed and debugged power management circuits; assembled and soldered PCBs. Validated 5 hardware prototypes.",
    logo: "/logo-climbworks.png",
    logoBg: "#fff",
    current: true,
  },
  {
    org: "Hayward Pool Products",
    role: "Embedded Systems Engineer (Part-Time)",
    period: "Aug 2025 – Present",
    location: "Remote",
    desc: "Designing a lab-grade embedded DAQ system with deterministic sampling and multi-channel acquisition. Developing low-level firmware in C for precision ADCs, pressure sensors, and tachometer inputs. Implementing phase-accurate RMS calculations for real-time efficiency characterization.",
    logo: "/logo-hayward.png",
    logoBg: "#fff",
    current: true,
  },
  {
    org: "Pro Charging Systems",
    role: "Project Engineering Intern",
    period: "May 2024 – Aug 2024",
    location: "LaVergne, TN",
    desc: "Built 10 hardware validation and charger test systems. Designed cables, enclosures, and 3D-printed components. Supported shaker table testing and electrical validation systems.",
    logo: "/logo-pcs.jpg",
    logoBg: "#fff",
    current: false,
  },
  {
    org: "Troy Salerno Electric Inc.",
    role: "Electrical Engineering Intern",
    period: "May 2023 – Aug 2023",
    location: "Clarksville, TN",
    desc: "Helped Tennesseans save money through green energy and solar electrical solutions.",
    logo: "/logo-tselectric.png",
    logoBg: "#1a1a1a",
    current: false,
  },
  {
    org: "TNU School of Engineering",
    role: "Student Teaching Assistant",
    period: "Aug 2023 – Jan 2024",
    location: "Nashville, TN",
    desc: "Taught Intro to Engineering Design, Physics I & II. Lab facilitation and student mentoring.",
    logo: "/logo-tnu.png",
    logoBg: "#fff",
    current: false,
  },
];

const education = [
  {
    org: "Trevecca Nazarene University",
    degree: "B.S. Electrical Engineering & B.S. Computer Engineering, Minor in Mathematics",
    period: "Graduated May 2026 · GPA 3.61",
    location: "Nashville, TN",
    desc: "Relevant: Embedded Systems, Computer Architecture, Digital Logic Design, VLSI Design, Signals & Systems, Circuit Design",
    logo: "/logo-tnu.png",
    logoBg: "#fff",
  },
  {
    org: "Online Courses",
    degree: "Web Dev, Mechatronics, Kotlin, Python, C, Arduino",
    period: "Ongoing",
    location: "Online",
    desc: "Completed various Coursera, EdX, and Udemy courses to supplement engineering work.",
    logo: null,
    logoBg: "#F5F4F0",
  },
];

const designSkills = [
  { name: "HTML / CSS", pct: 95 },
  { name: "Canva", pct: 90 },
  { name: "KiCAD (PCB Design)", pct: 75 },
  { name: "SolidWorks", pct: 65 },
];
const devSkills = [
  { name: "C / Embedded Firmware", pct: 90 },
  { name: "Python", pct: 86 },
  { name: "C++", pct: 80 },
  { name: "Verilog", pct: 75 },
  { name: "LabVIEW", pct: 97 },
];

const extracurricular = [
  {
    title: "Residential Assistant",
    org: "Trevecca Nazarene University",
    period: "Fall 2023 – Spring 2025",
    rating: "4.79 / 5",
    desc: "Conducted bi-weekly dorm inspections resulting in a 70% reduction in contraband incidents and improved living standards.",
  },
  {
    title: "Non-Profit Co-Founder",
    org: "Intellect Africa",
    period: "2022 – Present",
    rating: "4.80 / 5",
    desc: "Co-founded a non-profit helping students across Africa access educational and vocational opportunities to reach their full potential.",
  },
  {
    title: "IEEE Member",
    org: "Institute of Electrical and Electronics Engineers",
    period: "2022 – Present",
    rating: "Active",
    desc: "Active IEEE member, participating in engineering community events and technical development.",
  },
];

const awards = [
  {
    title: "TNU Endowed Scholarship Recipient",
    period: "Aug 2022 – May 2026",
    rating: "4.8 / 5",
    desc: "Awarded in recognition of exceptional academic achievement and community service each academic year.",
  },
  {
    title: "Dean's List",
    period: "Feb 2023",
    rating: "GPA 3.61",
    desc: "Trevecca Nazarene University Dean's List recognition.",
  },
];

const projects = [
  {
    title: "Embedded Digital Voice Recorder",
    category: "Embedded Systems · Senior Design",
    tags: ["C", "PIC18F47Q84", "SPI", "ADC/DAC", "FSM"],
    href: "https://github.com/tioluwanimofe/Embedded-Voice-Recorder",
    featured: true,
    desc: "Designed real-time audio recording system using PIC18F47Q84 in C. Configured ADC (~8kHz sampling) and DAC for acquisition/playback. Implemented SPI-based microSD with multi-file support. Interrupt-driven firmware with Timer0 scheduling, UART debugging, and FSM control.",
  },
  {
    title: "32-Bit CPU in Verilog",
    category: "Digital Design",
    tags: ["Verilog", "HDL", "ALU"],
    href: "https://github.com/tioluwanimofe/cpu_verilog",
    featured: false,
    desc: "Custom 32-bit processor with datapath and control unit. Arithmetic, logic, and jump instructions. Validated with simulation testbenches.",
  },
  {
    title: "Set-Gi-Box",
    category: "Embedded · PCB Design",
    tags: ["RS232", "MOSFET", "KiCAD", "PCB"],
    href: "https://github.com/tioluwanimofe",
    featured: false,
    desc: "Dual-PCB embedded interface for scientific instrumentation. RS232 communication, MOSFET drivers, relay switching circuits.",
  },
  {
    title: "Arduino Wireless Robot",
    category: "Robotics · Hardware",
    tags: ["C++", "Arduino", "RF"],
    href: "https://github.com/tioluwanimofe/Robot",
    featured: false,
    desc: "Transmitter/receiver Arduino robot with custom RF protocol and real-time motor control.",
  },
  {
    title: "Shaker Table DAQ",
    category: "Instrumentation · Python",
    tags: ["Python", "LabVIEW", "DAQ"],
    href: "https://github.com/tioluwanimofe/shaker_table",
    featured: false,
    desc: "Python DAQ system for vibration testing with real-time signal processing and data logging.",
  },
  {
    title: "Virtual Assistant Bot",
    category: "Software · AI",
    tags: ["Python", "NLP"],
    href: "https://github.com/tioluwanimofe/Virtual-Assistant-Bot",
    featured: false,
    desc: "Conversational assistant with NLP for task automation and contextual responses.",
  },
];

/* ─── Sub-components ─────────────────────────────────────────── */
function SectionLabel({ text }: { text: string }) {
  return <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#F97316", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.4rem" }}>{text}</p>;
}
function SectionTitle({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem,4vw,2.5rem)", color: light ? "#F5F4F0" : "#0D0D0F", letterSpacing: "-0.02em" }}>{children}</h2>;
}

function OrgLogo({ src, bg, name }: { src: string | null; bg: string; name: string }) {
  if (!src) {
    return (
      <div style={{ width: "52px", height: "52px", borderRadius: "8px", background: "#E8E7E3", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: "1px solid #E2E1DC" }}>
        <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1rem", color: "#A0A0A8" }}>{name[0]}</span>
      </div>
    );
  }
  return (
    <div style={{ width: "52px", height: "52px", borderRadius: "8px", background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: "1px solid #E2E1DC", overflow: "hidden", padding: "4px" }}>
      <img src={src} alt={name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
    </div>
  );
}

function SkillBar({ name, pct }: { name: string; pct: number }) {
  return (
    <div style={{ marginBottom: "1.125rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
        <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", fontWeight: 500, color: "#0D0D0F" }}>{name}</span>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#F97316" }}>{pct}%</span>
      </div>
      <div style={{ background: "#E8E7E3", borderRadius: "2px", height: "6px", overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(90deg,#F97316,#FBBF24)", borderRadius: "2px" }} />
      </div>
    </div>
  );
}

type Tab = "extra" | "skills" | "awards";

function ResumeSection() {
  const [tab, setTab] = useState<Tab>("extra");
  const tabs: { id: Tab; label: string }[] = [
    { id: "extra", label: "ExtraCurricular" },
    { id: "skills", label: "Professional Skills" },
    { id: "awards", label: "Awards" },
  ];
  return (
    <section style={{ background: "#F5F4F0", padding: "5rem 0" }} id="resume">
      <div className="max-w-6xl mx-auto px-6">
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <SectionLabel text="Beyond engineering" />
          <SectionTitle>My Resume</SectionTitle>
        </div>
        <div style={{ display: "flex", borderBottom: "2px solid #E2E1DC", marginBottom: "2.5rem", gap: 0, overflowX: "auto" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 500, fontSize: "0.9rem", padding: "0.75rem 1.5rem", background: "none", border: "none", cursor: "pointer", color: tab === t.id ? "#0D0D0F" : "#A0A0A8", borderBottom: tab === t.id ? "2px solid #F97316" : "2px solid transparent", marginBottom: "-2px", whiteSpace: "nowrap", transition: "color 0.2s" }}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "extra" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "1.5rem" }}>
            {extracurricular.map((item, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #E2E1DC", borderLeft: "3px solid #F97316", borderRadius: "4px", padding: "1.75rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem", gap: "0.5rem" }}>
                  <div>
                    <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#0D0D0F" }}>{item.title}</h4>
                    <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.8rem", color: "#F97316", marginTop: "0.15rem" }}>{item.org}</p>
                    <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.68rem", color: "#A0A0A8", marginTop: "0.15rem" }}>{item.period}</p>
                  </div>
                  <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", background: "#F5F4F0", color: "#F97316", border: "1px solid #E2E1DC", padding: "2px 8px", borderRadius: "2px", whiteSpace: "nowrap" }}>{item.rating}</span>
                </div>
                <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#6B6B6B", lineHeight: 1.65, marginTop: "0.75rem" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "skills" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "2rem" }}>
            <div style={{ background: "#fff", border: "1px solid #E2E1DC", borderRadius: "4px", padding: "2rem" }}>
              <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", color: "#F97316", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.25rem" }}>Hardware & Design</p>
              <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#0D0D0F", marginBottom: "1.5rem" }}>Top Design Skills</h4>
              {designSkills.map(s => <SkillBar key={s.name} {...s} />)}
            </div>
            <div style={{ background: "#fff", border: "1px solid #E2E1DC", borderRadius: "4px", padding: "2rem" }}>
              <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", color: "#F97316", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.25rem" }}>Firmware & Software</p>
              <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#0D0D0F", marginBottom: "1.5rem" }}>Top Dev Skills</h4>
              {devSkills.map(s => <SkillBar key={s.name} {...s} />)}
            </div>
          </div>
        )}

        {tab === "awards" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", maxWidth: "700px" }}>
            {awards.map((a, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #E2E1DC", borderLeft: "3px solid #F97316", borderRadius: "4px", padding: "1.75rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem" }}>
                  <div>
                    <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#0D0D0F" }}>{a.title}</h4>
                    <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#A0A0A8", marginTop: "0.25rem" }}>{a.period}</p>
                  </div>
                  <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", background: "#F5F4F0", color: "#F97316", border: "1px solid #E2E1DC", padding: "2px 8px", borderRadius: "2px" }}>{a.rating}</span>
                </div>
                {a.desc && <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#6B6B6B", lineHeight: 1.65, marginTop: "0.75rem" }}>{a.desc}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── Page ───────────────────────────────────────────────────── */
export default function Home() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#F5F4F0" }}>
      <Nav />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section id="home" style={{ background: "#0D0D0F", position: "relative", overflow: "hidden", padding: "4rem 0 5rem" }}>
        <CircuitHero />
        <div className="max-w-6xl mx-auto px-6 relative" style={{ zIndex: 2 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>

            {/* Left — info card */}
            <div className="animate-fade-up">
              <div style={{ background: "rgba(26,26,30,0.88)", border: "1px solid #2A2A2E", borderRadius: "8px", padding: "2rem", backdropFilter: "blur(10px)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
                  <img src="/avatar.png" alt="Tioluwanimofe" style={{ width: "60px", height: "60px", borderRadius: "50%", objectFit: "cover", objectPosition: "top center", border: "2px solid #F97316", flexShrink: 0 }} />
                  <div>
                    <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.3rem", color: "#F5F4F0", letterSpacing: "-0.02em", lineHeight: 1.15 }}>
                      Hi, I'm <span style={{ color: "#F97316" }}>Tioluwanimofe</span>
                    </h1>
                    <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.78rem", color: "#A0A0A8", marginTop: "0.2rem" }}>
                      ECE Graduate · B.S. Electrical & Computer Engineering
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "1.5rem", paddingTop: "1rem", borderTop: "1px solid #2A2A2E" }}>
                  {[
                    { icon: "⚡", text: "Junior Electrical Engineer @ Climb Works Design" },
                    { icon: "🔬", text: "Embedded Systems Engineer @ Hayward Pool Products" },
                    { icon: "✉", text: "atioluwanimofe@gmail.com" },
                    { icon: "📍", text: "Nashville, TN" },
                  ].map(({ icon, text }) => (
                    <div key={text} style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                      <span style={{ fontSize: "0.875rem", width: "18px", textAlign: "center", flexShrink: 0 }}>{icon}</span>
                      <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.82rem", color: "#A0A0A8", lineHeight: 1.4 }}>{text}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <a href="https://trevecca-my.sharepoint.com/:w:/g/personal/toadesanya_trevecca_edu/EdqgcF4nYllOsEf2sRReinkBMCbNtT6zw4XXsxyMax9cTg?e=fveRsX"
                    target="_blank" rel="noreferrer"
                    style={{ flex: 1, background: "#F97316", color: "#fff", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.78rem", padding: "0.625rem 1rem", borderRadius: "4px", textDecoration: "none", textAlign: "center", letterSpacing: "0.04em", whiteSpace: "nowrap", display: "block" }}>
                    DOWNLOAD RESUME
                  </a>
                  <Link href="/contact">
                    <span style={{ flex: 1, background: "transparent", color: "#F5F4F0", fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: "0.78rem", padding: "0.625rem 1rem", border: "1px solid #3A3A40", borderRadius: "4px", textAlign: "center", cursor: "pointer", display: "block", whiteSpace: "nowrap" }}>
                      CONTACT ME
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right — avatar */}
            <div className="animate-fade-up delay-200" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", inset: "-6px", borderRadius: "50%", background: "conic-gradient(from 0deg, #F97316, #FBBF24, #F97316)", opacity: 0.4, filter: "blur(8px)" }} />
                <img src="/avatar.png" alt="Tioluwanimofe Adesanya"
                  style={{ width: "clamp(220px,28vw,340px)", height: "clamp(220px,28vw,340px)", borderRadius: "50%", objectFit: "cover", objectPosition: "top center", border: "3px solid #F97316", position: "relative", display: "block" }} />
                <div style={{ position: "absolute", bottom: "12px", right: "12px", background: "#F97316", color: "#fff", fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "0.68rem", padding: "4px 10px", borderRadius: "3px", letterSpacing: "0.06em" }}>
                  ECE GRAD ✓
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Research Strip ───────────────────────────── */}
      <section style={{ background: "#F97316", padding: "0.875rem 0" }}>
        <div className="max-w-6xl mx-auto px-6 flex items-center gap-4 flex-wrap">
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#7C3B00", letterSpacing: "0.1em", textTransform: "uppercase", whiteSpace: "nowrap" }}>Featured Research</span>
          <span style={{ width: "1px", height: "16px", background: "#7C3B00", opacity: 0.4 }} className="hidden sm:block" />
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.875rem", color: "#fff" }}>
            Embedded Digital Voice Recorder — Presented @ TNU Undergraduate Research Symposium, Spring 2026
          </span>
          <a href="https://github.com/tioluwanimofe/Embedded-Voice-Recorder" target="_blank" rel="noreferrer"
            style={{ marginLeft: "auto", fontFamily: "DM Sans, sans-serif", fontSize: "0.8rem", color: "#7C3B00", textDecoration: "none", whiteSpace: "nowrap" }}>
            View Repo →
          </a>
        </div>
      </section>

      {/* ── Experience ────────────────────────────────────────── */}
      <section id="experiences" style={{ padding: "5rem 0", background: "#fff" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <SectionLabel text="3+ years of engineering experience" />
            <SectionTitle>My Experience</SectionTitle>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#E2E1DC", border: "1px solid #E2E1DC", borderRadius: "6px", overflow: "hidden" }}>
            {experience.map((exp, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "start", gap: "1.5rem", background: "#fff", padding: "1.75rem 2rem", transition: "background 0.15s" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#FAFAF8"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "#fff"}>
                <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                  <OrgLogo src={exp.logo} bg={exp.logoBg} name={exp.org} />
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", flexWrap: "wrap", marginBottom: "0.1rem" }}>
                      <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.68rem", color: "#A0A0A8" }}>{exp.period}</p>
                      {exp.current && <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.6rem", background: "#F97316", color: "#fff", padding: "1px 7px", borderRadius: "2px", letterSpacing: "0.05em" }}>CURRENT</span>}
                    </div>
                    <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#0D0D0F", marginBottom: "0.1rem" }}>{exp.org}</h4>
                    <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.85rem", color: "#F97316", fontWeight: 500, marginBottom: "0.4rem" }}>{exp.role}</p>
                    <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.85rem", color: "#6B6B6B", lineHeight: 1.65 }}>{exp.desc}</p>
                  </div>
                </div>
                <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.78rem", color: "#6B6B6B", background: "#F5F4F0", border: "1px solid #E2E1DC", padding: "4px 12px", borderRadius: "3px", whiteSpace: "nowrap", marginTop: "2px" }}>
                  {exp.location}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Education ─────────────────────────────────────────── */}
      <section id="educations" style={{ padding: "5rem 0", background: "#F5F4F0" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <SectionLabel text="Dual B.S. Degrees" />
            <SectionTitle>Education</SectionTitle>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", maxWidth: "800px", margin: "0 auto" }}>
            {education.map((edu, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #E2E1DC", borderLeft: "4px solid #F97316", borderRadius: "4px", padding: "1.75rem 2rem", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: "1.25rem", alignItems: "center" }}>
                <OrgLogo src={edu.logo} bg={edu.logoBg} name={edu.org} />
                <div>
                  <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#A0A0A8", marginBottom: "0.2rem" }}>{edu.period}</p>
                  <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#0D0D0F", marginBottom: "0.2rem" }}>{edu.org}</h4>
                  <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#F97316", fontWeight: 500, marginBottom: "0.35rem" }}>{edu.degree}</p>
                  <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.82rem", color: "#6B6B6B", lineHeight: 1.6 }}>{edu.desc}</p>
                </div>
                <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.78rem", color: "#6B6B6B", background: "#F5F4F0", border: "1px solid #E2E1DC", padding: "4px 12px", borderRadius: "3px", whiteSpace: "nowrap", alignSelf: "flex-start" }}>
                  {edu.location}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Resume / Tabs ──────────────────────────────────────── */}
      <ResumeSection />

      {/* ── Projects ──────────────────────────────────────────── */}
      <section id="portfolio" style={{ padding: "5rem 0", background: "#0D0D0F" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <SectionLabel text="Visit and give feedback" />
            <SectionTitle light>My Projects</SectionTitle>
          </div>

          {projects.filter(p => p.featured).map(p => (
            <a key={p.title} href={p.href} target="_blank" rel="noreferrer" style={{ display: "block", textDecoration: "none", marginBottom: "1.5rem" }}>
              <div style={{ background: "#1A1A1E", border: "1px solid #2A2A2E", borderLeft: "4px solid #F97316", borderRadius: "6px", padding: "2rem 2.5rem", transition: "transform 0.2s" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = "translateY(0)"}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
                  <div>
                    <div style={{ display: "flex", gap: "0.625rem", alignItems: "center", marginBottom: "0.5rem" }}>
                      <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", color: "#F97316", letterSpacing: "0.08em", textTransform: "uppercase" }}>{p.category}</span>
                      <span style={{ background: "#F97316", color: "#fff", fontFamily: "JetBrains Mono, monospace", fontSize: "0.6rem", padding: "1px 7px", borderRadius: "2px" }}>SENIOR DESIGN</span>
                    </div>
                    <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.4rem", color: "#F5F4F0", marginBottom: "0.625rem" }}>{p.title}</h3>
                    <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.9rem", color: "#A0A0A8", lineHeight: 1.65, maxWidth: "600px" }}>{p.desc}</p>
                  </div>
                  <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.75rem", color: "#2A2A2E" }}>↗</span>
                </div>
                <div style={{ display: "flex", gap: "0.5rem", marginTop: "1.25rem", flexWrap: "wrap" }}>
                  {p.tags.map(tag => <span key={tag} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", color: "#A0A0A8", background: "#0D0D0F", border: "1px solid #2A2A2E", padding: "2px 9px", borderRadius: "2px" }}>{tag}</span>)}
                </div>
              </div>
            </a>
          ))}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: "1.125rem" }}>
            {projects.filter(p => !p.featured).map(p => (
              <a key={p.title} href={p.href} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <div style={{ background: "#1A1A1E", border: "1px solid #2A2A2E", borderRadius: "4px", padding: "1.5rem", height: "100%", display: "flex", flexDirection: "column", transition: "border-color 0.2s, transform 0.2s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#F97316"; el.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#2A2A2E"; el.style.transform = "translateY(0)"; }}>
                  <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.62rem", color: "#F97316", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.5rem" }}>{p.category}</span>
                  <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.975rem", color: "#F5F4F0", marginBottom: "0.5rem" }}>{p.title}</h3>
                  <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.825rem", color: "#A0A0A8", lineHeight: 1.6, flex: 1 }}>{p.desc}</p>
                  <div style={{ display: "flex", gap: "0.35rem", marginTop: "1rem", flexWrap: "wrap" }}>
                    {p.tags.map(tag => <span key={tag} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.62rem", color: "#6B6B6B", background: "#0D0D0F", border: "1px solid #2A2A2E", padding: "2px 7px", borderRadius: "2px" }}>{tag}</span>)}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/projects">
              <span style={{ display: "inline-block", background: "#F97316", color: "#fff", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.875rem", padding: "0.75rem 2rem", borderRadius: "4px", cursor: "pointer", textDecoration: "none" }}>View All Projects →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Blog Preview ───────────────────────────────────────── */}
      <section id="blog" style={{ padding: "5rem 0", background: "#F5F4F0" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2.5rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <SectionLabel text="Notes" />
              <SectionTitle>Blog</SectionTitle>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.9rem", color: "#6B6B6B", marginTop: "0.375rem" }}>Writeups on builds, interesting homework, and things I'm learning.</p>
            </div>
            <Link href="/blog">
              <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#F97316", cursor: "pointer", fontWeight: 500 }}>All posts →</span>
            </Link>
          </div>
          <div style={{ background: "#fff", border: "1px solid #E2E1DC", borderRadius: "6px", padding: "3rem", textAlign: "center" }}>
            <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#0D0D0F", marginBottom: "0.5rem" }}>No posts yet</p>
            <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.9rem", color: "#6B6B6B" }}>Sign in as admin to publish your first entry.</p>
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section style={{ padding: "5rem 0", background: "#0D0D0F" }}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#F97316", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Let's talk</p>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem,4vw,2.75rem)", color: "#F5F4F0", letterSpacing: "-0.02em", marginBottom: "1rem" }}>
            Open to collaborate & brainstorm
          </h2>
          <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1rem", color: "#A0A0A8", marginBottom: "2rem" }}>
            Ask me about engineering abroad, embedded systems, or robotics.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/contact">
              <span style={{ display: "inline-block", background: "#F97316", color: "#fff", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.875rem", padding: "0.875rem 2rem", borderRadius: "4px", textDecoration: "none", cursor: "pointer" }}>Contact Me</span>
            </Link>
            <a href="https://github.com/tioluwanimofe" target="_blank" rel="noreferrer"
              style={{ display: "inline-block", background: "transparent", color: "#F5F4F0", fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: "0.875rem", padding: "0.875rem 2rem", border: "1px solid #2A2A2E", borderRadius: "4px", textDecoration: "none" }}>
              GitHub Profile
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
