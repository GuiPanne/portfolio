"use client";

import { PersonalInfo } from "@/types";
import FadeInSection from "@/components/ui/FadeInSection";
import CopyEmailButton from "@/components/ui/CopyEmailButton";

interface ContactProps {
  info: PersonalInfo;
}

export default function Contact({ info }: ContactProps) {
  return (
    <section id="contact" style={{ padding: "110px 24px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <FadeInSection>
          <span style={{ fontSize: 12, letterSpacing: ".25em", textTransform: "uppercase", color: "var(--accent)", fontWeight: 600 }}>
            Contact
          </span>
          <h2 style={{ margin: "10px 0 0", fontFamily: "var(--font-heading)", fontSize: "clamp(36px,6vw,64px)", fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1.02, color: "var(--text)" }}>
            Travaillons<br />ensemble.
          </h2>
        </FadeInSection>

        <FadeInSection delay={0.15}>
          <p style={{ margin: "22px 0 0", fontSize: 16, lineHeight: 1.7, color: "var(--muted)", maxWidth: 480 }}>
            Un projet, une opportunité, ou simplement l&apos;envie d&apos;échanger ? Ma boîte de réception est toujours ouverte.
          </p>
        </FadeInSection>

        <FadeInSection delay={0.25}>
          <CopyEmailButton email={info.email} />
        </FadeInSection>

        <FadeInSection delay={0.35}>
          <div style={{ marginTop: 44, display: "flex", gap: 22 }}>
            <a
              href={info.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 14, color: "var(--muted)", textDecoration: "underline", textUnderlineOffset: 4, transition: "color .2s ease" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
            >
              GitHub
            </a>
            <a
              href={info.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 14, color: "var(--muted)", textDecoration: "underline", textUnderlineOffset: 4, transition: "color .2s ease" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
            >
              LinkedIn
            </a>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.45}>
          <p style={{ marginTop: 64, fontSize: 12.5, color: "var(--muted)" }}>
            © 2026 Guilhem Pannetrat · Dijon, France
          </p>
        </FadeInSection>
      </div>
    </section>
  );
}
