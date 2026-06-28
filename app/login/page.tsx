"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/research-store";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    await new Promise(r => setTimeout(r, 400)); // slight delay for UX
    if (login(username, password)) {
      router.push("/dashboard");
    } else {
      setError("Invalid username or password.");
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#0f2743 0%,#1B5E20 100%)", padding: 20 }}>
      <div style={{ background: "white", borderRadius: 24, padding: "48px 44px", width: "100%", maxWidth: 420, boxShadow: "0 30px 70px rgba(0,0,0,.25)" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 52, marginBottom: 12 }}>🌿</div>
          <h1 style={{ fontFamily: "Montserrat", fontSize: 26, fontWeight: 800, color: "#12355B", marginBottom: 6 }}>Dashboard Login</h1>
          <p style={{ color: "#666", fontSize: 15 }}>Sign in to manage your portfolio</p>
        </div>

        <form onSubmit={handleLogin} style={{ display: "grid", gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 6 }}>Username</label>
            <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter username"
              className="db-input" required autoFocus
              style={{ padding: "12px 16px", borderRadius: 10, border: "2px solid #E5E7EB", fontSize: 15, fontFamily: "inherit", outline: "none", width: "100%" }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 6 }}>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password"
              required
              style={{ padding: "12px 16px", borderRadius: 10, border: "2px solid #E5E7EB", fontSize: 15, fontFamily: "inherit", outline: "none", width: "100%" }} />
          </div>
          {error && (
            <div style={{ background: "#fff3f3", border: "1.5px solid #ffcdd2", borderRadius: 10, padding: "10px 16px", color: "#c62828", fontSize: 14, fontWeight: 500 }}>
              ⚠️ {error}
            </div>
          )}
          <button type="submit" disabled={loading}
            style={{ background: "linear-gradient(135deg,#1B5E20,#2e7d32)", color: "white", padding: "14px", borderRadius: 50, border: "none", fontSize: 16, fontWeight: 700, cursor: "pointer", opacity: loading ? 0.7 : 1, marginTop: 4 }}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 24, color: "#999", fontSize: 14 }}>
          <a href="/" style={{ color: "var(--primary,#1B5E20)", fontWeight: 600, textDecoration: "none" }}>← Back to Portfolio</a>
        </p>
      </div>
    </div>
  );
}
