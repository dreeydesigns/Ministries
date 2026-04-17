import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-3 border-l-4 border-rcm-gold pl-4 font-heading text-3xl font-bold leading-tight text-rcm-navy md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base text-rcm-fog md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
