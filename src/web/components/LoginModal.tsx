import { useState } from "react";
import { login } from "../lib/auth";

interface Props {
  onSuccess: () => void;
  onClose: () => void;
}

export default function LoginModal({ onSuccess, onClose }: Props) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const ok = await login(password);
    setLoading(false);
    if (ok) {
      onSuccess();
    } else {
      setError("Incorrect password.");
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ background: "#0D0D0F", border: "1px solid #2A2A2E", borderRadius: "6px", padding: "2.5rem", width: "100%", maxWidth: "380px" }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "#F5F4F0", marginBottom: "0.5rem" }}>Admin Sign In</h2>
        <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#6B6B6B", marginBottom: "1.5rem" }}>Enter your password to manage blog posts.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
            style={{ width: "100%", background: "#1A1A1E", border: "1px solid #2A2A2E", borderRadius: "4px", padding: "0.625rem 0.875rem", color: "#F5F4F0", fontFamily: "DM Sans, sans-serif", fontSize: "0.9375rem", outline: "none", marginBottom: "0.75rem" }}
            autoFocus
          />
          {error && <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.8rem", color: "#ef4444", marginBottom: "0.75rem" }}>{error}</p>}
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button type="submit" disabled={loading}
              style={{ flex: 1, background: "#F97316", color: "#fff", border: "none", borderRadius: "4px", padding: "0.625rem", fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: "0.9rem", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1 }}>
              {loading ? "Signing in…" : "Sign In"}
            </button>
            <button type="button" onClick={onClose}
              style={{ flex: 1, background: "transparent", color: "#A0A0A8", border: "1px solid #2A2A2E", borderRadius: "4px", padding: "0.625rem", fontFamily: "DM Sans, sans-serif", fontSize: "0.9rem", cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
