import { useState } from "react";
import { T } from "../../styles/theme";
import { globalStyles } from "../../styles/globalStyles";

/**
 * @param {{ onLogin: (user: import('../../types').AuthUser) => void }} props
 */
export default function LoginPage({ onLogin }) {
  const [tab, setTab]         = useState("signin");
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [name, setName]       = useState("");
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email || !password) { setError("Please fill in all fields."); return; }
    if (tab === "signup" && !name) { setError("Please enter your name."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }

    setLoading(true);
    // Simulated async auth — replace with real API call
    setTimeout(() => {
      setLoading(false);
      onLogin({ name: name || email.split("@")[0], email });
    }, 900);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: `radial-gradient(ellipse at 60% 40%, rgba(75,123,255,0.08) 0%, transparent 60%), ${T.bg}`,
        padding: 20,
      }}
    >
      <style>{globalStyles}</style>

      <div
        className="fade-up"
        style={{
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 20,
          padding: "36px 32px",
          width: "100%", maxWidth: 400,
          boxShadow: "0 24px 80px rgba(0,0,0,0.4)",
        }}
      >
        {/* Logo */}
        <div className="fade-up" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
          <div
            style={{
              width: 40, height: 40, borderRadius: 10,
              background: "linear-gradient(135deg, #3b6bff, #60a5fa)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, boxShadow: "0 4px 16px rgba(75,123,255,0.35)",
            }}
          >
            ⚡
          </div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20 }}>
            Nexus<span style={{ color: T.accent }}>Board</span>
          </span>
        </div>

        {/* Heading */}
        <div className="fade-up fade-up-1" style={{ marginBottom: 24 }}>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 24, marginBottom: 4 }}>
            {tab === "signin" ? "Welcome back" : "Create account"}
          </h1>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            {tab === "signin" ? "Sign in to continue" : "Get started for free"}
          </p>
        </div>

        {/* Tabs */}
        <div
          className="fade-up fade-up-2"
          style={{ display: "flex", background: T.bg, borderRadius: 10, padding: 4, marginBottom: 24 }}
        >
          {["signin", "signup"].map((t) => (
            <button
              key={t}
              className={`tab-btn ${tab === t ? "active" : ""}`}
              onClick={() => { setTab(t); setError(""); }}
            >
              {t === "signin" ? "Sign In" : "Create Account"}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {tab === "signup" && (
            <div className="fade-up" style={{ marginBottom: 16 }}>
              <label style={labelStyle}>FULL NAME</label>
              <input
                className="input-field"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="fade-up fade-up-3" style={{ marginBottom: 16 }}>
            <label style={labelStyle}>EMAIL ADDRESS</label>
            <input
              className="input-field"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="fade-up fade-up-4" style={{ marginBottom: error ? 12 : 24 }}>
            <label style={labelStyle}>PASSWORD</label>
            <input
              className="input-field"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div
              style={{
                background: "rgba(244,63,94,0.1)",
                border: "1px solid rgba(244,63,94,0.25)",
                color: T.red,
                borderRadius: 8,
                padding: "10px 14px",
                fontSize: 13,
                marginBottom: 16,
              }}
            >
              {error}
            </div>
          )}

          <div className="fade-up fade-up-5">
            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <span
                    style={{
                      width: 16, height: 16,
                      border: "2px solid rgba(255,255,255,0.3)",
                      borderTopColor: "#fff",
                      borderRadius: "50%",
                      animation: "spin 0.7s linear infinite",
                      display: "inline-block",
                    }}
                  />
                  {tab === "signin" ? "Signing in…" : "Creating…"}
                </span>
              ) : tab === "signin" ? "Sign In" : "Create Account"}
            </button>
          </div>
        </form>

        <p style={{ textAlign: "center", color: T.textMuted, fontSize: 12, marginTop: 20 }}>
          Demo: any email + any password (min 6 chars)
        </p>
      </div>
    </div>
  );
}

const labelStyle = {
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.08em",
  color: "#6b7898",
  display: "block",
  marginBottom: 6,
};
