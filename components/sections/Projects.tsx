import { Project } from "@/types";
import FadeInSection from "@/components/ui/FadeInSection";
import ProjectsGrid from "@/components/ui/ProjectsGrid";

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  return (
    <section id="projects" style={{ padding: "96px 24px", background: "var(--bg-alt)", transition: "background .5s ease" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeInSection>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24, marginBottom: 40 }}>
            <div>
              <span style={{ fontSize: 12, letterSpacing: ".25em", textTransform: "uppercase", color: "var(--accent)", fontWeight: 600 }}>
                Réalisations
              </span>
              <h2 style={{ margin: "10px 0 0", fontFamily: "var(--font-heading)", fontSize: "clamp(32px,5vw,52px)", fontWeight: 700, letterSpacing: "-.02em", color: "var(--text)" }}>
                Projets sélectionnés
              </h2>
            </div>
          </div>
        </FadeInSection>

        <ProjectsGrid projects={projects} />
      </div>
    </section>
  );
}
