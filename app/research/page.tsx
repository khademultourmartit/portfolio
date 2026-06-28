"use client";
import { useState, useEffect } from "react";
import PageWrapper from "@/components/PageWrapper";
import SectionHeader from "@/components/SectionHeader";
import ImageSlider from "@/components/ImageSlider";
import { useData } from "@/lib/DataContext";
import type { ResearchItem } from "@/lib/research-store";

export default function ResearchPage() {
  const { data } = useData();
  const [selected, setSelected] = useState<ResearchItem | null>(null);
  // Track when data has loaded from localStorage so we can animate in
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Small delay so localStorage data is loaded into context first
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  // Close modal on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeModal(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openModal = (item: ResearchItem) => {
    setSelected(item);
    document.body.style.overflow = "hidden";
  };
  const closeModal = () => {
    setSelected(null);
    document.body.style.overflow = "";
  };

  const research = data.research;

  return (
    <PageWrapper>
      {/* Hero */}
      <section style={{ padding: "80px 7% 60px", maxWidth: 1300, margin: "0 auto", display: "flex", alignItems: "center", gap: 60, flexWrap: "wrap" }}>
        <div className="fade-left" style={{ flex: 1, minWidth: 280 }}>
          <p style={{ color: "var(--primary)", fontWeight: 600, fontSize: 18, marginBottom: 12 }}>Research</p>
          <h1 style={{ fontFamily: "Montserrat", fontSize: "clamp(32px,4vw,56px)", fontWeight: 800, color: "var(--secondary)", marginBottom: 20 }}>
            Research Interests
          </h1>
          <p style={{ color: "#666", fontSize: 17, maxWidth: 560, lineHeight: 1.8 }}>
            My research focuses on understanding plants from the whole-plant level to the molecular level,
            integrating agriculture, plant physiology, biotechnology and molecular biology.
          </p>
        </div>
        <div className="fade-right" style={{ fontSize: 90 }}>🔬</div>
      </section>

      {/* Research grid */}
      <section style={{ padding: "40px 7% 100px", background: "#F6F7F9" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <SectionHeader tag="Works" title="Research Projects" subtitle="Published and ongoing research projects." />

          {/* Empty state */}
          {mounted && research.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 20px", color: "#888" }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>📂</div>
              <p style={{ fontSize: 18 }}>
                No research added yet. Add from the{" "}
                <a href="/dashboard" style={{ color: "var(--primary)", textDecoration: "none", fontWeight: 600 }}>
                  dashboard
                </a>.
              </p>
            </div>
          )}

          {/* Loading skeleton while waiting for localStorage */}
          {!mounted && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 28 }}>
              {[1, 2, 3].map(i => (
                <div key={i} style={{ background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "var(--shadow-sm)", height: 380 }}>
                  <div style={{ height: 220, background: "#f0f0f0", animation: "pulse 1.5s ease-in-out infinite" }} />
                  <div style={{ padding: "22px 26px" }}>
                    <div style={{ height: 14, background: "#f0f0f0", borderRadius: 8, marginBottom: 12, width: "40%" }} />
                    <div style={{ height: 20, background: "#f0f0f0", borderRadius: 8, marginBottom: 10 }} />
                    <div style={{ height: 14, background: "#f0f0f0", borderRadius: 8, width: "80%" }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Cards — no fade-up class so they don't rely on IntersectionObserver timing */}
          {mounted && research.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 28 }}>
              {research.map((item, i) => (
                <ResearchCard key={item.id} item={item} index={i} onOpen={openModal} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal with image slider */}
      {selected && (
        <div
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.78)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
          onClick={closeModal}
        >
          <div
            style={{ background: "white", borderRadius: 24, maxWidth: 800, width: "100%", maxHeight: "92vh", overflow: "auto", animation: "modalIn .25s ease" }}
            onClick={e => e.stopPropagation()}
          >
            {/* Image slider */}
            {selected.images.length > 0 && (
              <ImageSlider images={selected.images.map(i => i.url)} height={400} autoPlay={true} />
            )}

            {/* Content */}
            <div style={{ padding: "32px 36px 40px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginBottom: 10 }}>
                <h2 style={{ fontFamily: "Montserrat", fontSize: 26, fontWeight: 800, color: "var(--secondary)", lineHeight: 1.3 }}>
                  {selected.title}
                </h2>
                <button
                  onClick={closeModal}
                  style={{ background: "#F6F7F9", border: "none", borderRadius: "50%", width: 38, height: 38, cursor: "pointer", fontSize: 20, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  ×
                </button>
              </div>
              <p style={{ color: "#aaa", fontSize: 13, marginBottom: 20 }}>{selected.date}</p>
              <p style={{ color: "#444", fontSize: 16, lineHeight: 1.9 }}>{selected.description}</p>
              {selected.tags.length > 0 && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 24 }}>
                  {selected.tags.map(t => (
                    <span key={t} style={{ background: "var(--primary-light)", color: "var(--primary)", fontSize: 13, fontWeight: 600, padding: "4px 14px", borderRadius: 20 }}>
                      {t}
                    </span>
                  ))}
                </div>
              )}
              {selected.images.length > 1 && (
                <p style={{ color: "#aaa", fontSize: 13, marginTop: 20 }}>
                  📷 {selected.images.length} photos — swipe or use arrows above
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
        @keyframes modalIn { from{opacity:0;transform:scale(.96)} to{opacity:1;transform:scale(1)} }
        @keyframes cardIn { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:none} }
      `}</style>
    </PageWrapper>
  );
}

// Separate component so each card animates in independently with a stagger
function ResearchCard({ item, index, onOpen }: { item: ResearchItem; index: number; onOpen: (item: ResearchItem) => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => onOpen(item)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "white",
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: hovered ? "0 20px 45px rgba(0,0,0,.13)" : "0 4px 12px rgba(0,0,0,.06)",
        cursor: "pointer",
        transform: hovered ? "translateY(-8px)" : "none",
        transition: "transform .3s ease, box-shadow .3s ease",
        animation: `cardIn .5s ease both`,
        animationDelay: `${index * 80}ms`,
      }}
    >
      {item.images.length > 0 ? (
        <img
          src={item.images[0].url}
          alt={item.title}
          style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }}
        />
      ) : (
        <div style={{ height: 220, background: "linear-gradient(135deg,var(--primary-light),#c8e6c9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70 }}>
          🌿
        </div>
      )}
      <div style={{ padding: "22px 26px 28px" }}>
        <p style={{ color: "#aaa", fontSize: 13, marginBottom: 8 }}>{item.date}</p>
        <h3 style={{ fontFamily: "Montserrat", fontSize: 19, fontWeight: 700, color: "var(--secondary)", marginBottom: 10, lineHeight: 1.35 }}>
          {item.title}
        </h3>
        <p style={{ color: "#666", fontSize: 14, lineHeight: 1.75, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {item.description}
        </p>
        {item.tags.length > 0 && (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 14 }}>
            {item.tags.map(t => (
              <span key={t} style={{ background: "var(--primary-light)", color: "var(--primary)", fontSize: 12, fontWeight: 600, padding: "3px 11px", borderRadius: 20 }}>
                {t}
              </span>
            ))}
          </div>
        )}
        {item.images.length > 0 && (
          <p style={{ color: "var(--primary)", fontSize: 13, fontWeight: 600, marginTop: 14, display: "flex", alignItems: "center", gap: 5 }}>
            📷 {item.images.length} photo{item.images.length !== 1 ? "s" : ""} — click to view
          </p>
        )}
      </div>
    </div>
  );
}
