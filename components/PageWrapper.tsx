"use client";
import { useEffect, useRef } from "react";
import Navbar from "./Navbar";
import Link from "next/link";
import { useData } from "@/lib/DataContext";

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const { data } = useData();
  const { profile, contact } = data;

  useEffect(() => {
    // Loader hide
    const timer = setTimeout(() => loaderRef.current?.classList.add("hidden"), 600);

    // Scroll progress + back-to-top
    const bar = document.getElementById("progressBar") as HTMLElement | null;
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.body.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + "%";
      document.querySelector<HTMLElement>(".backToTop")?.classList.toggle("show", scrolled > 400);
    };
    window.addEventListener("scroll", onScroll);

    // Intersection observer — marks elements visible when they enter viewport
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );

    // Observe all current fade elements
    const observeAll = () => {
      document.querySelectorAll(".fade-up, .fade-left, .fade-right").forEach((el) => io.observe(el));
    };
    observeAll();

    // MutationObserver — re-observe whenever new elements are added to the DOM
    // This is the critical fix: data loads from localStorage after mount,
    // so research cards render late and need to be observed after they appear.
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          const el = node as Element;
          if (el.classList?.contains("fade-up") || el.classList?.contains("fade-left") || el.classList?.contains("fade-right")) {
            io.observe(el);
          }
          el.querySelectorAll?.(".fade-up, .fade-left, .fade-right").forEach((child) => io.observe(child));
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <>
      <div className="loader" ref={loaderRef}><div className="loader-circle" /></div>
      <div id="progressBar" />
      <Navbar />
      <main style={{ paddingTop: 80 }}>{children}</main>
      <button className="backToTop" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>

      <footer style={{ background: "#0f2743", color: "white", padding: "60px 7%", marginTop: 80 }}>
        <div style={{ maxWidth: 1300, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 40 }}>
          <div>
            <h3 style={{ fontFamily: "Montserrat", marginBottom: 14, color: "white", fontSize: 18 }}>{profile.name}</h3>
            <p style={{ color: "#d7d7d7", fontSize: 14, lineHeight: 1.8 }}>{profile.subtitle}<br />{profile.institution}</p>
          </div>
          <div>
            <h3 style={{ fontFamily: "Montserrat", marginBottom: 14, color: "white", fontSize: 18 }}>Research</h3>
            <p style={{ color: "#d7d7d7", fontSize: 14, lineHeight: 2 }}>Plant Physiology<br />Molecular Plant Biology<br />Plant Biotechnology</p>
          </div>
          <div>
            <h3 style={{ fontFamily: "Montserrat", marginBottom: 14, color: "white", fontSize: 18 }}>Quick Links</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {["/", "/research", "/projects", "/publications"].map((href, i) => (
                <Link key={href} href={href} style={{ color: "#d7d7d7", fontSize: 14, textDecoration: "none" }}>
                  {["Home", "Research", "Projects", "Publications"][i]}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 style={{ fontFamily: "Montserrat", marginBottom: 14, color: "white", fontSize: 18 }}>Contact</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {contact.email && <a href={`mailto:${contact.email}`} style={{ color: "#d7d7d7", fontSize: 14, textDecoration: "none" }}>📧 {contact.email}</a>}
              {contact.linkedin && <a href={contact.linkedin} style={{ color: "#d7d7d7", fontSize: 14, textDecoration: "none" }} target="_blank">💼 LinkedIn</a>}
              {contact.github && <a href={contact.github} style={{ color: "#d7d7d7", fontSize: 14, textDecoration: "none" }} target="_blank">💻 GitHub</a>}
            </div>
          </div>
        </div>
        <p style={{ color: "#8899aa", fontSize: 13, textAlign: "center", marginTop: 40 }}>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </footer>
    </>
  );
}
