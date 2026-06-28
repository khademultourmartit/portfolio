"use client";
import { useState, useEffect, useCallback } from "react";

interface Props {
  images: string[];
  height?: number;
  autoPlay?: boolean;
}

export default function ImageSlider({ images, height = 400, autoPlay = true }: Props) {
  const [idx, setIdx] = useState(0);

  const prev = useCallback(() => setIdx(i => (i - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setIdx(i => (i + 1) % images.length), [images.length]);

  // Auto-play
  useEffect(() => {
    if (!autoPlay || images.length <= 1) return;
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [autoPlay, images.length, next]);

  // Reset index when images change
  useEffect(() => {
    setIdx(0);
  }, [images]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  if (!images.length) return null;

  return (
    <div style={{ userSelect: "none" }}>
      {/* Track */}
      <div style={{ position: "relative", overflow: "hidden", borderRadius: images.length > 0 ? "24px 24px 0 0" : 0, height }}>
        <div
          style={{
            display: "flex",
            height: "100%",
            transform: `translateX(-${idx * 100}%)`,
            transition: "transform .42s cubic-bezier(.4,0,.2,1)",
          }}
        >
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Photo ${i + 1}`}
              style={{ width: "100%", height, flexShrink: 0, objectFit: "cover", display: "block" }}
              draggable={false}
            />
          ))}
        </div>

        {/* Prev / Next buttons */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              style={{
                position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
                width: 40, height: 40, borderRadius: "50%",
                background: "rgba(0,0,0,.45)", color: "white", border: "none",
                fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                transition: "background .2s", zIndex: 10,
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,0,0,.75)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(0,0,0,.45)")}
            >
              ‹
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              style={{
                position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                width: 40, height: 40, borderRadius: "50%",
                background: "rgba(0,0,0,.45)", color: "white", border: "none",
                fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                transition: "background .2s", zIndex: 10,
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,0,0,.75)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(0,0,0,.45)")}
            >
              ›
            </button>
          </>
        )}

        {/* Counter badge */}
        {images.length > 1 && (
          <div style={{
            position: "absolute", bottom: 12, right: 14,
            background: "rgba(0,0,0,.55)", color: "white",
            fontSize: 12, fontWeight: 700, padding: "4px 12px",
            borderRadius: 20, fontFamily: "Inter, sans-serif",
          }}>
            {idx + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Dot navigation */}
      {images.length > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: 8, paddingTop: 14, paddingBottom: 4 }}>
          {images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setIdx(i); }}
              style={{
                width: i === idx ? 22 : 8,
                height: 8,
                borderRadius: 4,
                background: i === idx ? "var(--primary, #1B5E20)" : "#ddd",
                border: "none",
                cursor: "pointer",
                padding: 0,
                transition: "width .3s ease, background .3s ease",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
