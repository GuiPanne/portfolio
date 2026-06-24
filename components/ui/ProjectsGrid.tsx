"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project, ProjectCategory } from "@/types";
import FadeInSection from "@/components/ui/FadeInSection";
import TiltCard from "@/components/ui/TiltCard";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectDetail from "@/components/ui/ProjectDetail";

const CAT_LABELS: Record<ProjectCategory, string> = {
  pro:   "Pro",
  iut:   "IUT",
  perso: "Perso",
};

interface ProjectsGridProps {
  projects: Project[];
}

function FilterPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        cursor: "pointer", fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500,
        padding: "7px 15px", borderRadius: 999,
        transition: "all .25s ease",
        border: `1px solid ${active ? "var(--accent)" : "var(--line)"}`,
        background: active ? "var(--accent)" : "transparent",
        color: active ? "var(--bg)" : "var(--muted)",
      }}
    >
      {label}
    </button>
  );
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [catFilter, setCatFilter] = useState<ProjectCategory | "Tous">("Tous");
  const [selected, setSelected]   = useState<Project | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isMobile, setIsMobile]   = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => { setSlideIndex(0); }, [selected?.id]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const isPanelOpen = selected !== null;

  const handleSelect = (project: Project) => {
    setSelected((prev) => (prev?.id === project.id ? null : project));
  };

  const availableCats = Array.from(new Set(projects.map((p) => p.category))) as ProjectCategory[];

  const filtered = projects.filter((p) =>
    catFilter === "Tous" || p.category === catFilter
  );

  return (
    <>
      {/* Filter bar */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginBottom: 32, alignItems: "center" }}>
        <FilterPill label="Tous" active={catFilter === "Tous"} onClick={() => setCatFilter("Tous")} />
        {availableCats.map((cat) => (
          <FilterPill key={cat} label={CAT_LABELS[cat]} active={catFilter === cat} onClick={() => setCatFilter(cat)} />
        ))}
      </div>

      {/* Split layout */}
      <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>

        {/* Cards panel */}
        <motion.div
          layout
          style={{ flex: isPanelOpen && !isMobile ? "0 0 42%" : "1 1 100%", minWidth: 0 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
          {filtered.length === 0 ? (
            <p style={{ color: "var(--muted)", fontFamily: "var(--font-body)" }}>Aucun projet trouvé.</p>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: isPanelOpen && !isMobile
                ? "1fr"
                : "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 18,
            }}>
              {filtered.map((project, index) => {
                const isSelected = selected?.id === project.id;
                const card = (
                  <ProjectCard
                    project={project}
                    isSelected={isSelected}
                    onClick={() => handleSelect(project)}
                  />
                );
                return (
                  <FadeInSection key={project.id} delay={index * 0.05}>
                    {isPanelOpen ? card : <TiltCard>{card}</TiltCard>}
                  </FadeInSection>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Detail panel — desktop: sticky aside | mobile: fixed overlay */}
        <AnimatePresence>
          {isPanelOpen && selected && (
            isMobile ? (
              <motion.div
                key="detail-mobile"
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: "100%" }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                style={{
                  position: "fixed", inset: 0, zIndex: 100,
                  background: "var(--bg)", overflowY: "auto",
                  padding: 20,
                }}
              >
                <ProjectDetail
                  project={selected}
                  onClose={() => setSelected(null)}
                  slideIndex={slideIndex}
                  onSlideChange={setSlideIndex}
                />
              </motion.div>
            ) : (
              <motion.div
                key="detail-desktop"
                initial={{ opacity: 0, x: "60%" }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: "60%" }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                style={{ flex: "0 0 56%", minWidth: 0, position: "sticky", top: 96 }}
              >
                <ProjectDetail
                  project={selected}
                  onClose={() => setSelected(null)}
                  slideIndex={slideIndex}
                  onSlideChange={setSlideIndex}
                />
              </motion.div>
            )
          )}
        </AnimatePresence>

      </div>
    </>
  );
}
