"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useData } from "@/lib/DataContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/publications", label: "Publications" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { data } = useData();
  const name = data.profile.name;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: 80,
      background: "white", display: "flex", alignItems: "center",
      justifyContent: "space-between", padding: "0 6%",
      boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,.09)" : "0 1px 4px rgba(0,0,0,.04)",
      zIndex: 999, transition: ".35s",
    }}>
      <Link href="/" style={{ fontFamily: "Montserrat,sans-serif", fontSize: 22, fontWeight: 800, color: "var(--primary)", textDecoration: "none" }}>
        {name}
      </Link>

      {/* Desktop */}
      <ul className="nav-desktop" style={{ display: "flex", listStyle: "none", gap: 28, margin: 0 }}>
        {links.map(l => (
          <li key={l.href}>
            <Link href={l.href} style={{
              fontSize: 15, fontWeight: 500, color: pathname === l.href ? "var(--primary)" : "#2C2C2C",
              textDecoration: "none", borderBottom: pathname === l.href ? "2px solid var(--primary)" : "2px solid transparent",
              paddingBottom: 4, transition: ".3s",
            }}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile */}
      <button className="nav-mobile-btn" onClick={() => setOpen(!open)}
        style={{ background: "none", border: "none", cursor: "pointer", fontSize: 26, color: "var(--primary)" }}>
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <div style={{ position: "fixed", top: 80, left: 0, width: "100%", background: "white", padding: "16px 6% 24px", boxShadow: "0 10px 30px rgba(0,0,0,.1)", zIndex: 998 }}>
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              style={{ display: "block", padding: "12px 0", fontWeight: 500, color: pathname === l.href ? "var(--primary)" : "#2C2C2C", borderBottom: "1px solid #E5E7EB", textDecoration: "none" }}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
