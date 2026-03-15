import Link from "next/link";

export function ProjectCard({
  title,
  description,
  category,
  href = "#",
}: {
  title: string;
  description: string;
  category?: string;
  href?: string;
}) {
  return (
    <article className="group border-b border-black py-8 last:border-b-0 md:py-10">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-8">
        <div className="flex-1">
          {category && (
            <span className="mb-2 inline-block text-xs font-medium uppercase tracking-wider text-black/60">
              {category}
            </span>
          )}
          <h3 className="font-heading text-xl font-bold text-black md:text-2xl group-hover:text-accent transition-colors">
            {title}
          </h3>
          <p className="mt-2 text-base leading-relaxed text-black/80">
            {description}
          </p>
        </div>
        <Link
          href={href}
          className="shrink-0 font-heading text-sm font-bold uppercase tracking-wide text-accent hover:underline"
        >
          View Project →
        </Link>
      </div>
    </article>
  );
}
