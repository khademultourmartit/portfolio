"use client";
import PageWrapper from "@/components/PageWrapper";
import SectionHeader from "@/components/SectionHeader";
import { useData } from "@/lib/DataContext";

export default function AboutPage() {
  const { data } = useData();
  const { profile } = data;

  return (
    <PageWrapper>
      <section style={{ padding: "80px 7% 60px", maxWidth: 1300, margin: "0 auto", display: "flex", gap: 60, alignItems: "center", flexWrap: "wrap" }}>
        <div className="fade-left" style={{ flex: 1, minWidth: 280 }}>
          <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: 12 }}>About</p>
          <h1 style={{ fontFamily: "Montserrat", fontSize: "clamp(32px,4vw,52px)", fontWeight: 800, color: "var(--secondary)", marginBottom: 24 }}>About Me</h1>
          <p style={{ color: "#555", fontSize: 17, lineHeight: 1.9, marginBottom: 20, maxWidth: 640 }}>{profile.aboutBio}</p>
          {profile.aboutBio2 && <p style={{ color: "#555", fontSize: 17, lineHeight: 1.9, maxWidth: 640 }}>{profile.aboutBio2}</p>}
          <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <span style={{ background: "var(--primary-light)", color: "var(--primary)", padding: "6px 18px", borderRadius: 30, fontWeight: 600, fontSize: 14 }}>🏛 {profile.institution}</span>
            <span style={{ background: "#e3f2fd", color: "var(--secondary)", padding: "6px 18px", borderRadius: 30, fontWeight: 600, fontSize: 14 }}>📍 {profile.location}</span>
          </div>
        </div>
        <div className="fade-right" style={{ flex: "0 0 auto" }}>
          {profile.profileImage
            ? <img src={profile.profileImage} alt={profile.name} style={{ width: 300, height: 340, borderRadius: 24, objectFit: "cover", boxShadow: "0 20px 45px rgba(0,0,0,.12)" }} />
            : <div style={{ width: 300, height: 340, borderRadius: 24, background: "linear-gradient(135deg,var(--primary-light),#c8e6c9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90 }}>👨‍🔬</div>
          }
        </div>
      </section>

      <section style={{ padding: "80px 7%", background: "#F6F7F9" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <SectionHeader tag="Education" title="Academic Background" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
            {[
              { year: "2020–2024", degree: "BSc Agriculture", uni: "Bangladesh", desc: "Focus on crop science, agronomy, and field experimentation." },
              { year: "2024–Present", degree: "MSc Plant Science", uni: profile.institution, desc: "Expanding into plant physiology, biotechnology and molecular biology." },
            ].map(e => (
              <div key={e.year} className="fade-up" style={{ background: "white", borderRadius: 20, padding: 32, boxShadow: "var(--shadow-sm)" }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--primary)", background: "var(--primary-light)", padding: "4px 12px", borderRadius: 20 }}>{e.year}</span>
                <h3 style={{ fontFamily: "Montserrat", fontSize: 22, fontWeight: 700, color: "var(--secondary)", margin: "16px 0 6px" }}>{e.degree}</h3>
                <p style={{ color: "var(--primary)", fontWeight: 600, fontSize: 14, marginBottom: 10 }}>{e.uni}</p>
                <p style={{ color: "#666", fontSize: 15 }}>{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
