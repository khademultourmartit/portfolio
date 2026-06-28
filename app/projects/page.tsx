"use client";
import PageWrapper from "@/components/PageWrapper";
import SectionHeader from "@/components/SectionHeader";
import { useData } from "@/lib/DataContext";

export default function ProjectsPage() {
  const { data } = useData();
  const { projects } = data;

  const card = (e: React.MouseEvent<HTMLDivElement>, enter: boolean) => {
    const el = e.currentTarget as HTMLDivElement;
    el.style.transform = enter ? "translateY(-10px)" : "";
    el.style.boxShadow = enter ? "0 20px 45px rgba(0,0,0,.12)" : "0 4px 12px rgba(0,0,0,.05)";
  };

  return (
    <PageWrapper>
      <section style={{ padding: "80px 7% 60px", maxWidth: 1300, margin: "0 auto" }}>
        <div className="fade-left">
          <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: 12 }}>Projects</p>
          <h1 style={{ fontFamily: "Montserrat", fontSize: "clamp(32px,4vw,56px)", fontWeight: 800, color: "var(--secondary)", marginBottom: 24 }}>Research Projects</h1>
          <p style={{ color: "#666", fontSize: 17, maxWidth: 600 }}>Selected research projects completed during my academic journey.</p>
        </div>
      </section>
      <section style={{ padding: "0 7% 100px", background: "#F6F7F9" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto", paddingTop: 60 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 28 }}>
            {projects.map(p => (
              <div key={p.id} className="fade-up"
                style={{ background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "var(--shadow-sm)", transition: ".35s", cursor: "default" }}
                onMouseEnter={e => card(e, true)} onMouseLeave={e => card(e, false)}>
                {p.image
                  ? <img src={p.image} alt={p.title} style={{ width: "100%", height: 220, objectFit: "cover" }} />
                  : <div style={{ height: 220, background: "linear-gradient(135deg,var(--primary-light),#c8e6c9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80 }}>{p.emoji}</div>
                }
                <div style={{ padding: "22px 26px 28px" }}>
                  <h3 style={{ fontFamily: "Montserrat", fontSize: 20, fontWeight: 700, color: "var(--secondary)", marginBottom: 10 }}>{p.title}</h3>
                  <p style={{ color: "#666", fontSize: 15, marginBottom: 16 }}>{p.description}</p>
                  {p.detail && <p style={{ color: "#555", fontSize: 14, borderTop: "1px solid #E5E7EB", paddingTop: 12, marginTop: 12 }}>{p.detail}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
