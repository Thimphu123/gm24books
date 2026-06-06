type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionHeading({
  title,
  subtitle,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 text-center ${className}`}>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-fg md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-fg-muted">{subtitle}</p>
      )}
    </div>
  );
}
