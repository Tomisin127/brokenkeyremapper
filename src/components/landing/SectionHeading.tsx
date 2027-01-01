import type { ReactNode } from "react";
export default function SectionHeading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div className="mb-10 max-w-2xl"><p className="eyebrow">{label}</p><h2 className="section-title">{title}</h2>{children && <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{children}</p>}</div>;
}
