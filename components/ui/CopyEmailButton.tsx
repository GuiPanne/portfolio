"use client";

import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    try { navigator.clipboard.writeText(email); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      onClick={copy}
      style={{
        marginTop: 34, display: "inline-flex", alignItems: "center", gap: 12,
        background: "none", border: "none", cursor: "pointer",
        fontFamily: "var(--font-heading)", fontSize: "clamp(22px, 4vw, 38px)",
        fontWeight: 700, color: "var(--primary)", padding: 0,
        transition: "color .25s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--primary)")}
    >
      {email}
      <span
        style={{
          fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 600,
          padding: "5px 11px", borderRadius: 999, letterSpacing: ".02em",
          transition: "all .25s ease",
          background: copied ? "var(--accent)" : "var(--soft)",
          color: copied ? "var(--bg)" : "var(--primary)",
        }}
      >
        {copied ? "Copié !" : "Copier"}
      </span>
    </button>
  );
}
