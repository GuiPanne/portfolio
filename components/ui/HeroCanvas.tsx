"use client";

import { useEffect, useRef } from "react";

export default function HeroCanvas() {
  const cvRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = cvRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let cw = 0, ch = 0, rafId = 0, pointer: { cx: number; cy: number } | null = null;

    const resize = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, r.width * dpr);
      cv.height = Math.max(1, r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cw = r.width; ch = r.height;
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const cssVar = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

    const hexA = (hex: string, a: number) => {
      let h = (hex || "#000").replace("#", "");
      if (h.length === 3) h = h.split("").map((c) => c + c).join("");
      const n = parseInt(h, 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
    };

    const start = performance.now();

    const blob = (
      t: number, ox: number, oy: number, baseCx: number, baseCy: number,
      rad: number, color: string, alpha: number, seed: number,
      h1: number, h2: number, f1: number, f2: number, sp: number, stroke?: boolean
    ) => {
      const N = 20;
      const pts: { x: number; y: number }[] = [];
      for (let k = 0; k < N; k++) {
        const ang = (k / N) * Math.PI * 2;
        const rr = rad * (1
          + h1 * Math.sin(ang * f1 + t * sp + seed)
          + h2 * Math.sin(ang * f2 - t * sp * 0.6 + seed * 1.7)
          + 0.05 * Math.sin(ang * 5 + t * 0.3 + seed));
        pts.push({ x: baseCx + ox + Math.cos(ang) * rr, y: baseCy + oy + Math.sin(ang) * rr });
      }
      ctx.beginPath();
      const last = pts[N - 1];
      ctx.moveTo((pts[0].x + last.x) / 2, (pts[0].y + last.y) / 2);
      for (let k = 0; k < N; k++) {
        const cur = pts[k], nx = pts[(k + 1) % N];
        ctx.quadraticCurveTo(cur.x, cur.y, (cur.x + nx.x) / 2, (cur.y + nx.y) / 2);
      }
      ctx.closePath();
      if (stroke) { ctx.strokeStyle = hexA(color, alpha); ctx.lineWidth = 1.5; ctx.stroke(); }
      else { ctx.fillStyle = hexA(color, alpha); ctx.fill(); }
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const W = cw, H = ch;
      if (!W || !H) { rafId = requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, W, H);

      const accent = cssVar("--accent"), sec = cssVar("--secondary"), prim = cssVar("--primary"), soft = cssVar("--soft");
      let bx = W * 0.5, by = H * 0.46;
      if (pointer) {
        const r = cv.getBoundingClientRect();
        bx += ((pointer.cx - r.left) / W - 0.5) * 34;
        by += ((pointer.cy - r.top) / H - 0.5) * 34;
      }
      const base = Math.min(W, H) * 0.34;
      const breathe = 1 + Math.sin(t * 0.5) * 0.05;

      const bg = ctx.createRadialGradient(bx, by, 0, bx, by, base * 2.1 * breathe);
      bg.addColorStop(0, hexA(soft, 0.5)); bg.addColorStop(1, hexA(soft, 0));
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(bx, by, base * 2.1 * breathe, 0, Math.PI * 2); ctx.fill();

      ctx.globalCompositeOperation = "multiply";
      blob(t, Math.sin(t * 0.27) * 18, Math.cos(t * 0.23) * 16, bx, by, base * 1.06, sec, 0.26, 0.6, 0.16, 0.1, 3, 2, 0.55);
      blob(t, Math.cos(t * 0.31) * 22, Math.sin(t * 0.29) * 20, bx, by, base * 0.82, accent, 0.28, 2.4, 0.2, 0.12, 2, 4, 0.7);
      blob(t, Math.sin(t * 0.4 + 1) * 14, Math.cos(t * 0.37) * 14, bx, by, base * 0.52, prim, 0.3, 4.1, 0.15, 0.1, 3, 2, 0.8);
      ctx.globalCompositeOperation = "source-over";
      blob(t, Math.sin(t * 0.27) * 18, Math.cos(t * 0.23) * 16, bx, by, base * 1.16, accent, 0.32, 0.6, 0.15, 0.09, 3, 2, 0.55, true);

      for (let i = 0; i < 4; i++) {
        const sx = bx + Math.sin(t * (0.3 + i * 0.12) + i * 2) * base * (0.8 + i * 0.18);
        const sy = by + Math.cos(t * (0.26 + i * 0.1) + i * 1.5) * base * (0.7 + i * 0.16);
        ctx.beginPath(); ctx.arc(sx, sy, i === 1 ? 5 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = hexA(i % 2 ? accent : prim, 0.85); ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    const onMove = (e: MouseEvent) => { pointer = { cx: e.clientX, cy: e.clientY }; };
    const onLeave = () => { pointer = null; };
    const section = cv.closest("section");
    section?.addEventListener("mousemove", onMove);
    section?.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      section?.removeEventListener("mousemove", onMove);
      section?.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={cvRef}
      style={{
        position: "absolute", right: "-2%", top: 0,
        width: "50%", height: "100%",
        pointerEvents: "none",
      }}
      className="hidden md:block"
    />
  );
}
