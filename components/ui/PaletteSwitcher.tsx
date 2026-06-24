"use client";

import { useState } from "react";

const PALETTES = {
  sienna: { label: "Sienne", bg: "#f2ede4", bgAlt: "#e8e0d4", text: "#271e15", muted: "#7a6f60", primary: "#5b4d3f", secondary: "#8a7c58", accent: "#b0552f", soft: "#e7c9b4", line: "rgba(39,30,21,.12)" },
  olive:  { label: "Olive",  bg: "#eeeadf", bgAlt: "#e4dfcf", text: "#23271c", muted: "#6f6f5c", primary: "#4f5640", secondary: "#93864e", accent: "#6f7a37", soft: "#d8dcb8", line: "rgba(35,39,28,.12)" },
  clay:   { label: "Argile", bg: "#f1ebe6", bgAlt: "#e9e1da", text: "#2a201d", muted: "#7d6f68", primary: "#6a5450", secondary: "#9b7d72", accent: "#a85440", soft: "#e8ccc2", line: "rgba(42,32,29,.12)" },
  dusk:   { label: "Brume",  bg: "#efe9e6", bgAlt: "#e5ddd9", text: "#251d20", muted: "#75606a", primary: "#5a4750", secondary: "#8a6f78", accent: "#8a566a", soft: "#ddc6cd", line: "rgba(37,29,32,.12)" },
} as const;

type PaletteName = keyof typeof PALETTES;

function applyPalette(name: PaletteName) {
  const p = PALETTES[name];
  const r = document.documentElement;
  r.style.setProperty("--bg", p.bg);
  r.style.setProperty("--bg-alt", p.bgAlt);
  r.style.setProperty("--text", p.text);
  r.style.setProperty("--muted", p.muted);
  r.style.setProperty("--primary", p.primary);
  r.style.setProperty("--secondary", p.secondary);
  r.style.setProperty("--accent", p.accent);
  r.style.setProperty("--soft", p.soft);
  r.style.setProperty("--line", p.line);
}

export default function PaletteSwitcher() {
  const [active, setActive] = useState<PaletteName>("sienna");

  const set = (name: PaletteName) => {
    setActive(name);
    applyPalette(name);
  };

  return (
    <div
      style={{
        position: "fixed", left: 24, bottom: 24, zIndex: 45,
        display: "flex", flexDirection: "column", gap: 8,
        background: "var(--bg-alt)", border: "1px solid var(--line)",
        borderRadius: 14, padding: "12px 14px",
        boxShadow: "0 8px 24px rgba(0,0,0,.08)",
      }}
    >
      <span style={{ fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--muted)", fontWeight: 600 }}>
        Thème
      </span>
      <div style={{ display: "flex", gap: 8 }}>
        {(Object.keys(PALETTES) as PaletteName[]).map((name) => {
          const p = PALETTES[name];
          const on = active === name;
          return (
            <button
              key={name}
              onClick={() => set(name)}
              title={p.label}
              style={{
                width: 22, height: 22, borderRadius: "50%",
                cursor: "pointer", padding: 0,
                background: p.accent,
                border: `2px solid ${on ? p.text : "transparent"}`,
                boxShadow: `0 0 0 1px ${p.line}`,
                transform: `scale(${on ? 1.12 : 1})`,
                transition: "transform .2s ease, border-color .2s ease",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
