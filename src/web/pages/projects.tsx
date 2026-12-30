import Nav from "../components/Nav";
import Footer from "../components/Footer";

const projects = [
  {
    id: "campus-radar",
    title: "Nashville Campus Radar",
    category: "Live App",
    year: "2026",
    tags: ["React", "TypeScript", "Netlify"],
    href: "https://nashville-campus-radar.netlify.app",
    featured: false,
    desc: "After I graduated and moved out, I had a hard time finding free or affordable food. Campus Radar checks campus calendars and shows students where there's food.",
  },
  {
    id: "food-for-budget",
    title: "Food for Budget",
    category: "Live App",
    year: "2026",
    tags: ["React", "Optimization"],
    href: "https://food-for-budget.vercel.app/",
    featured: false,
    desc: "When I came to America from Nigeria, I was always doing the math on what I could afford. Type in your budget and it finds the best fast-food meal for your goal.",
  },
  {
    id: "brightest-planner",
    title: "Brightest Planner",
    category: "Live App",
    year: "2026",
    tags: ["JavaScript", "Supabase"],
    href: "https://brightestplanner.netlify.app",
    featured: false,
    desc: "A friend asked me for one place to keep her classes and her plans. It grew to hold notes, a schedule and a diary, and she and other friends have accounts on it today.",
  },
  {
    id: "voice-recorder",
    title: "Embedded Digital Voice Recorder",
    category: "Embedded Systems · Senior Design",
    year: "2026",
    desc: "A standalone voice recorder on a microcontroller that captures, stores and plays back sound. Presented at the TNU Undergraduate Research Symposium, Spring 2026.",
    tags: ["C/C++", "Audio", "Microcontroller"],
    featured: true,
    href: "https://github.com/tioluwanimofe/Embedded-Voice-Recorder",
    advisors: "Dr. Mark Nardin & Dr. Alfred Cawthorne",
  },
  {
    id: "cpu-verilog",
    title: "32-Bit CPU in Verilog",
    category: "Digital Design · HDL",
    year: "2024",
    desc: "Designed custom 32-bit processor with arithmetic, logic, and jump instructions. Implemented datapath and control unit modules in Verilog. Validated using simulation testbenches.",
    tags: ["Verilog", "HDL", "ALU", "Datapath", "CPU Architecture"],
    featured: false,
    href: "https://github.com/tioluwanimofe/cpu_verilog",
  },
  {
    id: "set-gi-box",
    title: "Set-Gi-Box",
    category: "Embedded · PCB Design",
    year: "2025",
    desc: "Dual-PCB embedded interface system for scientific instrumentation testing. Implemented RS232 communication, MOSFET drivers, and relay switching circuits.",
    tags: ["RS232", "MOSFET", "KiCAD", "PCB", "Relays", "Embedded"],
    featured: false,
    href: "https://github.com/tioluwanimofe/neocera-test-junior-project-2024_2025",
  },
  {
    id: "robot",
    title: "Arduino Wireless Robot",
    category: "Robotics · Hardware",
    year: "2023",
    desc: "Two-module transmitter/receiver Arduino system for wireless robot control. Custom RF communication protocol in C++ with real-time DC motor control via PWM.",
    tags: ["C++", "Arduino", "RF", "PWM", "Robotics"],
    featured: false,
    href: "https://github.com/tioluwanimofe/Robot",
  },
  {
    id: "shaker-table",
    title: "Shaker Table DAQ",
    category: "Instrumentation · Python",
    year: "2024",
    desc: "Python-based DAQ system for a mechanical shaker table. Real-time signal processing, data logging, and frequency response analysis for vibration testing.",
    tags: ["Python", "DAQ", "Signal Processing", "LabVIEW", "Vibration"],
    featured: false,
    href: "https://github.com/tioluwanimofe/shaker_table",
  },
  {
    id: "virtual-assistant",
    title: "Virtual Assistant Bot",
    category: "Software · AI",
    year: "2022",
    desc: "Conversational virtual assistant in Python with NLP capabilities for task automation and context-aware responses.",
    tags: ["Python", "NLP", "Automation", "CLI"],
    featured: false,
    href: "https://github.com/tioluwanimofe/Virtual-Assistant-Bot",
  },
  {
    id: "microcontrollers",
    title: "Microcontrollers Final Project",
    category: "Embedded · Firmware",
    year: "2025",
    desc: "Capstone embedded systems firmware: GPIO, ADC, UART, I2C, timers, and interrupt-driven architecture.",
    tags: ["C", "Microcontrollers", "UART", "I2C", "Interrupts"],
    featured: false,
    href: "https://github.com/tioluwanimofe/micro-controllers_finalproject",
  },
  {
    id: "digital-logic",
    title: "Digital Logic II",
    category: "Digital Design · FPGA",
    year: "2024",
    desc: "Advanced digital logic: sequential circuits, state machines, and FPGA implementations.",
    tags: ["Verilog", "FPGA", "State Machines", "Sequential Logic"],
    featured: false,
    href: "https://github.com/tioluwanimofe/digital-logic-2",
  },
];

