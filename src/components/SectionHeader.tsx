type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description
}: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      <p className="subtitle">{eyebrow}</p>
      <h2 className="section-title mt-3">{title}</h2>
      {description ? (
        <p className="mt-4 text-base text-slate-300">{description}</p>
      ) : null}
    </div>
  );
}

