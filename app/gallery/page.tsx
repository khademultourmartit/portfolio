"use client";
import { useState } from "react";
import PageWrapper from "@/components/PageWrapper";
import { useData } from "@/lib/DataContext";

export default function GalleryPage() {
  const { data } = useData();
  const { gallery } = data;
  const [cat, setCat] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const cats = ["All", ...Array.from(new Set(gallery.map(g => g.category).filter(Boolean)))];
  const filtered = cat === "All" ? gallery : gallery.filter(g => g.category === cat);

  return (
    <PageWrapper>
      <section style={{ padding: "80px 7% 60px", maxWidth: 1300, margin: "0 auto" }}>
        <div className="fade-left">
          <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: 12 }}>Gallery</p>
          <h1 style={{ fontFamily: "Montserrat", fontSize: "clamp(32px,4vw,56px)", fontWeight: 800, color: "var(--secondary)", marginBottom: 24 }}>Photo Gallery</h1>
          <p style={{ color: "#666", fontSize: 17 }}>Moments from research, field work, conferences and seminars.</p>
        </div>
      </section>
      <section style={{ padding: "0 7% 100px" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto", paddingTop: 20 }}>
          {cats.length > 1 && (
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 36 }}>
              {cats.map(c => (
                <button key={c} onClick={() => setCat(c)}
                  style={{ padding: "8px 20px", borderRadius: 30, border: `2px solid var(--primary)`, background: c === cat ? "var(--primary)" : "transparent", color: c === cat ? "white" : "var(--primary)", fontWeight: 600, cursor: "pointer", fontSize: 14, transition: ".25s" }}>
                  {c}
                </button>
              ))}
            </div>
          )}
          {filtered.length === 0 ? (
            <div className="fade-up" style={{ textAlign: "center", padding: "80px 20px", color: "#888", background: "#F6F7F9", borderRadius: 20 }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>📸</div>
              <p style={{ fontSize: 17 }}>No gallery images yet. Add from the <a href="/dashboard" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "none" }}>dashboard</a>.</p>
            </div>
          ) : (
            <div style={{ columns: "3 280px", gap: 16 }}>
              {filtered.map(g => (
                <div key={g.id} style={{ marginBottom: 16, breakInside: "avoid", borderRadius: 14, overflow: "hidden", cursor: "pointer", boxShadow: "var(--shadow-sm)" }}
                  onClick={() => setLightbox(g.image)}>
                  <img src={g.image} alt={g.caption} style={{ width: "100%", display: "block", transition: ".3s" }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "")} />
                  {g.caption && <div style={{ background: "white", padding: "8px 14px", fontSize: 13, color: "#555" }}>{g.caption}</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {lightbox && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.9)", zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
          onClick={() => setLightbox(null)}>
          <img src={lightbox} style={{ maxWidth: "90vw", maxHeight: "88vh", borderRadius: 12, objectFit: "contain" }} />
          <button onClick={() => setLightbox(null)} style={{ position: "fixed", top: 20, right: 24, background: "rgba(255,255,255,.15)", border: "none", color: "white", borderRadius: "50%", width: 44, height: 44, fontSize: 22, cursor: "pointer" }}>×</button>
        </div>
      )}
    </PageWrapper>
  );
}
