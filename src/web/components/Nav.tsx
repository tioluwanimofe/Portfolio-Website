import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { isLoggedIn, clearToken } from "../lib/auth";
import LoginModal from "./LoginModal";

export default function Nav() {
  const [location] = useLocation();
  const [loggedIn, setLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setLoggedIn(isLoggedIn());
  }, []);

  const handleLoginSuccess = () => {
    setLoggedIn(true);
    setShowLogin(false);
  };

  const handleLogout = () => {
    clearToken();
    setLoggedIn(false);
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <nav style={{ background: "#0D0D0F", borderBottom: "1px solid #2A2A2E" }} className="sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo — avatar + wordmark */}
          <Link href="/">
            <span style={{ display: "flex", alignItems: "center", gap: "0.625rem", cursor: "pointer", textDecoration: "none" }}>
              <img
                src="/avatar.png"
                alt="Tio logo"
                style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover", objectPosition: "top center", border: "2px solid #F97316" }}
              />
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.1rem", color: "#F5F4F0", letterSpacing: "-0.02em" }}>
                Tio<span style={{ color: "#F97316" }}>.</span>
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href}>
                <span style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: location === href ? "#F97316" : "#A0A0A8",
                  cursor: "pointer",
                  transition: "color 0.2s",
                  letterSpacing: "0.01em",
                }}
                  onMouseEnter={e => { if (location !== href) (e.target as HTMLElement).style.color = "#F5F4F0"; }}
                  onMouseLeave={e => { if (location !== href) (e.target as HTMLElement).style.color = "#A0A0A8"; }}
                >{label}</span>
              </Link>
            ))}
          </div>

          {/* Auth + hamburger */}
          <div className="flex items-center gap-3">
            {loggedIn ? (
              <div className="flex items-center gap-3">
                <span style={{ background: "#F97316", color: "#fff", fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", fontWeight: 600, padding: "2px 8px", borderRadius: "3px", letterSpacing: "0.08em" }}>ADMIN</span>
                <button onClick={handleLogout} style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.8rem", color: "#A0A0A8", cursor: "pointer", background: "none", border: "none" }}>
                  Sign out
                </button>
              </div>
            ) : (
              <button onClick={() => setShowLogin(true)}
                style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.8rem", color: "#A0A0A8", cursor: "pointer", background: "none", border: "1px solid #2A2A2E", padding: "5px 14px", borderRadius: "4px" }}>
                Admin
              </button>
            )}
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}
              style={{ color: "#A0A0A8", background: "none", border: "none", cursor: "pointer", padding: "4px" }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                {menuOpen
                  ? <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  : <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ background: "#0D0D0F", borderTop: "1px solid #2A2A2E" }} className="md:hidden px-6 py-4 flex flex-col gap-4">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href}>
                <span onClick={() => setMenuOpen(false)} style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1rem", color: location === href ? "#F97316" : "#A0A0A8", cursor: "pointer", display: "block" }}>{label}</span>
              </Link>
            ))}
          </div>
        )}
      </nav>
      {showLogin && <LoginModal onSuccess={handleLoginSuccess} onClose={() => setShowLogin(false)} />}
    </>
  );
}
