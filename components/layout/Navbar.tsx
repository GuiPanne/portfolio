"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { href: "#hero",       label: "Accueil",      id: "hero"       },
  { href: "#experience", label: "Expériences",  id: "experience" },
  { href: "#projects",   label: "Projets",      id: "projects"   },
  { href: "#contact",    label: "Contact",      id: "contact"    },
];

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const mid = window.scrollY + window.innerHeight * 0.35;
      let current = "hero";
      for (const { id } of navLinks) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          transition: "background .3s ease, box-shadow .3s ease, border-color .3s ease",
          borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
          background: scrolled ? "color-mix(in srgb, var(--bg) 88%, transparent)" : "transparent",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(0,0,0,.02)" : "none",
        }}
      >
        <nav style={{ margin: "0 auto", maxWidth: 1200, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px" }}>
          <a
            href="#hero"
            style={{ fontFamily: "var(--font-heading)", fontSize: 18, fontWeight: 700, color: "var(--text)", textDecoration: "none", letterSpacing: "-.02em", display: "flex", alignItems: "center", gap: 9 }}
          >
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "var(--accent)", display: "inline-block" }} />
            GP
          </a>

          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", alignItems: "center", gap: 30 }}>
            {navLinks.map(({ href, label, id }) => {
              const on = active === id;
              return (
                <li key={href} style={{ position: "relative" }}>
                  <a
                    href={href}
                    style={{
                      fontFamily: "var(--font-body)", fontSize: 14, textDecoration: "none",
                      transition: "color .25s ease",
                      color: on ? "var(--accent)" : "var(--muted)",
                    }}
                  >
                    {label}
                  </a>
                  <span
                    style={{
                      position: "absolute", left: 0, right: 0, bottom: -5,
                      height: 1.5, borderRadius: 2, background: "var(--accent)",
                      transform: `scaleX(${on ? 1 : 0})`,
                      transformOrigin: "left",
                      transition: "transform .3s ease",
                    }}
                  />
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      {/* Side navigation dots */}
      <div
        style={{
          position: "fixed", right: 26, top: "50%", transform: "translateY(-50%)",
          zIndex: 45, display: "flex", flexDirection: "column", gap: 16,
        }}
        className="hidden md:flex"
      >
        {navLinks.map(({ href, label, id }) => {
          const on = active === id;
          return (
            <a
              key={href}
              href={href}
              title={label}
              style={{
                display: "block", width: 9, height: 9, borderRadius: "50%",
                textDecoration: "none",
                transition: "all .3s ease",
                border: "1.5px solid var(--accent)",
                background: on ? "var(--accent)" : "transparent",
                transform: `scale(${on ? 1.25 : 1})`,
              }}
            />
          );
        })}
      </div>
    </>
  );
}
