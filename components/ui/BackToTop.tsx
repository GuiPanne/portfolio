"use client";

import { useEffect, useRef } from "react";

export default function BackToTop() {
  const btnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const update = () => {
      const show = window.scrollY > window.innerHeight * 0.8;
      const btn = btnRef.current;
      if (!btn) return;
      btn.style.opacity = show ? "1" : "0";
      btn.style.pointerEvents = show ? "auto" : "none";
      btn.style.transform = show ? "translateY(0)" : "translateY(10px)";
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      ref={btnRef}
      href="#hero"
      title="Haut de page"
      style={{
        position: "fixed", bottom: 24, right: 24, zIndex: 45,
        width: 46, height: 46, borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "var(--accent)", color: "var(--bg)",
        textDecoration: "none", opacity: 0, pointerEvents: "none",
        transform: "translateY(10px)",
        transition: "opacity .3s ease, transform .3s ease",
        boxShadow: "0 8px 22px rgba(39,30,21,.18)",
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </a>
  );
}
