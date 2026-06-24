interface SectionHeadingProps {
  label: string;
  title: string;
}

export default function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <span className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-accent">
        {label}
      </span>
      <h2 className="mt-2 font-heading text-4xl md:text-5xl font-bold leading-tight text-text">
        {title}
      </h2>
    </div>
  );
}