export default function Projects() {
  const featured = projects.find(p => p.featured);
  const rest = projects.filter(p => !p.featured);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#F5F4F0" }}>
      <Nav />

      <section style={{ background: "#0D0D0F", padding: "4rem 0 3.5rem" }}>
        <div className="max-w-6xl mx-auto px-6">
          <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#F97316", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Work</p>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(2rem,5vw,3.5rem)", color: "#F5F4F0", letterSpacing: "-0.02em", marginBottom: "0.75rem" }}>Projects</h1>
          <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1.05rem", color: "#A0A0A8", maxWidth: "560px", lineHeight: 1.65 }}>
            Apps I've built to help people, and the hardware I learned on.
          </p>
        </div>
      </section>

      <section style={{ padding: "4rem 0 5rem" }}>
        <div className="max-w-6xl mx-auto px-6">
          {featured && (
            <div style={{ marginBottom: "2.5rem" }}>
              <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#6B6B6B", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>Featured</p>
              <a href={featured.href} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <div style={{ background: "#0D0D0F", borderRadius: "6px", padding: "2.5rem 3rem", position: "relative", overflow: "hidden", transition: "transform 0.2s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = "translateY(0)"}>
                  <div style={{ position: "absolute", top: 0, left: 0, width: "4px", height: "100%", background: "#F97316" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1.5rem" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", marginBottom: "0.625rem", flexWrap: "wrap" }}>
                        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#F97316", letterSpacing: "0.08em", textTransform: "uppercase" }}>{featured.category}</span>
                        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#3A3A40" }}>{featured.year}</span>
                        <span style={{ background: "#F97316", color: "#fff", fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", padding: "2px 8px", borderRadius: "2px" }}>SENIOR DESIGN</span>
                      </div>
                      <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.75rem", color: "#F5F4F0", letterSpacing: "-0.01em", marginBottom: "0.75rem" }}>{featured.title}</h2>
                      <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.975rem", color: "#A0A0A8", lineHeight: 1.7, marginBottom: "0.875rem", maxWidth: "640px" }}>{featured.desc}</p>
                      {featured.advisors && (
                        <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.8rem", color: "#6B6B6B" }}>Advisors: {featured.advisors}</p>
                      )}
                    </div>
                    <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "2rem", color: "#2A2A2E" }}>↗</span>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
                    {featured.tags.map(tag => (
                      <span key={tag} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#A0A0A8", background: "#1A1A1E", border: "1px solid #2A2A2E", padding: "3px 10px", borderRadius: "3px" }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </a>
            </div>
          )}

          <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#6B6B6B", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>All Projects</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: "1.25rem" }}>
            {rest.map(project => (
              <a key={project.id} href={project.href} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <div style={{ background: "#fff", border: "1px solid #E2E1DC", borderRadius: "4px", padding: "1.75rem", height: "100%", display: "flex", flexDirection: "column", transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-3px)"; el.style.borderColor = "#F97316"; el.style.boxShadow = "0 6px 24px rgba(0,0,0,0.06)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(0)"; el.style.borderColor = "#E2E1DC"; el.style.boxShadow = "none"; }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.625rem" }}>
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", color: "#F97316", letterSpacing: "0.08em", textTransform: "uppercase" }}>{project.category}</span>
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", color: "#B0B0B0" }}>{project.year}</span>
                  </div>
                  <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#0D0D0F", letterSpacing: "-0.01em", marginBottom: "0.625rem" }}>{project.title}</h3>
                  <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#6B6B6B", lineHeight: 1.65, flex: 1 }}>{project.desc}</p>
                  <div style={{ display: "flex", gap: "0.375rem", marginTop: "1.25rem", flexWrap: "wrap" }}>
                    {project.tags.slice(0, 4).map(tag => (
                      <span key={tag} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", color: "#6B6B6B", background: "#F5F4F0", border: "1px solid #E2E1DC", padding: "2px 8px", borderRadius: "2px" }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
