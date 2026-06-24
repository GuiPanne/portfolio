import { ExperienceItem as ExperienceItemType } from "@/types";

interface ExperienceItemProps {
  item: ExperienceItemType;
  isOpen: boolean;
  onToggle: () => void;
}

export default function ExperienceItem({ item, isOpen, onToggle }: ExperienceItemProps) {
  return (
    <div style={{ position: "relative", padding: "0 0 14px 44px" }}>
      {/* dot */}
      <span
        style={{
          position: "absolute", left: 5, top: 24,
          width: 13, height: 13, borderRadius: "50%",
          background: "var(--accent)", boxShadow: "0 0 0 4px var(--bg)",
        }}
      />

      <button
        onClick={onToggle}
        style={{
          width: "100%", textAlign: "left", background: "var(--bg-alt)",
          border: "1px solid var(--line)", borderRadius: 14, padding: 22,
          cursor: "pointer", fontFamily: "inherit",
          transition: "border-color .25s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--line)")}
      >
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 14 }}>
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: 10 }}>
              <h3 style={{ margin: 0, fontFamily: "var(--font-heading)", fontSize: 21, fontWeight: 700, color: "var(--text)" }}>
                {item.company}
              </h3>
              {item.location && (
                <span style={{ fontSize: 12, color: "var(--muted)", letterSpacing: ".02em" }}>{item.location}</span>
              )}
            </div>
            <div style={{ marginTop: 5, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: "var(--accent)" }}>{item.role}</span>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>{item.startDate} — {item.endDate}</span>
            </div>
          </div>

          <span
            style={{
              color: "var(--muted)", flexShrink: 0, display: "inline-flex",
              transition: "transform .3s ease",
              transform: `rotate(${isOpen ? 180 : 0}deg)`,
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </div>

        <div
          style={{
            maxHeight: isOpen ? 400 : 0,
            opacity: isOpen ? 1 : 0,
            overflow: "hidden",
            transition: "max-height .4s ease, opacity .35s ease",
          }}
        >
          {item.missions.map((mission, i) => (
            <p key={i} style={{ margin: i === 0 ? "16px 0 0" : "10px 0 0", fontSize: 14.5, lineHeight: 1.75, color: "var(--primary)", borderTop: i === 0 ? "1px solid var(--line)" : "none", paddingTop: i === 0 ? 16 : 0 }}>
              {mission}
            </p>
          ))}
        </div>
      </button>
    </div>
  );
}
