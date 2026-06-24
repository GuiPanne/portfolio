import { PersonalInfo } from "@/types";
import FadeInSection from "@/components/ui/FadeInSection";
import HeroCanvas from "@/components/ui/HeroCanvas";
import MagneticLink from "@/components/ui/MagneticLink";
import ScrollIndicator from "@/components/ui/ScrollIndicator";

interface HeroProps {
  info: PersonalInfo;
}

export default function Hero({ info }: HeroProps) {
  return (
    <section
      id="hero"
      style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "128px 24px 96px", overflow: "hidden" }}
    >
      {/* animated glow blob */}
      <div
        style={{
          position: "absolute", width: 520, height: 520, borderRadius: "50%",
          background: "radial-gradient(circle, var(--soft), transparent 65%)",
          filter: "blur(20px)", pointerEvents: "none",
          left: "30%", top: "35%", transform: "translate(-50%, -50%)",
          animation: "glowPulse 6s ease-in-out infinite", opacity: 0.6,
        }}
      />

      <HeroCanvas />

      <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto", width: "100%" }}>
        <div style={{ maxWidth: 880 }}>
          <FadeInSection delay={0}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 12, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--accent)", fontWeight: 600, marginBottom: 26 }}>
              <span style={{ width: 26, height: 1, background: "var(--accent)" }} />
              Portfolio · 2026
            </span>
          </FadeInSection>

          <FadeInSection delay={0.1}>
            <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(54px,11vw,148px)", fontWeight: 700, lineHeight: 0.9, letterSpacing: "-.03em", margin: "14px 0 0", color: "var(--text)" }}>
              Guilhem<br />Pannetrat
            </h1>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <p style={{ margin: "26px 0 0", fontFamily: "var(--font-heading)", fontSize: "clamp(20px,3vw,30px)", fontWeight: 500, color: "var(--primary)" }}>
              {info.role}
            </p>
          </FadeInSection>

          <FadeInSection delay={0.3}>
            <p style={{ margin: "22px 0 0", fontSize: 17, lineHeight: 1.7, color: "var(--muted)", maxWidth: 520 }}>
              {info.bio}
            </p>
          </FadeInSection>

          <FadeInSection delay={0.4}>
            <div style={{ marginTop: 38, display: "flex", flexWrap: "wrap", gap: 14 }}>
              <MagneticLink
                href={info.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 9, borderRadius: 999, border: "1px solid var(--line)", padding: "13px 22px", fontSize: 14, fontWeight: 500, color: "var(--text)", textDecoration: "none", background: "transparent" }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </MagneticLink>

              <MagneticLink
                href={info.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 9, borderRadius: 999, border: "1px solid var(--line)", padding: "13px 22px", fontSize: 14, fontWeight: 500, color: "var(--text)", textDecoration: "none", background: "transparent" }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </MagneticLink>

              <MagneticLink
                href={info.cvPath}
                download
                style={{ display: "inline-flex", alignItems: "center", gap: 9, borderRadius: 999, background: "var(--accent)", padding: "13px 24px", fontSize: 14, fontWeight: 600, color: "var(--bg)", textDecoration: "none" }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Télécharger le CV
              </MagneticLink>
            </div>
          </FadeInSection>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
