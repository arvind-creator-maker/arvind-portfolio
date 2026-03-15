export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10 md:mb-14">
      <h2 className="font-heading text-3xl font-bold tracking-tight text-black md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-black/80">
          {subtitle}
        </p>
      )}
    </div>
  );
}
