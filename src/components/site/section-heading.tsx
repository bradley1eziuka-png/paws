import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
  /** Render the title as h1 (service/hub pages) instead of h2. */
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn("max-w-2xl", centered ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow && (
        <div
          className={cn(
            "mb-4 flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.2em]",
            centered && "justify-center",
          )}
        >
          <span className={cn("h-0.5 w-7 rounded-full", light ? "bg-accent" : "bg-link")} />
          <span className={light ? "text-accent" : "text-link"}>{eyebrow}</span>
          {centered && (
            <span className={cn("h-0.5 w-7 rounded-full", light ? "bg-accent" : "bg-link")} />
          )}
        </div>
      )}
      <Tag
        className={cn(
          "font-display text-balance text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.7rem]",
          light ? "text-white" : "text-primary",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            light ? "text-white/80" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
