"use client";

import { useEffect, useRef, useState } from "react";
import { ExperienceItem as ExperienceItemType } from "@/types";
import FadeInSection from "@/components/ui/FadeInSection";
import ExperienceItem from "@/components/ui/ExperienceItem";

interface ExperienceProps {
  experiences: ExperienceItemType[];
}

export default function Experience({ experiences }: ExperienceProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const fill = fillRef.current;
      const sec = sectionRef.current;
      if (!fill || !sec) return;
      const start = sec.offsetTop - window.innerHeight * 0.6;
      const end = sec.offsetTop + sec.offsetHeight - window.innerHeight * 0.6;
      const f = Math.max(0, Math.min(1, (window.scrollY - start) / Math.max(1, end - start)));
      fill.style.height = f * 100 + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="experience" style={{ padding: "96px 24px" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }} ref={sectionRef}>
        <FadeInSection>
          <div style={{ marginBottom: 46 }}>
            <span style={{ fontSize: 12, letterSpacing: ".25em", textTransform: "uppercase", color: "var(--accent)", fontWeight: 600 }}>
              Parcours
            </span>
            <h2 style={{ margin: "10px 0 0", fontFamily: "var(--font-heading)", fontSize: "clamp(32px,5vw,52px)", fontWeight: 700, letterSpacing: "-.02em", color: "var(--text)" }}>
              Expériences professionnelles
            </h2>
          </div>
        </FadeInSection>

        <div style={{ position: "relative", paddingLeft: 6 }}>
          {/* timeline track */}
          <div style={{ position: "absolute", left: 11, top: 6, bottom: 6, width: 2, background: "var(--line)", borderRadius: 2 }} />
          {/* animated fill */}
          <div ref={fillRef} style={{ position: "absolute", left: 11, top: 6, width: 2, height: "0%", background: "var(--accent)", borderRadius: 2, transition: "height .15s linear" }} />

          {experiences.map((item, index) => (
            <FadeInSection key={item.id} delay={index * 0.1}>
              <ExperienceItem
                item={item}
                isOpen={openId === item.id}
                onToggle={() => toggle(item.id)}
              />
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
