"use client";
import PageWrapper from "@/components/PageWrapper";
import SectionHeader from "@/components/SectionHeader";
import { useData } from "@/lib/DataContext";

export default function PublicationsPage() {
  const { data } = useData();
  const { publications } = data;

  return (
    <PageWrapper>
      <section style={{ padding: "80px 7% 60px", maxWidth: 1300, margin: "0 auto" }}>
        <div className="fade-left">
          <p style={{ color: "var(--primary)", fontWeight: 600, marginBottom: 12 }}>Publications</p>
          <h1 style={{ fontFamily: "Montserrat", fontSize: "clamp(32px,4vw,56px)", fontWeight: 800, color: "var(--secondary)", marginBottom: 24 }}>Publications</h1>
          <p style={{ color: "#666", fontSize: 17, maxWidth: 600 }}>Academic publications, conference papers and research reports.</p>
        </div>
      </section>
      <section style={{ padding: "0 7% 100px", background: "#F6F7F9" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto", paddingTop: 60 }}>
          {publications.length === 0 ? (
            <div className="fade-up" style={{ textAlign: "center", padding: "80px 20px", background: "white", borderRadius: 20, color: "#888" }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>📄</div>
              <h3 style={{ fontFamily: "Montserrat", fontSize: 22, color: "var(--secondary)", marginBottom: 12 }}>Publications Coming Soon</h3>
              <p style={{ fontSize: 16 }}>Currently working on research manuscripts. Check back soon!</p>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 20 }}>
              {publications.map((pub, i) => (
                <div key={pub.id} className="fade-up" style={{ background: "white", borderRadius: 18, padding: "26px 30px", boxShadow: "var(--shadow-sm)", display: "flex", gap: 20, alignItems: "flex-start" }}>
                  <div style={{ width: 48, height: 48, background: "var(--primary-light)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0, fontFamily: "Montserrat", fontWeight: 800, color: "var(--primary)" }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontFamily: "Montserrat", fontSize: 18, fontWeight: 700, color: "var(--secondary)", marginBottom: 6 }}>{pub.title}</h3>
                    <p style={{ color: "#555", fontSize: 14, marginBottom: 4 }}>{pub.authors}</p>
                    <p style={{ color: "var(--primary)", fontWeight: 600, fontSize: 14 }}>{pub.journal} · {pub.year}</p>
                    <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
                      {pub.link && <a href={pub.link} target="_blank" style={{ color: "var(--primary)", fontWeight: 600, fontSize: 13, textDecoration: "none", border: "1.5px solid var(--primary)", padding: "4px 14px", borderRadius: 20 }}>🔗 View Online</a>}
                      {pub.pdfBase64 && (
                        <a href={pub.pdfBase64} download={pub.pdfName || `${pub.title}.pdf`}
                          style={{ background: "var(--primary)", color: "white", fontWeight: 600, fontSize: 13, textDecoration: "none", padding: "4px 14px", borderRadius: 20 }}>
                          📥 Download PDF
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageWrapper>
  );
}
