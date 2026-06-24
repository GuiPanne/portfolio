"use client";

import { useEffect, useState } from "react";

export default function ScrollIndicator() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY < 80);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <a
      href="#experience"
      style={{
        position: "absolute", bottom: 38, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        textDecoration: "none", color: "var(--muted)",
        opacity: visible ? 1 : 0, pointerEvents: visible ? "auto" : "none",
        transition: "opacity .5s ease",
      }}
    >
      <span style={{ fontSize: 11, letterSpacing: ".25em", textTransform: "uppercase" }}>Scroll</span>
      <span style={{ width: 1, height: 34, background: "var(--muted)", display: "block", animation: "scrollHint 2.2s ease-in-out infinite" }} />
    </a>
  );
}
