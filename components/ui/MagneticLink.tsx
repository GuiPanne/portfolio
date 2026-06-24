"use client";

import { ReactNode, useRef } from "react";

interface MagneticLinkProps {
  href: string;
  target?: string;
  rel?: string;
  download?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}

export default function MagneticLink({ href, target, rel, download, className, style, children }: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  return (
    <a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      download={download}
      className={className}
      style={{ ...style, transition: "border-color .25s ease, color .25s ease, transform .2s ease", willChange: "transform" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </a>
  );
}
