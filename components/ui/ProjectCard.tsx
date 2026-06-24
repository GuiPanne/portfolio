import { Project, ProjectCategory } from "@/types";

const LANG_HUE: Record<string, number> = {
  TypeScript: 210, JavaScript: 50, Python: 140, Rust: 25, Shell: 280, Go: 195,
};

const CAT_CONFIG: Record<ProjectCategory, { label: string; hue: number }> = {
  pro:   { label: "Pro",  hue: 210 },
  iut:   { label: "IUT",  hue: 140 },
  perso: { label: "Perso", hue: 30 },
};

interface ProjectCardProps {
  project: Project;
  isSelected: boolean;
  onClick: () => void;
}

export default function ProjectCard({ project, isSelected, onClick }: ProjectCardProps) {
  const hue = project.language ? (LANG_HUE[project.language] ?? 30) : 30;
  const cat = CAT_CONFIG[project.category];

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onClick(); }}
      style={{
        display: "flex", flexDirection: "column", gap: 13,
        borderRadius: 16,
        border: isSelected ? "2px solid var(--accent)" : "1px solid var(--line)",
        background: isSelected ? "var(--bg)" : "var(--bg)",
        padding: isSelected ? 21 : 22,
        textDecoration: "none",
        cursor: "pointer",
        transition: "border-color .3s ease, box-shadow .3s ease",
        height: "100%",
        outline: "none",
        boxShadow: isSelected ? "0 0 0 3px color-mix(in srgb, var(--accent) 18%, transparent)" : "none",
      }}
      onMouseEnter={(e) => {
        if (isSelected) return;
        const el = e.currentTarget;
        el.style.borderColor = "var(--accent)";
        el.style.boxShadow = "0 14px 34px rgba(39,30,21,.1)";
      }}
      onMouseLeave={(e) => {
        if (isSelected) return;
        const el = e.currentTarget;
        el.style.borderColor = "var(--line)";
        el.style.boxShadow = "none";
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <h3 style={{ margin: 0, fontFamily: "var(--font-heading)", fontSize: 18, fontWeight: 600, color: "var(--text)", lineHeight: 1.25 }}>
          {project.name}
        </h3>
        <span style={{
          flexShrink: 0,
          fontSize: 11, fontWeight: 600, letterSpacing: ".08em",
          padding: "3px 9px", borderRadius: 999,
          background: `oklch(0.88 0.06 ${cat.hue})`,
          color: `oklch(0.38 0.1 ${cat.hue})`,
        }}>
          {cat.label}
        </span>
      </div>

      {project.description && (
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: "var(--muted)", flex: 1 }}
           className="line-clamp-2">
          {project.description}
        </p>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 6 }}>
        {project.language && (
          <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12.5, color: "var(--primary)", fontWeight: 500 }}>
            <span style={{ width: 9, height: 9, borderRadius: "50%", display: "inline-block", background: `oklch(0.6 0.12 ${hue})` }} />
            {project.language}
          </span>
        )}
        {project.tags && project.tags.length > 0 && (
          <span style={{ marginLeft: "auto", fontSize: 12, color: "var(--muted)" }}>
            {project.tags.slice(0, 2).join(" · ")}
          </span>
        )}
      </div>
    </div>
  );
}
