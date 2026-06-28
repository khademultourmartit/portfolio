"use client";
import PageWrapper from "@/components/PageWrapper";
import SectionHeader from "@/components/SectionHeader";
import { useData } from "@/lib/DataContext";

export default function SkillsPage() {
  const { data } = useData();
  const { skills } = data;

  return (
    <PageWrapper>
      <section style={{ padding: "80px 7% 60px", maxWidth: 1300, margin: "0 auto" }}>
        <div className="fade-left">
          <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: 12 }}>Skills</p>
          <h1 style={{ fontFamily: "Montserrat", fontSize: "clamp(32px,4vw,56px)", fontWeight: 800, color: "var(--secondary)", marginBottom: 24 }}>Laboratory & Technical Skills</h1>
          <p style={{ color: "#666", fontSize: 17 }}>Skills developed through academic research and lab work.</p>
        </div>
      </section>
      <section style={{ padding: "0 7% 100px", background: "#F6F7F9" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto", paddingTop: 60 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 28 }}>
            {skills.map(g => (
              <div key={g.id} className="fade-up" style={{ background: "white", borderRadius: 20, padding: 32, boxShadow: "var(--shadow-sm)" }}>
                <h3 style={{ fontFamily: "Montserrat", fontSize: 20, fontWeight: 700, color: "var(--secondary)", marginBottom: 26 }}>{g.title}</h3>
                {g.skills.map(s => (
                  <div key={s.name} style={{ marginBottom: 20 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                      <span style={{ fontWeight: 500, fontSize: 15 }}>{s.name}</span>
                      <span style={{ fontSize: 12, color: "var(--primary)", fontWeight: 600, background: "var(--primary-light)", padding: "2px 10px", borderRadius: 20 }}>{s.level}</span>
                    </div>
                    <div style={{ height: 8, background: "#E5E7EB", borderRadius: 10, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${s.pct}%`, background: `linear-gradient(90deg,var(--primary),var(--accent))`, borderRadius: 10 }} />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
