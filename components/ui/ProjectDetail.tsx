"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Project, ProjectCategory, Collaborator } from "@/types";

const CAT_CONFIG: Record<ProjectCategory, { label: string; hue: number }> = {
  pro:   { label: "Professionnel", hue: 210 },
  iut:   { label: "IUT / Stage",   hue: 140 },
  perso: { label: "Personnel",     hue: 30  },
};

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
  slideIndex: number;
  onSlideChange: (i: number) => void;
}

export default function ProjectDetail({ project, onClose, slideIndex, onSlideChange }: ProjectDetailProps) {
  const cat = CAT_CONFIG[project.category];
  const images = project.images;
  const hasImages = images.length > 0;

  const prev = () => onSlideChange((slideIndex - 1 + images.length) % images.length);
  const next = () => onSlideChange((slideIndex + 1) % images.length);

  return (
    <div style={{
      position: "relative",
      background: "var(--bg)",
      borderRadius: 20,
      border: "1px solid var(--line)",
      padding: 28,
      boxShadow: "0 20px 60px rgba(39,30,21,.1)",
    }}>
      {/* Close button */}
      <button
        onClick={onClose}
        aria-label="Fermer"
        style={{
          position: "absolute", top: 16, right: 16,
          width: 32, height: 32, borderRadius: "50%",
          border: "1px solid var(--line)", background: "var(--bg-alt)",
          cursor: "pointer", fontSize: 18, color: "var(--muted)",
          display: "flex", alignItems: "center", justifyContent: "center",
          lineHeight: 1,
        }}
      >
        ×
      </button>

      {/* Header */}
      <div style={{ paddingRight: 40, marginBottom: 14 }}>
        <h2 style={{
          margin: "0 0 10px",
          fontFamily: "var(--font-heading)", fontSize: "clamp(20px,2.5vw,28px)",
          fontWeight: 700, letterSpacing: "-.02em", color: "var(--text)", lineHeight: 1.2,
        }}>
          {project.name}
        </h2>
        <span style={{
          display: "inline-block",
          fontSize: 12, fontWeight: 600, letterSpacing: ".08em",
          padding: "4px 12px", borderRadius: 999,
          background: `oklch(0.88 0.06 ${cat.hue})`,
          color: `oklch(0.38 0.1 ${cat.hue})`,
        }}>
          {cat.label}
        </span>
      </div>

      {/* Slideshow */}
      {hasImages && (
        <div style={{ position: "relative", marginBottom: 20, borderRadius: 12, overflow: "hidden" }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={slideIndex}
              src={images[slideIndex]}
              alt={`${project.name} — capture ${slideIndex + 1}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              style={{
                width: "100%", display: "block",
                objectFit: "cover", aspectRatio: "16/9",
                borderRadius: 12,
              }}
            />
          </AnimatePresence>

          {/* Arrows — only if more than 1 image */}
          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                aria-label="Image précédente"
                style={{
                  position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)",
                  width: 34, height: 34, borderRadius: "50%",
                  background: "rgba(39,30,21,.55)", border: "none",
                  color: "#fff", fontSize: 18, cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                ‹
              </button>
              <button
                onClick={next}
                aria-label="Image suivante"
                style={{
                  position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
                  width: 34, height: 34, borderRadius: "50%",
                  background: "rgba(39,30,21,.55)", border: "none",
                  color: "#fff", fontSize: 18, cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                ›
              </button>

              {/* Dot indicators */}
              <div style={{
                position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)",
                display: "flex", gap: 6,
              }}>
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => onSlideChange(i)}
                    aria-label={`Image ${i + 1}`}
                    style={{
                      width: i === slideIndex ? 18 : 7,
                      height: 7, borderRadius: 999,
                      background: i === slideIndex ? "#fff" : "rgba(255,255,255,.5)",
                      border: "none", cursor: "pointer", padding: 0,
                      transition: "width .2s ease, background .2s ease",
                    }}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Description */}
      <p style={{
        margin: "0 0 20px",
        fontSize: 15, lineHeight: 1.75,
        color: "var(--muted)",
      }}>
        {project.richDescription ?? project.description}
      </p>

      {/* Tags */}
      {project.tags && project.tags.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 20 }}>
          {project.tags.map((tag) => (
            <span key={tag} style={{
              fontSize: 12, fontWeight: 500,
              padding: "4px 10px", borderRadius: 999,
              border: "1px solid var(--line)",
              color: "var(--primary)", background: "var(--bg-alt)",
            }}>
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Collaborators */}
      {project.collaborators && project.collaborators.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <p style={{
            fontSize: 11, letterSpacing: ".2em", textTransform: "uppercase",
            color: "var(--muted)", fontWeight: 600, margin: "0 0 10px",
          }}>
            Collaborateurs
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {project.collaborators.map((c: Collaborator) => {
              const username = c.githubUrl.replace("https://github.com/", "");
              return (
                <a
                  key={c.githubUrl}
                  href={c.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    padding: "5px 12px 5px 5px", borderRadius: 999,
                    border: "1px solid var(--line)", background: "var(--bg-alt)",
                    textDecoration: "none", color: "var(--text)",
                    fontSize: 13, fontWeight: 500,
                    transition: "border-color .2s ease",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--line)"; }}
                >
                  <img
                    src={`https://github.com/${username}.png?size=32`}
                    alt={c.name}
                    width={22}
                    height={22}
                    style={{ borderRadius: "50%", display: "block", objectFit: "cover" }}
                  />
                  {c.name}
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* GitHub link */}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            fontSize: 14, fontWeight: 500, color: "var(--accent)",
            textDecoration: "none",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.textDecoration = "underline"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.textDecoration = "none"; }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          Voir sur GitHub
        </a>
      )}
    </div>
  );
}
