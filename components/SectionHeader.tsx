export default function SectionHeader({ tag, title, subtitle }: { tag: string; title: string; subtitle?: string }) {
  return (
    <div className="fade-up" style={{ textAlign: "center", marginBottom: 56 }}>
      <span style={{
        fontSize: 13, fontWeight: 700, color: "var(--primary)",
        textTransform: "uppercase", letterSpacing: 2,
        background: "var(--primary-light)", padding: "6px 18px", borderRadius: 20,
      }}>
        {tag}
      </span>
      <h2 style={{
        fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px,4vw,40px)",
        fontWeight: 800, color: "var(--secondary)", marginTop: 16, marginBottom: 14,
      }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{ maxWidth: 680, margin: "0 auto", color: "#666", fontSize: 17, lineHeight: 1.7 }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
