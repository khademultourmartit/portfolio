"use client";
import PageWrapper from "@/components/PageWrapper";
import { useData } from "@/lib/DataContext";

export default function ContactPage() {
  const { data } = useData();
  const { contact, profile } = data;

  const items = [
    { icon: "📧", label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: "💼", label: "LinkedIn", value: "LinkedIn Profile", href: contact.linkedin },
    { icon: "🔗", label: "ORCID", value: "ORCID Profile", href: contact.orcid },
    { icon: "💻", label: "GitHub", value: "GitHub Profile", href: contact.github },
    contact.researchGate ? { icon: "📚", label: "ResearchGate", value: "ResearchGate", href: contact.researchGate } : null,
    contact.phone ? { icon: "📞", label: "Phone", value: contact.phone, href: `tel:${contact.phone}` } : null,
  ].filter(Boolean) as { icon: string; label: string; value: string; href: string }[];

  const card = (e: React.MouseEvent<HTMLAnchorElement>, enter: boolean) => {
    const el = e.currentTarget as HTMLAnchorElement;
    el.style.transform = enter ? "translateY(-6px)" : "";
    el.style.boxShadow = enter ? "0 16px 40px rgba(0,0,0,.12)" : "var(--shadow-sm)";
  };

  return (
    <PageWrapper>
      <section style={{ padding: "80px 7% 60px", maxWidth: 1300, margin: "0 auto" }}>
        <div className="fade-left">
          <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: 12 }}>Contact</p>
          <h1 style={{ fontFamily: "Montserrat", fontSize: "clamp(32px,4vw,56px)", fontWeight: 800, color: "var(--secondary)", marginBottom: 24 }}>Get in Touch</h1>
          <p style={{ color: "#666", fontSize: 17, maxWidth: 580 }}>I am always interested in research collaborations, internships and academic opportunities.</p>
        </div>
      </section>
      <section style={{ padding: "0 7% 100px" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 20, marginBottom: 60 }}>
            {items.map(c => (
              <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} className="fade-up"
                style={{ background: "white", borderRadius: 18, padding: 28, boxShadow: "var(--shadow-sm)", textDecoration: "none", display: "block", transition: ".35s" }}
                onMouseEnter={e => card(e, true)} onMouseLeave={e => card(e, false)}>
                <div style={{ fontSize: 34, marginBottom: 14 }}>{c.icon}</div>
                <h3 style={{ fontFamily: "Montserrat", fontSize: 17, fontWeight: 700, color: "var(--secondary)", marginBottom: 5 }}>{c.label}</h3>
                <p style={{ color: "var(--primary)", fontSize: 14, fontWeight: 500 }}>{c.value}</p>
              </a>
            ))}
          </div>

          <div className="fade-up" style={{ maxWidth: 680, background: "#F6F7F9", borderRadius: 24, padding: "44px 40px" }}>
            <h2 style={{ fontFamily: "Montserrat", fontSize: 24, fontWeight: 800, color: "var(--secondary)", marginBottom: 26 }}>Send a Message</h2>
            <div style={{ display: "grid", gap: 14 }}>
              {[["Your Name", "text"], ["Your Email", "email"], ["Subject", "text"]].map(([label, type]) => (
                <input key={label} type={type} placeholder={label} className="db-input" />
              ))}
              <textarea placeholder="Your Message" rows={5} className="db-input" style={{ resize: "vertical" }} />
              <a href={`mailto:${contact.email}`}
                style={{ background: "var(--primary)", color: "white", padding: "14px", borderRadius: 50, fontWeight: 600, fontSize: 16, textAlign: "center", textDecoration: "none", display: "block" }}>
                Send Message via Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
