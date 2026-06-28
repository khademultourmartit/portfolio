"use client";
import { useEffect, useState } from "react";
import PageWrapper from "@/components/PageWrapper";
import SectionHeader from "@/components/SectionHeader";
import Link from "next/link";
import { useData } from "@/lib/DataContext";

function Counter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const t = setInterval(() => {
      start += Math.ceil(target / 40);
      if (start >= target) { setCount(target); clearInterval(t); }
      else setCount(start);
    }, 40);
    return () => clearInterval(t);
  }, [target]);
  return <span style={{ fontFamily: "Montserrat", fontSize: 48, fontWeight: 800, color: "var(--primary)" }}>{count}+</span>;
}

const typingDefaults = ["Plant Physiologist", "Molecular Biologist", "Crop Researcher"];

export default function HomePage() {
  const { data } = useData();
  const { profile, research, projects } = data;
  const taglines = profile.taglines?.length ? profile.taglines : typingDefaults;

  const [typingIdx, setTypingIdx] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const current = taglines[typingIdx];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting) {
      if (display.length < current.length) t = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), 80);
      else t = setTimeout(() => setDeleting(true), 1800);
    } else {
      if (display.length > 0) t = setTimeout(() => setDisplay(display.slice(0, -1)), 45);
      else { setDeleting(false); setTypingIdx(i => (i + 1) % taglines.length); }
    }
    return () => clearTimeout(t);
  }, [display, deleting, typingIdx, taglines]);

  const stats = [
    { value: research.length || 3, label: "Research Projects" },
    { value: 2, label: "Field Studies" },
    { value: 5, label: "Research Interests" },
    { value: 4, label: "Technical Skills" },
  ];

  const interests = [
    { icon: "🌱", title: "Plant Physiology", desc: "Understanding plant growth, development and environmental responses." },
    { icon: "🧬", title: "Molecular Plant Biology", desc: "Exploring molecular mechanisms that regulate plant function." },
    { icon: "🧪", title: "Plant Biotechnology", desc: "Using biotechnology for sustainable crop improvement." },
    { icon: "🌾", title: "Crop Improvement", desc: "Improving productivity, quality and resilience of agricultural crops." },
  ];

  const timeline = [
    { period: "2020–2024", title: "BSc Agriculture", desc: "Developed a strong foundation in crop science, agronomy and field experimentation." },
    { period: "2023–2024", title: "Research Projects", desc: "Worked on sunflower cultivation and muskmelon introduction research." },
    { period: "2024–Present", title: "MSc Plant Science", desc: `${profile.institution}. Expanding knowledge in plant physiology, biotechnology and molecular biology.` },
    { period: "Future", title: "PhD", desc: "Molecular Plant Biology, Plant Biotechnology and Sustainable Agriculture." },
  ];

  const card = (e: React.MouseEvent<HTMLDivElement>, enter: boolean) => {
    const el = e.currentTarget as HTMLDivElement;
    el.style.transform = enter ? "translateY(-10px)" : "";
    el.style.boxShadow = enter ? "0 20px 45px rgba(0,0,0,.12)" : "0 4px 12px rgba(0,0,0,.05)";
  };

  return (
    <PageWrapper>
      {/* Hero */}
      <section style={{ minHeight: "calc(100vh - 80px)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 60, padding: "80px 7% 60px", maxWidth: 1400, margin: "0 auto", flexWrap: "wrap" }}>
        <div className="fade-left" style={{ flex: 1, minWidth: 280 }}>
          <p style={{ color: "var(--primary)", fontWeight: 600, fontSize: 18, marginBottom: 12 }}>{profile.subtitle}</p>
          <h1 style={{ fontFamily: "Montserrat,sans-serif", fontSize: "clamp(36px,5vw,64px)", fontWeight: 800, color: "var(--secondary)", marginBottom: 20, lineHeight: 1.15 }}>
            {profile.name}
          </h1>
          <h3 style={{ fontSize: 22, fontWeight: 500, color: "#2C2C2C", marginBottom: 24, minHeight: 32 }}>
            {display}<span className="cursor" />
          </h3>
          <p style={{ maxWidth: 580, color: "#666", fontSize: 17, marginBottom: 40, lineHeight: 1.9 }}>{profile.heroBio}</p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link href="/research" style={{ background: "var(--primary)", color: "white", padding: "14px 34px", borderRadius: 50, fontWeight: 600, textDecoration: "none" }}>View Research</Link>
            {data.cvBase64
              ? <a href={data.cvBase64} download={data.cvName || "CV.pdf"} style={{ border: "2px solid var(--primary)", color: "var(--primary)", padding: "14px 34px", borderRadius: 50, fontWeight: 600, textDecoration: "none" }}>Download CV</a>
              : <Link href="/contact" style={{ border: "2px solid var(--primary)", color: "var(--primary)", padding: "14px 34px", borderRadius: 50, fontWeight: 600, textDecoration: "none" }}>Contact Me</Link>
            }
          </div>
        </div>
        <div className="fade-right" style={{ flex: "0 0 auto" }}>
          {profile.profileImage
            ? <img src={profile.profileImage} alt={profile.name} style={{ width: 360, height: 360, borderRadius: 30, objectFit: "cover", boxShadow: "0 20px 45px rgba(0,0,0,.15)" }} />
            : <div style={{ width: 360, height: 360, borderRadius: 30, background: "linear-gradient(135deg,var(--primary-light),#c8e6c9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, boxShadow: "0 20px 45px rgba(0,0,0,.12)" }}>🌿</div>
          }
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "80px 7%", background: "#F6F7F9" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <SectionHeader tag="Overview" title="Research Profile" subtitle="A quick overview of my academic journey, research interests, and scientific activities." />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 28 }}>
            {stats.map(s => (
              <div key={s.label} className="fade-up" style={{ background: "white", borderRadius: 20, padding: 36, textAlign: "center", boxShadow: "var(--shadow-sm)" }}>
                <Counter target={s.value} />
                <p style={{ color: "#666", fontWeight: 500, fontSize: 16, marginTop: 4 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Interests */}
      <section style={{ padding: "100px 7%" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <SectionHeader tag="Research" title="Research Interests" subtitle="My current and future research interests in plant science, agriculture and molecular biology." />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 28 }}>
            {interests.map(item => (
              <div key={item.title} className="fade-up"
                style={{ background: "white", borderRadius: 20, padding: 34, boxShadow: "var(--shadow-sm)", transition: ".35s", cursor: "default" }}
                onMouseEnter={e => card(e, true)} onMouseLeave={e => card(e, false)}>
                <div style={{ width: 56, height: 56, background: "var(--primary-light)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 20 }}>{item.icon}</div>
                <h3 style={{ fontFamily: "Montserrat", fontSize: 19, fontWeight: 700, color: "var(--secondary)", marginBottom: 10 }}>{item.title}</h3>
                <p style={{ color: "#666", fontSize: 15 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Research */}
      {mounted && research.length > 0 && (
        <section style={{ padding: "80px 7%", background: "#F6F7F9" }}>
          <div style={{ maxWidth: 1300, margin: "0 auto" }}>
            <SectionHeader tag="Projects" title="Featured Research" subtitle="Selected research projects." />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 28 }}>
              {research.slice(0, 3).map((r, i) => (
                <div key={r.id}
                  style={{ background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "var(--shadow-sm)", transition: "transform .35s,box-shadow .35s", animation: `cardIn .5s ease ${i*80}ms both` }}
                  onMouseEnter={e => card(e, true)} onMouseLeave={e => card(e, false)}>
                  {r.images[0]
                    ? <img src={r.images[0].url} alt={r.title} style={{ width: "100%", height: 200, objectFit: "cover" }} />
                    : <div style={{ height: 200, background: "linear-gradient(135deg,var(--primary-light),#c8e6c9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 60 }}>🌿</div>
                  }
                  <div style={{ padding: "20px 24px 24px" }}>
                    <h3 style={{ fontFamily: "Montserrat", fontSize: 18, fontWeight: 700, color: "var(--secondary)", marginBottom: 8 }}>{r.title}</h3>
                    <p style={{ color: "#666", fontSize: 14, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{r.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 40 }}>
              <a href="/research" style={{ background: "var(--primary)", color: "white", padding: "13px 34px", borderRadius: 50, fontWeight: 600, textDecoration: "none", display: "inline-block" }}>View All Research</a>
            </div>
          </div>
          <style>{`@keyframes cardIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}`}</style>
        </section>
      )}

      {/* Timeline */}
      <section style={{ padding: "100px 7%", background: research.length ? "white" : "#F6F7F9" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <SectionHeader tag="Journey" title="Academic Journey" subtitle="My academic path from agriculture to plant science." />
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
            {timeline.map((t, i) => (
              <div key={i} className="fade-up"
                style={{ width: 220, background: "white", borderRadius: 20, padding: 28, boxShadow: "var(--shadow-sm)", textAlign: "center", transition: ".35s" }}
                onMouseEnter={e => card(e, true)} onMouseLeave={e => card(e, false)}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--primary)", background: "var(--primary-light)", padding: "4px 12px", borderRadius: 20 }}>{t.period}</span>
                <h4 style={{ fontFamily: "Montserrat", fontSize: 16, fontWeight: 700, color: "var(--secondary)", margin: "14px 0 8px" }}>{t.title}</h4>
                <p style={{ color: "#666", fontSize: 13 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 7%" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div className="fade-up" style={{ background: "linear-gradient(135deg,var(--primary),var(--secondary))", borderRadius: 28, padding: "60px 50px", textAlign: "center", color: "white" }}>
            <h2 style={{ fontFamily: "Montserrat", fontSize: 36, fontWeight: 800, marginBottom: 16 }}>Let's Work Together</h2>
            <p style={{ color: "rgba(255,255,255,.85)", fontSize: 17, marginBottom: 36 }}>I am always interested in research collaborations, internships and academic opportunities.</p>
            <Link href="/contact" style={{ background: "white", color: "var(--primary)", padding: "14px 36px", borderRadius: 50, fontWeight: 700, textDecoration: "none", fontSize: 16 }}>Contact Me</Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
